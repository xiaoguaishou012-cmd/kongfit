# 铁馆 3D（KongFit）

基于现有 V1 项目增量演进的 3D 虚拟健身房。当前归档版本：**V2.0.1 真实器械训练版**。

## 源码归档

完整源码包已上传至本仓库根目录：

- [iron-house-3d-v2.0.1-source.zip](./iron-house-3d-v2.0.1-source.zip)
- 文件大小：234,921 bytes
- SHA-256：`2d9f50226c3b6ed150bf67ec2c77ef9563ea044bff4049a804450a3a970af7d4`

已将仓库文件与交付目录中的本地 ZIP 做 Git Blob SHA 校验，结果完全一致；ZIP 内部完整性测试通过。

压缩包包含：
- V2.0.1 可运行单文件 HTML
- V1 原始 HTML 回滚基线
- Node.js 测试脚本、逻辑测试结果
- 浏览器测试日志
- 项目交接文档、README 和版本说明

## 运行

解压后，使用支持 WebGL2 的 Chrome 或 Edge 打开：

`铁馆3D_V2.0.1_真实器械训练版.html`

如浏览器对 `file://` 有限制，可在解压目录运行：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000/铁馆3D_V2.0.1_真实器械训练版.html`。

无需安装依赖、后端、账号或 API Key。

## 测试状态

- Node.js 语法检查与逻辑回归测试：通过，详见压缩包内 `tests/test-results-v2.0.1.txt`。
- 真实浏览器画面验收：未完成。当前执行环境的 Chromium 加载本地页面被策略阻止，详见 `tests/browser-test-log-v2.0.1.txt`。
- 逻辑测试通过不等于真实 GPU 渲染、人物动作自然度或穿模视觉验收通过。

## 开发边界

V2 以 V1 源码为基线增量开发；保留既有场景与交互，优先完善健身房内的人物动作、器械机械联动、碰撞/穿模、镜头、跑步机和杠铃卧推训练闭环。城市扩展暂缓。
