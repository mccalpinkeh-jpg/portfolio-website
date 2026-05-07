# 机械/机器人方向个人作品集网站

这是一个从零搭建的单页个人作品集网站，适合投递机械结构工程师、机器人结构工程师、智能硬件结构工程师岗位。

## 技术栈

- React + Vite + TypeScript
- Tailwind CSS
- lucide-react 图标
- 单页响应式布局
- 项目、技能、获奖、联系方式集中在 `src/data/projects.ts`

## 目录结构

```text
.
├── public
│   ├── images
│   │   ├── agv-chassis.svg
│   │   ├── robotic-arm-assembly.svg
│   │   └── smart-hardware-enclosure.svg
│   └── portfolio.pdf
├── src
│   ├── data
│   │   └── projects.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

## 本地运行

当前环境没有检测到 Node.js / npm。请先安装 Node.js LTS，然后在项目根目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端显示的本地地址，通常是：

```text
http://localhost:5173
```

## 构建发布

```bash
npm run build
```

构建结果会生成在 `dist` 目录。可以部署到 Vercel、Netlify、GitHub Pages 或任意静态网站托管服务。

## 修改内容

主要修改 `src/data/projects.ts`：

- `heroProfile`：姓名、标题、个人简介、亮点数据
- `projects`：项目标题、描述、图片、工具、成果指标
- `skills`：技能分组
- `awards`：获奖、认证、比赛经历
- `contact`：邮箱、电话、所在地

项目图片放在 `public/images`，在数据文件中使用 `/images/文件名` 引用。

PDF 作品集下载文件已放在：

```text
public/portfolio.pdf
```

网站中的下载按钮会指向这个文件。后续如果要更新简历或作品集，直接用新的 PDF 覆盖该文件并保持文件名不变。

## 部署建议

### Vercel

1. 将代码推送到 GitHub。
2. 在 Vercel 导入仓库。
3. Framework Preset 选择 `Vite`。
4. Build Command 使用 `npm run build`。
5. Output Directory 使用 `dist`。

### GitHub Pages

可安装 `gh-pages` 或使用 GitHub Actions 发布 `dist` 目录。若仓库不是根域名部署，需要在 `vite.config.ts` 中配置 `base`。
