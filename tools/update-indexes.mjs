#!/usr/bin/env node
// 跟进索引里每个插件的最新版本，有新版本就改 indexes/picks.json 和 indexes/favorites.json。
//
// npm 来源的插件：看 npm registry 的 latest。
// git 来源的插件：看 GitHub 上的最新 release；没有 release，看最高的语义化版本 tag；
//                 都没有，看默认分支。要求目标提交 package.json 里的 version 比索引里的新。
// 只升不降。
//
// 文档镜像跟着改：README 的两张清单表，plugin-notes/<包名>/README.md 的「固定版本」「声明的 DSH 范围」。
// 「验证环境」和「已知的坑」是人工记录，不动。格式对不上时只警告，索引照常更新。
//
// 用法：node tools/update-indexes.mjs [--dry-run] [--dir <仓库目录>] [--commit-msg-file <路径>]
// 访问 GitHub API 的令牌从 GH_TOKEN 或 GITHUB_TOKEN 读。没有令牌也能跑，只是每小时只有 60 次请求。
// 只用 Node 自带的模块，不需要 npm install。Node 22 起可直接运行。

import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const FILES = ['indexes/picks.json', 'indexes/favorites.json'];
const NPM = 'https://registry.npmjs.org';
const GITHUB = 'https://api.github.com';

// ---------- 参数 ----------

const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a === '--dry-run') args['dry-run'] = true;
  else if (a === '--dir' || a === '--commit-msg-file') args[a.slice(2)] = process.argv[++i];
  else if (a.startsWith('--dir=')) args.dir = a.slice('--dir='.length);
  else if (a.startsWith('--commit-msg-file=')) args['commit-msg-file'] = a.slice('--commit-msg-file='.length);
  else {
    console.error(`不认识的参数：${a}`);
    process.exit(2);
  }
}
const DRY_RUN = args['dry-run'] === true;
const ROOT = resolve(args.dir ?? fileURLToPath(new URL('..', import.meta.url)));
const TOKEN = process.env.GH_TOKEN || process.env.GITHUB_TOKEN || '';

// ---------- 语义化版本 ----------

const SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;

function parseSemver(value) {
  const m = SEMVER.exec(String(value ?? '').trim());
  if (!m) return null;
  return { major: Number(m[1]), minor: Number(m[2]), patch: Number(m[3]), pre: m[4] ? m[4].split('.') : [] };
}

// 按 semver 的优先级比较。任一方不是语义化版本时返回 null。
function compareSemver(a, b) {
  const pa = parseSemver(a);
  const pb = parseSemver(b);
  if (!pa || !pb) return null;
  for (const k of ['major', 'minor', 'patch']) {
    if (pa[k] !== pb[k]) return pa[k] < pb[k] ? -1 : 1;
  }
  const x = pa.pre;
  const y = pb.pre;
  if (!x.length && !y.length) return 0;
  if (!x.length) return 1; // 没有预发布标识的更大
  if (!y.length) return -1;
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const xi = x[i];
    const yi = y[i];
    if (xi === undefined) return -1;
    if (yi === undefined) return 1;
    const xn = /^\d+$/.test(xi);
    const yn = /^\d+$/.test(yi);
    if (xn && yn) {
      if (Number(xi) !== Number(yi)) return Number(xi) < Number(yi) ? -1 : 1;
    } else if (xn !== yn) {
      return xn ? -1 : 1;
    } else if (xi !== yi) {
      return xi < yi ? -1 : 1;
    }
  }
  return 0;
}

const stripV = (s) => String(s).replace(/^v/, '');

// ---------- HTTP ----------

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// GET 一个 JSON 地址。404 返回 null；超时、429、5xx 重试两次；其它错误直接抛出。
async function getJson(url, { headers = {}, accept = 'application/json', timeoutMs = 30000 } = {}) {
  let last;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        headers: { 'user-agent': 'dsh-workbench-me-index-bot', accept, ...headers },
        signal: controller.signal,
      });
      if (res.status === 404) return null;
      if (res.status === 429 || res.status >= 500) throw Object.assign(new Error(`HTTP ${res.status}`), { retry: true });
      if (!res.ok) {
        const left = res.headers.get('x-rate-limit-remaining');
        throw new Error(`HTTP ${res.status}${left === '0' ? '（GitHub API 额度用完了）' : ''}`);
      }
      return await res.json();
    } catch (e) {
      last = e;
      const retryable = e.retry || e.name === 'AbortError' || e instanceof TypeError;
      if (!retryable || attempt === 3) break;
      await sleep(2000 * attempt);
    } finally {
      clearTimeout(timer);
    }
  }
  throw last;
}

