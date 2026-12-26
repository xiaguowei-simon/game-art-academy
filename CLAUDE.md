# Game Art Academy｜电子游戏历史与艺术学院

## 唯一验收命令

```bash
bash scripts/check.sh
```

在提交或部署前运行上述命令，确认 TypeScript 类型检查、相对子路径生产构建、PWA 清单与全馆数据交叉引用完整性测试全部通过。

## 隐性约束

- **GitHub Pages 子路径部署**：`vite.config.ts` 使用 `VITE_BASE`（默认 `./`），路由采用 `HashRouter`，所有静态资源（`./artwork/...`、`./icons/...`、`./manifest.webmanifest`、`./sw.js`）必须使用相对路径，避免子路径 404。
- **纯前端离线优先架构**：不引入后端服务器、登录系统或付费 API；个人学习进度、收藏、笔记通过 `localStorage` 与 `IndexedDB` 双重持久化，并支持 JSON/Markdown 导出与导入。
- **跨实体引用完整性**：所有游戏、公司、制作人、历史纪元、类型与专题案例 ID 均在 `src/data/ids.ts` 中注册，修改或新增数据时不得引入悬空引用。
- **历史与行业数据准确性**：区分开发商与发行商、地区首发日期、制作人具体职能；涉及市场规模与财务数据须标注年份与公开来源。
