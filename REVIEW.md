# Code Review Guidelines — Game Art Academy

## 致命故障标准（阻塞合入）

1. **子路径资源断裂**：在 `index.html`、`public/manifest.webmanifest`、`public/sw.js` 或组件中硬编码根路径（如 `/assets/`、`/artwork/`、`/icons/`），导致 GitHub Pages 子路径部署 404。
2. **馆藏数据断链或注水**：游戏、公司、制作人、案例之间的关联 ID 指向不存在的实体，或删减 9 家指定游戏公司名单。
3. **本地学习数据丢失**：破坏 `LearningContext` 的 `localStorage` / `IndexedDB` 读写或备份导入导出兼容性。
4. **史实或角色严重混淆**：混淆开发商与发行商、母公司与工作室、原著作者与游戏开发者，或编造财务数据与不存在的视频链接。

## 评审纪律

- 每条实质性意见必须附带 `file:line` 证据与明确修复方向。
- 跳过已由 `bash scripts/check.sh` 覆盖的编译、类型与基础语法项。
- 纯风格/措辞类 Nit 建议最多不超过 5 条。