const githubHeaders = {
  'x-github-api-version': '2022-11-28',
  ...(TOKEN ? { authorization: `Bearer ${TOKEN}` } : {}),
};
const gh = (path, accept) => getJson(`${GITHUB}${path}`, { headers: githubHeaders, accept });

// ---------- npm 来源 ----------

async function checkNpm(name, current) {
  const latest = await getJson(`${NPM}/${encodeURIComponent(name)}/latest`);
  if (!latest?.version) throw new Error('npm registry 没有返回 latest');
  const cmp = compareSemver(latest.version, current.version);
  if (cmp === null) throw new Error(`版本号不是语义化版本：索引 ${current.version}，npm ${latest.version}`);
  if (cmp <= 0) {
    return cmp === 0
      ? { state: 'current', latest: latest.version, note: 'npm latest' }
      : { state: 'not-newer', latest: latest.version, note: 'npm latest 比现在旧，不降级' };
  }
  // 只有确定要更新时才拿完整的包信息：有的包几十 MB，里面有每个版本的发布时间。
  const packument = await getJson(`${NPM}/${encodeURIComponent(name)}`, { timeoutMs: 120000 });
  const ts = Math.floor(Date.parse(packument?.time?.[latest.version]) / 1000);
  if (!Number.isFinite(ts)) throw new Error(`npm 上查不到 ${latest.version} 的发布时间`);
  const entry = { version: latest.version, publishTimestamp: ts, source: current.source };
  if (typeof latest.engines?.dsh === 'string') entry.engines = { dsh: latest.engines.dsh };
  return { state: 'update', latest: latest.version, note: 'npm latest', entry };
}

// ---------- git 来源 ----------

function parseGitHubUrl(url) {
  const m = /^https:\/\/github\.com\/([^/]+)\/([^/]+?)(?:\.git)?\/?$/.exec(url);
  if (!m) throw new Error(`不是 GitHub 仓库地址：${url}`);
  return { slug: `${m[1]}/${m[2]}` };
}

// tag 可能是轻量的（直接指向提交），也可能是附注的（先指向一个 tag 对象）。
async function tagToCommit(slug, tag) {
  const ref = await gh(`/repos/${slug}/git/ref/tags/${encodeURIComponent(tag)}`);
  if (!ref?.object) throw new Error(`找不到 tag ${tag}`);
  if (ref.object.type === 'commit') return ref.object.sha;
  if (ref.object.type === 'tag') {
    const annotated = await gh(`/repos/${slug}/git/tags/${ref.object.sha}`);
    if (annotated?.object?.type !== 'commit') throw new Error(`tag ${tag} 指向的不是提交`);
    return annotated.object.sha;
  }
  throw new Error(`tag ${tag} 的类型不认识：${ref.object.type}`);
}

async function readPackageJson(slug, ref) {
  const pkg = await gh(`/repos/${slug}/contents/package.json?ref=${encodeURIComponent(ref)}`, 'application/vnd.github.raw+json');
  return pkg && typeof pkg === 'object' ? pkg : null;
}

async function checkGit(current, plugin) {
  const { slug } = parseGitHubUrl(current.source.url);
  let tag = null;
  let how;
  const release = await gh(`/repos/${slug}/releases/latest`);
  if (release?.tag_name) {
    tag = release.tag_name;
    how = `GitHub release ${tag}`;
  } else {
    const tags = (await gh(`/repos/${slug}/tags?per_page=100`)) ?? [];
    const best = tags
      .map((t) => t.name)
      .filter((n) => parseSemver(stripV(n)))
      .sort((a, b) => compareSemver(stripV(b), stripV(a)))[0];
    if (best) {
      tag = best;
      how = `tag ${tag}`;
    }
  }

  let commit;
  let pkg;
  if (tag) {
    commit = await tagToCommit(slug, tag);
    pkg = await readPackageJson(slug, commit);
  } else {
    const repo = await gh(`/repos/${slug}`);
    if (!repo?.default_branch) throw new Error(`读不到仓库 ${slug}`);
    const head = await gh(`/repos/${slug}/commits/${encodeURIComponent(repo.default_branch)}`);
    commit = head?.sha;
    if (!commit) throw new Error(`读不到 ${slug} 默认分支的提交`);
    pkg = await readPackageJson(slug, commit);
    how = `默认分支 ${repo.default_branch}，没有 release 和 tag`;
  }

  const version = parseSemver(pkg?.version) ? pkg.version : tag ? stripV(tag) : null;
  if (!version) return { state: 'unknown', note: `${how}：package.json 里没有语义化版本号` };

  const cmp = compareSemver(version, current.version);
  if (cmp === null) throw new Error(`版本号不是语义化版本：索引 ${current.version}，GitHub ${version}`);
  if (cmp === 0 && commit === current.source.commit) return { state: 'current', latest: version, note: how };
  if (cmp <= 0) {
    return {
      state: 'not-newer',
      latest: version,
      note: `${how}：版本不比现在的新，不降级`,
    };
  }

  const info = await gh(`/repos/${slug}/commits/${commit}`);
  const ts = Math.floor(Date.parse(info?.commit?.committer?.date) / 1000);
  if (!Number.isFinite(ts)) throw new Error(`读不到提交 ${commit.slice(0, 7)} 的时间`);

  const entry = { version, publishTimestamp: ts, source: { ...current.source, commit } };
  if (typeof pkg?.engines?.dsh === 'string') entry.engines = { dsh: pkg.engines.dsh };

  // 图标按提交号固定在 jsDelivr 上，提交号变了要跟着换。不是这种写法的图标不动。
  const oldIcon = plugin.icon ?? '';
  const icon = oldIcon.includes(`@${current.source.commit}/`)
    ? oldIcon.replace(`@${current.source.commit}/`, `@${commit}/`)
    : oldIcon;

  return {
    state: 'update',
    latest: version,
    note: `${how}，提交 ${commit.slice(0, 7)}`,
    entry,
    icon: icon !== oldIcon ? icon : undefined,
    tag: tag ?? undefined,
  };
}

