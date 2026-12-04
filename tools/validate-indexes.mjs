#!/usr/bin/env node
// 用 DSH 官方校验器检查索引文件，和 DSH「发现」页读索引时用的是同一段代码。
//
// 校验器要先装在本脚本旁边的 node_modules 里：
//   npm install @deepseek-ai/dsh-plugin-market-index@<版本>   （版本对上当期的 DSH）
// 仓库自己没有 package.json，所以这一步只在 GitHub Actions 的临时目录里做。
//
// 用法：node validate-indexes.mjs <index.json> [...]

import { readFileSync } from 'node:fs';
import { basename } from 'node:path';

const { parseMarketIndex, marketInstallTarget } = await import('@deepseek-ai/dsh-plugin-market-index');

// 校验器只用它来解析相对地址。索引里的地址都是绝对的，这里是哪个域名不重要。
const BASE_URL = 'https://blog.zeronote.org.cn/dsh-workbench-me/indexes/';

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('用法：node validate-indexes.mjs <index.json> [...]');
  process.exit(2);
}

let failed = false;
for (const file of files) {
  try {
    const index = parseMarketIndex(JSON.parse(readFileSync(file, 'utf8')), BASE_URL + basename(file));
    let targets = 0;
    for (const plugin of index.plugins) {
      for (const version of plugin.versions) {
        marketInstallTarget(plugin.name, version);
        targets += 1;
      }
    }
    console.log(`${file}: 通过（${index.plugins.length} 个插件，${targets} 个安装目标）`);
  } catch (e) {
    failed = true;
    console.error(`${file}: ${e.path ?? ''} ${e.message}`);
  }
}
process.exit(failed ? 1 : 0);
