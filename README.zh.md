[English](README.md) | **中文**

<div align="center">

# 🏋️ 铁馆 3D（KongFit）

### 一座在浏览器里实时运行的 3D 虚拟健身房。

推门进去，走到杠铃前，躺下卧推；或者上跑步机，跑起来。
不用安装、不用后端、不用注册、不用 API Key——浏览器打开，就能开练。

![许可证](https://img.shields.io/badge/License-MIT-green)
![版本](https://img.shields.io/badge/版本-2.0.1-orange)
![WebGL2](https://img.shields.io/badge/WebGL2-必需-blue)
![零依赖](https://img.shields.io/badge/依赖-无-brightgreen)
![实时3D](https://img.shields.io/badge/实时-3D-red)

</div>

---

## 为什么做铁馆？

大多数健身应用给你看的是数字。铁馆给你看的是健身房本身。

这是一个实时 3D 训练空间，围绕撸铁的人真正关心的东西来建：**器械、动作，和一次完整训练的闭环。** 人物在馆里走动训练，器械会随着使用者的动作产生机械联动；跑步机和杠铃卧推不是摆设，而是从走近、上器械到完成动作的完整训练流程。

而且它上手的方式很干脆：**打开浏览器就能进馆。** 不用下载客户端，不用等安装。

## ✨ 亮点

- **真实器械训练** — V2.0.1 聚焦真实健身器械，人物与器械之间有机械联动，不是贴图摆样子。
- **完整训练闭环** — 跑步机、杠铃卧推从接近器械到完成训练，整套流程跑通。
- **活的健身房** — 人物动画、碰撞处理和镜头设计，让场馆里有人气，而不是一间空房子。
- **零门槛上手** — 无依赖、无服务器、无注册。浏览器支持 WebGL2，你就已经“入会”了。
- **版本可核查** — 发布包里带可运行版本、V1 回滚基线、测试脚本、测试结果和交接文档，来龙去脉都在。

## 🚀 快速开始

**[在线体验 KongFit](https://xiaoguaishou012-cmd.github.io/kongfit/)** — 无需下载。

克隆或下载仓库后，使用支持 WebGL2 的 Chrome 或 Edge 打开 [`index.html`](./index.html)。

```bash
git clone https://github.com/xiaoguaishou012-cmd/kongfit.git
cd kongfit
python -m http.server 8000
```

浏览器访问 http://localhost:8000/ 即可。

### 原始归档版本

1. 下载本仓库的 [`iron-house-3d-v2.0.1-source.zip`](./iron-house-3d-v2.0.1-source.zip)。
2. 解压。
3. 用支持 WebGL2 的 Chrome 或 Edge 打开 `铁馆3D_V2.0.1_真实器械训练版.html`。

如果浏览器限制本地 `file://` 页面，在解压目录起一个小服务器：

```bash
python -m http.server 8000
```

然后访问：

```text
http://localhost:8000/铁馆3D_V2.0.1_真实器械训练版.html
```

就这么多。没有构建步骤，没有 `npm install`，没有密钥。

## 开发与贡献

[当前可编辑源码](./index.html)采用单文件 HTML/WebGL2 架构，[V1 版本](./baseline/v1.html)作为历史回滚基线，原始 ZIP 不作修改。

在仓库根目录运行 `node tests/test-world.js index.html`（Node.js 22+）。CI 对提交与 PR 运行语法和模拟逻辑回归测试。欢迎阅读[架构文档](docs/architecture.md)、[贡献指南](CONTRIBUTING.md)及[更新记录](CHANGELOG.md)。项目采用 MIT 许可证。训练数据仅为虚拟模拟，不代表真实运动测量结果。

## 📦 压缩包里有什么？

| 文件 | 说明 |
| --- | --- |
| V2.0.1 可运行版 | 当前版本的完整训练场馆 |
| V1 原始版本 | 回滚基线，留作对照 |
| Node.js 测试脚本 | 语法检查与逻辑回归测试 |
| `tests/test-results-v2.0.1.txt` | 本版逻辑测试结果 |
| `tests/browser-test-log-v2.0.1.txt` | 浏览器测试日志与已知验证边界 |
| 交接文档与版本说明 | 项目怎么演进到今天、下一步去哪 |

压缩包校验：234,921 bytes · SHA-256 `2d9f50226c3b6ed150bf67ec2c77ef9563ea044bff4049a804450a3a970af7d4`

## 🧭 项目状态

铁馆 V2 是在 V1 基础上的增量演进——同一个场馆，更深的模拟。当前优先打磨：

- 人物在馆内的动作质量
- 人物与器械的机械联动
- 碰撞与穿模修复
- 镜头表现
- 跑步机与卧推训练闭环

城市扩展有意暂缓。先把健身房本身做好。

**说句实话：** Node.js 语法检查与逻辑回归测试已通过；已在 Chrome 验证线上 3D 场景正常启动、50 种器械目录正常打开；真实 GPU 上的完整画面验收——渲染质量、动作自然度、穿模——还没完成，压缩包里的测试日志写清了验证停在哪一步。我们宁可把这句写在明处，也不拿一张截图 oversell。

## 🛠️ 技术构成

- WebGL2 实时 3D 渲染
- 浏览器端实时运行——不装客户端、不要后端
- Node.js 做逻辑自动化测试

## 📍 路线图

- [ ] 真实 GPU 画面验收
- [ ] 更多器械补齐完整训练闭环
- [ ] 更丰富的人物动画与互动
- [ ] 走出健身房，扩展到城市

---

<div align="center">

**铁馆开门了。进来练。**

</div>
