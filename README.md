# 徐雄 · Xiong Xu

上海前端工程师作品集，目标域名 https://xiongcoding.com/ 。中文首页位于 /，英文位于 /en/。

## 运行与检查

建议使用 Node.js 22.12+ 或 24 和 npm。首次安装后保留生成的 package-lock.json，后续构建使用 npm ci。

```sh
npm install
npx playwright install chromium
npm run dev
```

```sh
npm run check
npm run lint
npm run format
npm run build
npm test
npm run preview
```

测试默认启动 Astro preview，端口为 4321。设置 PREVIEW_URL 可改测其他静态站点。指定 BROWSER_CHANNEL=chrome 可使用本机 Chrome。测试需要 WebGL 可用，另有模拟不支持 WebGL 的降级检查。

## 结构与内容维护

- src/pages/[...lang].astro 生成两条静态路由和页面元数据。src/Profile.tsx 由 Astro 在构建期渲染，无客户端水合。案例使用原生 details 和 summary。
- src/preferences.js 在首屏绘制前恢复主题，语言链接保留锚点。沿用 lang 和 dark 两个存储键。显式访问英文路径可直接查看英文。
- src/Sphere.tsx 是唯一交互岛。空闲后监测可见性，按需导入 src/orb/scene.ts。低配置设备使用 88 × 56 网格、1 倍像素比和约 20 fps 上限。桌面使用 192 × 120、最高 1.5 倍像素比和约 30 fps 上限。
- src/orb/sphere*Shader.js 保留原 GLSL。Three.js 固定为 0.125.2。升级时先对照旧版画面，逐项核查 ShaderChunk、颜色空间和程序编译。MIT 声明见 LICENSE 和 public/GLSL-LICENSE.txt。
- 中文版下载 public/徐雄_中高级前端工程师_5年经验.pdf，英文版下载 public/Xiong_Xu_Frontend_Engineer_Resume_EN.pdf。
- 在 src/pages/notes/ 下添加 .md 文件即生成静态文章页。Frontmatter 需含 title、lang（zh 或 en）和 category（Performance、Vue、AI Coding、Code Review 之一）。用文件名区分语言版本。只有可公开的成稿才放入此目录。发布文章时同步更新 public/sitemap.xml。
- tests/profile.spec.cjs 检查双语、主题、下载、导航、键盘操作、静态内容、SEO 和 WebGL 降级。Playwright 日志中的事件耗时样本不能直接用作 INP。

## 静态部署

构建成功后将 dist/ 的内容作为 GitHub Pages 静态产物，在仓库 Pages 中使用 GitHub Actions 上传构建产物，避免 Jekyll 过滤 _astro 目录。项目使用域名根路径，public/CNAME 指向 xiongcoding.com。Cloudflare DNS 应与 Pages 自定义域名配置一致。更新域名时同步修改 Astro site、Profile.site、CNAME、robots.txt 和 sitemap.xml。没有设置自动发布。

## 验证范围

本地网络禁止访问 npm 源，尚无新锁文件。已在独立离线构建中使用现有 TypeScript、Tailwind、React SSR 和 Webpack 编译相同的组件并运行 Chrome 测试。离线版本手动代入页面模板，不执行 Astro 编译器或其岛水合流程，不能作为正式发布产物。恢复依赖后需执行上面的完整检查，复核线上性能，再更新第三个案例的验证说明。
