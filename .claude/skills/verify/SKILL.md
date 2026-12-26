---
name: verify
description: 无头拉起本地预览并验证 Game Art Academy 真实入口、跨档案互联、学习数据持久化与空状态路径。
---

# Local Preview Verification

1. 执行 `bash scripts/check.sh` 确认编译与数据完整性全绿。
2. 运行 `npx vite preview --port 4173` 启动生产构建预览。
3. 打开 `http://localhost:4173/` 检查：
   - 首页主视觉、今日推荐、Rockstar 特展、八大主题学院与学习书桌正常渲染，控制台 0 报错。
   - 点击《荒野大镖客2》作品档案 -> 经由底部关联档案跳转至 Rockstar Games 公司档案 -> 跳转至 Sam Houser / Dan Houser 档案，确认双向跳转正常。
   - 验证检索空状态（输入无匹配词如 `zzzzz-nonexistent`）呈现友好提示与重置按钮。
   - 在任意档案页收藏、标记已读、保存一条学习笔记，刷新页面后在「我的学习书桌」确认数据未丢失。
