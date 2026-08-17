# Hale Portfolio / Creative Designer & AIGC Visual Storyteller

四页面双语作品集网站，围绕专业案例叙事与克制的 AIGC 交互体验构建。

## 页面与功能

- `/`：编辑感首页、肖像 Prompt / 网点互动、三项目索引、能力与流程、About / Contact
- `/f1`：F1《极限之外》项目叙事、遥测互动、视觉研究、实验台、60 秒节奏序列
- `/nike`：Nike Mercurial Vapor 17《先一步》概念提案、品牌 Brief、Before / After、Campaign 系统
- `/dimoo`：DIMOO《把夜晚折起来》、拖拽折夜互动、30 秒结构、20 镜展示板与键盘 Lightbox
- 自定义 404、滚动进度、移动端全屏菜单、键盘焦点、Reduced Motion、响应式布局

所有项目均明确标注为 `Academic / Personal Concept Project`，不会暗示品牌官方委托或合作。

## 运行

需要 Node.js 22.13 或以上版本。

```bash
npm install
npm run dev
```

构建与测试：

```bash
npm run build
npm test
```

## 内容替换

- 集中内容：`data/portfolioData.ts`
- 学生信息：`profile` 对象（姓名、学校、城市、邮箱、毕业年份）
- 项目结构：`projectDetails.f1`、`projectDetails.nike`、`projectDetails.dimoo`
- 全站样式与项目色彩：`app/globals.css`
- 首页与项目路由：`app/page.tsx`、`app/f1/page.tsx`、`app/nike/page.tsx`、`app/dimoo/page.tsx`
- 交互：`components/ProjectInteractions.tsx`

## 素材目录

```text
public/images/profile/   学生黑白艺术肖像
public/images/f1/       F1 主视觉、研究、关键帧、过程图
public/images/nike/     Nike 主视觉、产品、Campaign 延展、过程图
public/images/dimoo/    DIMOO 20 张分镜、材质研究、角色与场景一致性图
public/videos/          最终影片与动态测试
```

当前已从策划案中提取：

- `public/images/f1/source-01.png`：60 秒视听强度曲线
- `public/images/dimoo/source-01.png`：折叠规则图
- `public/og.png`：网站专属社交分享图
- `source-content/`：三份 Word 策划案的结构化文本与素材清单

## 待补素材清单

优先级从高到低：

1. 学生黑白艺术肖像：建议 4:5 竖图，至少 2400px 长边，保留颗粒和侧光。
2. DIMOO 20 张高清分镜：目前文档只提供 13 镜文字脚本，未内嵌 20 张分镜图；页面的 14–20 镜已明确标记为待补。
3. 三个项目各 1 张主视觉：建议 16:9 或更宽，长边至少 3000px。
4. F1 关键帧 / 运动序列、AI 成功与失败版本、Prompt 截图或资产 Bible。
5. Nike 官方或已获授权的鞋款与运动员素材、Campaign 各尺寸导出图；当前页面只使用占位展示，不冒充官方资产。
6. DIMOO 角色 / 卧室 / 夜空纸膜的一致性测试和最终片段。
7. 邮箱、学校与专业、城市、毕业年份，以及 Behance / Instagram / 小红书链接。

图片替换后请保留准确 `alt` 文本；非首屏图片默认懒加载。Storyboard 数据需按 01–20 顺序同步更新 `dimooShots`。

## 来源边界

三份提供的策划案用于提炼真实的策略、脚本、镜头和制作流程。Nike、F1、DIMOO 及相关商标归各自权利人所有；本网站中的项目均为学术 / 个人概念展示。