// ---------- 文档里的镜像 ----------
// README 的两张清单表，plugin-notes/<包名>/README.md 的「固定版本」「声明的 DSH 范围」两行，跟着索引改。
// 格式对不上的只警告，不挡着索引更新。「验证环境」是人工记录，不动。

const escapeRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function mirrorDocs(updates, { write }) {
  const problems = [];
  const readmePath = join(ROOT, 'README.md');
  let readme = readFileSync(readmePath, 'utf8');

  for (const r of updates) {
    const plugin = plugins.get(r.name);

    // README：| [包名](plugin-notes/…) | 版本 | … 。在几个清单里就出现几次。
    const tableRow = new RegExp(`(\\| \\[${escapeRe(r.name)}\\]\\(plugin-notes/[^)]*\\) \\| )${escapeRe(r.current)}( \\|)`, 'g');
    const hits = (readme.match(tableRow) ?? []).length;
    if (hits !== plugin.where.length) {
      problems.push(`README.md 里 ${r.name} 的清单行找到 ${hits} 处，预期 ${plugin.where.length} 处`);
    } else {
      readme = readme.replace(tableRow, `$1${r.latest}$2`);
    }

    // 说明页
    const notesRel = `plugin-notes/${r.name}/README.md`;
    let notes;
    try {
      notes = readFileSync(join(ROOT, notesRel), 'utf8');
    } catch {
      problems.push(`没有 ${notesRel}`);
      continue;
    }
    const pinnedRow = /^\| 固定版本 \| .*$/m;
    if (!pinnedRow.test(notes)) {
      problems.push(`${notesRel} 里没有「固定版本」行`);
    } else {
      const { version, source } = r.entry;
      notes = notes.replace(
        pinnedRow,
        source.type === 'npm'
          ? `| 固定版本 | \`${version}\` · npm 包 \`${r.name}@${version}\` |`
          : `| 固定版本 | \`${version}\` · GitHub 仓库，固定到提交 \`${source.commit.slice(0, 7)}\`${r.tag ? `（标签 \`${r.tag}\`）` : ''} |`,
      );
    }
    // DSH 范围变了才动这一行。oldRange 在改写索引之前记下。
    const { oldRange } = r;
    const newRange = r.entry.engines?.dsh;
    if (oldRange !== newRange) {
      const rangeRow = /^\| 声明的 DSH 范围 \| .*$/m;
      if (!rangeRow.test(notes)) {
        problems.push(`${notesRel} 里没有「声明的 DSH 范围」行`);
      } else {
        notes = notes.replace(rangeRow, `| 声明的 DSH 范围 | ${newRange ? `\`${newRange}\`` : '未声明'} |`);
      }
    }
    if (write) writeFileSync(join(ROOT, notesRel), notes);
  }

  if (write) writeFileSync(readmePath, readme);
  return problems;
}

// ---------- 主流程 ----------

const LABELS = {
  current: '已是最新',
  update: '有新版本',
  'not-newer': '不升不降',
  unknown: '没查到版本',
  failed: '失败',
  skipped: '跳过',
};

function loadIndex(rel) {
  const path = join(ROOT, rel);
  const text = readFileSync(path, 'utf8');
  const data = JSON.parse(text);
  if (JSON.stringify(data, null, 2) + '\n' !== text) {
    throw new Error(`${rel} 不是「两个空格缩进、末尾一个换行」的格式，先手动整理，不然脚本会把整个文件重排`);
  }
  return { rel, path, text, data };
}

const docs = [];
const plugins = new Map(); // 包名 → { name, where: [{ doc, index }] }
for (const rel of FILES) {
  const doc = loadIndex(rel);
  docs.push(doc);
  if (!Array.isArray(doc.data.plugins)) throw new Error(`${rel} 里没有 plugins 数组`);
  doc.data.plugins.forEach((plugin, index) => {
    const found = plugins.get(plugin.name);
    const here = { doc, index };
    if (found) {
      if (JSON.stringify(found.first.versions) !== JSON.stringify(plugin.versions)) {
        throw new Error(`两个文件里 ${plugin.name} 的 versions 不一致，先手动对齐`);
      }
      found.where.push(here);
    } else {
      plugins.set(plugin.name, { name: plugin.name, first: plugin, where: [here] });
    }
  });
}

const rows = [];
for (const { name, first } of plugins.values()) {
  const current = first.versions[0];
  const row = { name, current: current?.version ?? '?', oldRange: current?.engines?.dsh, latest: '', state: 'skipped', note: '' };
  rows.push(row);
  try {
    const type = current?.source?.type;
    const result = type === 'npm' ? await checkNpm(name, current) : type === 'git' ? await checkGit(current, first) : null;
    if (!result) throw new Error(`不认识的来源类型：${type ?? '（没有 versions[0].source）'}`);
    Object.assign(row, result);
  } catch (e) {
    row.state = 'failed';
    row.note = e.message;
    console.log(`::warning::${name}：${e.message}`);
  }
}

const updates = rows.filter((r) => r.state === 'update');

if (updates.length > 0 && !DRY_RUN) {
  for (const r of updates) {
    for (const { doc, index } of plugins.get(r.name).where) {
      const plugin = doc.data.plugins[index];
      plugin.versions[0] = structuredClone(r.entry);
      if (r.icon) plugin.icon = r.icon;
    }
  }
  for (const doc of docs) {
    const text = JSON.stringify(doc.data, null, 2) + '\n';
    if (text !== doc.text) writeFileSync(doc.path, text);
  }
}

// 文档镜像。dry-run 也检查一遍，只是不写。
const docProblems = updates.length > 0 ? mirrorDocs(updates, { write: !DRY_RUN }) : [];
for (const problem of docProblems) console.log(`::warning::文档没有跟着改：${problem}`);

// ---------- 输出 ----------

const count = (state) => rows.filter((r) => r.state === state).length;
const lines = [
  `| 插件 | 索引里的版本 | 查到的 | 结果 | 说明 |`,
  `| --- | --- | --- | --- | --- |`,
  ...rows.map((r) => `| ${r.name} | ${r.current} | ${r.latest || ''} | ${LABELS[r.state]} | ${r.note || ''} |`),
  '',
  `共 ${rows.length} 个插件：${count('update')} 个有新版本，${count('current')} 个已是最新，` +
    `${count('not-newer')} 个不升不降，${count('unknown')} 个没查到版本，${count('failed')} 个失败。` +
    (updates.length > 0 ? (DRY_RUN ? '（--dry-run，没有改文件）' : '（已改写 indexes/ 下的两个文件和对应的文档镜像）') : '') +
    (docProblems.length > 0 ? `文档里有 ${docProblems.length} 处没对上，要手动改，见上面的警告。` : ''),
];
const table = lines.join('\n');
console.log(table);

if (updates.length > 0) {
  const message = [
    `chore: 索引自动跟进新版本（${updates.length} 个）`,
    '',
    ...updates.map((r) => `- ${r.name} ${r.current} → ${r.latest}（${r.note}）`),
    '',
  ].join('\n');
  if (args['commit-msg-file']) writeFileSync(args['commit-msg-file'], message);
}

// 后面的步骤（校验、提交、Pages）只看有没有真的改文件。dry-run 里即使查到新版本也不算。
const changed = updates.length > 0 && !DRY_RUN;
if (process.env.GITHUB_OUTPUT) {
  appendFileSync(
    process.env.GITHUB_OUTPUT,
    `updated=${changed}\ncount=${updates.length}\nfailed=${count('failed')}\ndocs_problems=${docProblems.length}\n`,
  );
}
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${table}\n`);

// 全部失败说明流程本身坏了，让 Actions 标红；个别失败只警告，不影响其它插件。
process.exit(rows.length > 0 && count('failed') === rows.length ? 1 : 0);
