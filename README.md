# Agentic-ai

## 项目简介
本项目围绕吴恩达老师在 DeepLearning.AI 推出的 Agentic AI 系列课程，致力于为中文学习者提供高质量的课程内容翻译、系统化的知识梳理、关键概念解析以及配套示例代码的详细解读。项目不仅帮助学习者跨越语言障碍，更通过结构化整理与实践引导，深入理解“智能体”（Agent）在现代 AI 系统中的核心作用，掌握构建自主、协作、推理型 AI 应用的关键方法。

**在线视频课程地址：** [DeepLearning.AI - Agentic-ai](https://learn.deeplearning.ai/courses/agentic-ai/)



## 项目友链

**agentic-ai：** 围绕 Agent Skills 的概念、使用方式、代码实践与课程内容进行翻译和梳理，帮助学习者更系统地学习如何创建一个适合自己的Agent Skills。 （[agentic-ai](https://github.com/datawhalechina/agentic-ai)）

**ai-prompting-for-everyone**：这门课程偏入门，重点不是讲复杂的模型原理，而是讲普通用户如何更好地向 AI 提问，如何把任务说清楚，如何让 AI 给出更符合需求的回答。 （[ai-prompting-for-everyone](https://github.com/datawhalechina/ai-prompting-for-everyone)）




## 项目受众
- 对 Agentic AI 感兴趣
- 正在系统学习 LLM 高级应用
- 希望掌握 LLM 与本地工具集成
- 计划基于开源模型构建领域专用智能体
- 关注 AI 自动化流程 与 任务协作系统

## 项目亮点
- 精准的中英对照翻译：忠实还原原课程技术细节，兼顾术语准确性与中文表达流畅性
- 结构化知识图谱：将课程内容拆解为“概念 → 原理 → 架构 → 代码”四层知识体系，便于系统掌握
- 配套代码深度解读：不仅提供示例代码，更详解其设计思路、依赖库使用及可扩展性建议
- 结合本地工具实践场景：示例融入文件读写、API 调用、数据处理等实用功能
- 持续更新与社区共建：随课程迭代同步更新，欢迎贡献翻译、笔记或教程，共建中文 Agentic AI 学习生态
  
⭐ 欢迎 Star、Fork 与 PR，一起打造最好的 Agentic AI 学习资源！



## 🌐 在线阅读（本地）

项目内置了一个基于 **Vite + React** 的文档学习站（`website/` 目录），专为展示本教程内容而设计：

- **首页门户**：模块化课程卡片、学习统计、项目亮点一览，支持一键开始学习
- **结构化目录**：左侧固定目录树，按模块 / 章节快速定位，当前章节自动高亮
- **沉浸阅读**：正文排版优化、右侧自动目录（TOC，滚动联动高亮）、图片 / 表格 / 代码高亮完整呈现、阅读进度条、上一篇 / 下一篇导航
- **全文搜索**：`Ctrl + K`（⌘ + K）唤起，跨全部章节实时检索标题与正文
- **明暗主题**：一键切换深色 / 浅色模式，记忆用户偏好
- **代码复制**：代码块悬停即出现复制按钮
- **首屏启动动画**：品牌星标缓冲过渡（内联渲染，无闪烁），主题预加载避免首屏闪色

**本地运行：**

```bash
cd website
npm install
npm run dev      # 开发模式：http://localhost:5173
```

**构建静态站点**（可部署到任意静态托管，无需服务器 rewrite 配置）：

```bash
cd website
npm run build    # 产物位于 website/dist
npm run preview  # 本地预览构建产物：http://localhost:4173
```

> 效果预览见 `website/preview/` 下的截图（`home.png`、`article.png`、`mobile.png`）。
> 文档内容更新后无需改动代码：每次 `dev` / `build` 会自动重新扫描根目录的 Markdown 并同步图片。



## 项目规划

| 章节 | 负责人 | 状态 |
| --- | --- | --- |
| Module 1: Introduction to Agentic Workflows | 陈辅元 | ✅ |
| Module 2: Reflection Design Pattern | 陈辅元 | ✅ |
| Module 3: Tool use | 陈辅元 | ✅ |
| Module 4: Practical Tips for Building Agentic AI | 杨若朴 | ✅ |
| Module 5: Patterns for Highly Autonomous Agents | 杨若朴 | ✅ |


## 致谢

- 特别感谢 [@Datawhale](https://github.com/datawhalechina) 对本项目的支持
- 如果有任何想法可以联系我们，也欢迎大家多多提出 issue
- 特别感谢以下为教程做出贡献的同学！
<div align=center style="margin-top: 30px;">
  <a href="https://github.com/datawhalechina/agentic-ai/graphs/contributors">
    <img src="https://contrib.rocks/image?repo=datawhalechina/agentic-ai" />
  </a>
</div>


## 关注我们

<div align=center>
<p>扫描下方二维码关注公众号：Datawhale</p>
<img src="https://raw.githubusercontent.com/datawhalechina/pumpkin-book/master/res/qrcode.jpeg" width = "180" height = "180">
</div>

## Star History

[![Star History Chart](https://star-history.dera.page/svg?repos=datawhalechina/agentic-ai&type=date&legend=top-left)](https://star-history.dera.page/#datawhalechina/agentic-ai&type=date&legend=top-left)

## License

<a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/4.0/"><img alt="知识共享许可协议" style="border-width:0" src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-lightgrey" /></a><br />本作品采用<a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/4.0/">知识共享署名-非商业性使用-相同方式共享 4.0 国际许可协议</a>进行许可。

