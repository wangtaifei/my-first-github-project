<div align="center">
  <img src="assets/logo.svg" alt="Lumo logo" width="96" height="96">
  <h1>Lumo · 你的专属AI助手</h1>
  <p>把散落的念头，整理成清晰的下一步。<br>一个零依赖、打开浏览器就能开始的本地交互演示。</p>
  <p><strong><a href="https://wangtaifei.github.io/my-first-github-project/">🔗 在线体验</a></strong> · <a href="https://github.com/wangtaifei/my-first-github-project/releases/tag/v0.1.0">Release v0.1.0</a> · <a href="LICENSE">MIT License</a></p>
</div>

![Lumo 首页预览：深紫渐变背景、你的专属AI助手标语、对话预览和快速引导卡片](docs/preview.webp)

## ✨ 关于 Lumo

这是 **wangtaifei 的第一个 GitHub 项目**。它把 GitHub 零基础教程里的操作真正落地：从本地初始化仓库、提交修改、创建分支和 Pull Request，到撰写 README、发布 Release 并上线 GitHub Pages。

> **说明：** 这是静态网页里的本地交互演示。Lumo 的回复来自 `app.js` 里的预设脚本，并不是真实的大模型生成；输入只在当前浏览器中处理，不会被上传。

## 🚀 体验方式

### 在线访问

直接打开 **<https://wangtaifei.github.io/my-first-github-project/>**。

### 本地运行

项目不需要安装任何依赖，也不需要 Node.js 或 API Key。

1. 克隆仓库：

   ```bash
   git clone https://github.com/wangtaifei/my-first-github-project.git
   cd my-first-github-project
   ```

2. 用浏览器直接打开 `index.html`，或者在项目目录启动一个本地静态服务器：

   ```bash
   python -m http.server 8000
   ```

3. 访问 <http://localhost:8000>。

## 🎨 项目亮点

- **深紫渐变主题**：把初始的浅蓝配色改成深紫与霓虹粉渐变，并加上网格、光晕和玻璃质感。
- **你的专属AI助手**：首屏标语在第一次修改中从“把灵感，变成下一步”改为“你的专属AI助手”。
- **快速引导卡片**：在新功能分支里添加三张提示词卡片，点击后会滚动到对话区并立即发送消息。
- **可交互的本地演示**：输入消息后按 Enter，或点击“发送”，即可看到针对自我介绍、今日规划、想法整理的预设回复。
- **自定义品牌图形**：用原创 SVG 替换占位 Logo，同时用作网页图标和元数据中的主题色。
- **响应式与无障碍**：适配桌面和手机；包含跳转链接、语义化标签、可见焦点样式，并尊重“减少动态效果”设置。

## 🗂️ 项目结构

```text
my-first-github-project/
├── assets/
│   └── logo.svg        # 原创 SVG Logo，同时用作 favicon
├── docs/
│   └── preview.webp    # README 首页预览图
├── app.js              # 本地对话演示与卡片交互
├── index.html          # 页面结构
├── styles.css          # 深紫主题与响应式样式
├── LICENSE             # MIT 许可证
└── README.md
```

## 🧭 这次练到的 GitHub 流程

| 视频里的知识点 | 在本仓库的实践 |
| --- | --- |
| 配置 Git 与 GitHub | 设置 `user.name`、`user.email`，用凭据管理器保存访问凭据，HTTPS 推送 |
| 第一次提交 | 初始化 `main` 并提交基础版本 |
| 修改后写清提交说明 | 提交 `更换主题色和标语` |
| 在分支上开发新功能 | 创建 `new-feature`，添加快速引导卡片和自定义 Logo |
| Pull Request | 提交 [PR #1](https://github.com/wangtaifei/my-first-github-project/pull/1) 并合并到 `main` |
| 写 README | 你正在看的这份说明，包含预览图与运行步骤 |
| 发布版本 | 创建标签 `v0.1.0` 与 GitHub Release |
| GitHub Pages | 从 `main` 分支根目录部署公开静态站点 |

本次仓库的提交历史（在合并新功能之后）：

```text
*   d532438 Merge pull request #1 from wangtaifei/new-feature
|\
| * e0c6ee3 更换默认Logo和旧标语
| * 611ba09 在首页添加快速引导卡片
|/
* e421f60 更换主题色和标语
* cca384a 初始化 Lumo 项目
```

## 📄 许可证

代码与原创图形以 [MIT License](LICENSE) 开放。欢迎学习、Fork、改造，也欢迎提 Issue 分享你的建议。
