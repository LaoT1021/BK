# 锂电笔记 · LiNotes

一个锂电工艺工程师的个人博客原型 —— 工艺拆解、设备选型、产线踩坑。

对标 [dogfight360.com/blog](https://www.dogfight360.com/blog/) 的博客骨架：置顶卡 + 文章流 + 侧栏（近期文章 / 近期评论 / 归档 / 友情链接）+ 知识库–疑难解答 + 捐赠页。

## 页面

| 文件 | 说明 |
|---|---|
| `index.html` | 首页：置顶卡、8 篇文章、分页、六块侧栏、关于我 |
| `knowledge-base.html` | 知识库 – 疑难解答：5 组 18 问 |
| `donate.html` | 捐赠 / 打赏 |
| `article.html` | 文章详情：结论先行、8 节正文、目录、作者卡、评论区 |
| `equipment.html` | 专题：设备选型总纲、产能测算器、选型对照表、TCO |
| `knowledge.html` | 专题：21 道工序卡、参数速查、缺陷图谱 |
| `standards.html` | 专题：15 项标准、五条安全红线、投产自查清单 |

## 本地预览

直接双击 `index.html`，或起个静态服务：

```bash
python -m http.server 8080
# 打开 http://localhost:8080
```

零依赖：1 个 CSS + 1 个 JS + 4 张手绘 SVG，无需构建。

## 结构

```
.
├── index.html
├── knowledge-base.html
├── donate.html
├── article.html
├── equipment.html
├── knowledge.html
├── standards.html
├── assets/
│   ├── style.css          设计系统
│   ├── main.js            主题 / 搜索 / 筛选 / 测算器 / 目录高亮
│   ├── search-index.js    站内检索索引
│   └── img/*.svg          技术示意图
└── docs/
    ├── site-plan.md           原站结构拆解与迁移说明
    └── equipment-handbook.md  产线设备选型测算手册
```

## 说明

站内参数均为行业公开区间与个人实践统计，具体项目请以设备厂实测与产线验证为准。

内容以 CC BY-NC-SA 4.0 授权。
