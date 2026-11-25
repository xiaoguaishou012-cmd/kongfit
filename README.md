# 铁馆 3D（KongFit）

基于现有 V1 项目增量演进的 3D 虚拟健身房。当前归档版本：**V2.0.1 真实器械训练版**。

## 源码归档

完整源码包：[`iron-house-3d-v2.0.1-source.tar.xz`](./iron-house-3d-v2.0.1-source.tar.xz)

解压：

```bash
tar -xJf iron-house-3d-v2.0.1-source.tar.xz
```

归档目录包含：
- `iron_house_3d_release/铁馆3D_V2.0.1_真实器械训练版.html`：V2.0.1 可运行单文件 HTML
- `iron_house_3d_release/baseline/`：V1 原始 HTML 回滚基线
- `iron_house_3d_release/tests/`：Node.js 测试脚本、逻辑测试结果、原始测试输出和浏览器测试日志
- `iron_house_3d_release/docs/`：项目交接文档
- `README.md`、`CHANGELOG.md`、`.gitignore`

## 运行

直接用 Chrome 或 Edge 打开：
`iron_house_3d_release/铁馆3D_V2.0.1_真实器械训练版.html`

## 测试说明

- Node.js 逻辑回归测试与语法检查：以归档内测试报告为准。
- 浏览器实际画面验收：归档内日志记录了当前验收状态；逻辑测试通过不等于视觉验收通过。
- 不应将未完成的真实浏览器视觉检查描述为通过。

## 开发边界

V2 以 V1 源码为基线增量开发；保留既有场景与交互，优先完善健身房内的人物动作、器械机械联动、碰撞/穿模、镜头、跑步机和杠铃卧推训练闭环。城市扩展暂缓。

## 版本校验

- 归档文件：`iron-house-3d-v2.0.1-source.tar.xz`
- SHA-256：`fafea501fe6412bcdb3058342318f138559a724abac07121720a1bfa18d64982`
