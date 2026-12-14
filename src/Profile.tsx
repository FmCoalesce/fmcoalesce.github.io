import React from 'react';

export const email = 'xiongcoding@163.com';
export const github = 'https://github.com/FmCoalesce';
export const site = 'https://xiongcoding.com/';
export const person = {'@context':'https://schema.org','@type':'Person',name:'徐雄',alternateName:'Xiong Xu',jobTitle:'Frontend Engineer',url:site,email:'mailto:'+email,sameAs:[github],address:{'@type':'PostalAddress',addressLocality:'Shanghai',addressCountry:'CN'}};
export const categories = ['Performance','Vue','AI Coding','Code Review'] as const;
export type Note={title:string;category:typeof categories[number];url:string};
export function meta(en:boolean){
  return {title:en?'Xiong Xu · Frontend Engineer, Shanghai':'徐雄 · 上海前端开发工程师',
    description:en?'Five years in frontend development. Explore enterprise SaaS, Vue, web performance and AI-assisted engineering.':'徐雄，上海前端开发工程师，5 年前端开发经验。企业级 SaaS、Vue、前端工程化、性能优化与 AI 辅助研发案例。',url:site+(en?'en/':'')};
}

export default function Profile({en,notes=[]}:{en:boolean;notes?:Note[]}) {
  const t=(zh:string,english:string)=>en?english:zh;
  const nav=[['work',t('工程案例','Work')],['experience',t('经历','Experience')],['ai','AI'],['notes',t('笔记','Notes')],['contact',t('联系','Contact')]];
  const cases=[
    ['Enterprise Onboarding Platform',t('企业入职平台','Employee onboarding'),'Vue · Element UI · Vant · ECharts','9.2 → 5.8 s','LCP',
      t('新员工需要在手机上完成入职，上传材料与预览 PDF 存在兼容性问题，首屏加载也较慢。','Mobile onboarding was slowed by a long initial load and inconsistent document uploads and PDF previews.'),
      t('接入 SAML 单点登录，桌面端和移动端分别使用 Element UI 与 Vant。','Integrate SAML SSO and use Element UI on desktop and Vant on mobile.'),
      t('处理移动端文件上传和 PDF 预览兼容问题，配合 ECharts 展示数据，优化构建产物。','Addressed mobile upload and PDF preview compatibility, displayed data with ECharts and optimized build output.'),
      t('构建产物体积减少 50%，LCP 从 9.2 秒降至 5.8 秒。','Build output shrank by 50%. LCP fell from 9.2 to 5.8 seconds.'),
      t('两套组件库便于适配不同屏幕，也需要分别回归表单校验和文件操作。','Separate component libraries suit each screen, but require regression testing forms and files on both.')],
    ['Enterprise Learning Platform & BackOffice',t('企业学习平台与管理后台','Learning management'),'Vue · Webpack · Gzip · CDN','10.1 → 4.5 s','LCP',
      t('学习资源、权限管理和文件预览集中在同一平台，初次访问耗时较长。','Learning resources, permissions and file previews shared a platform with a slow initial load.'),
      t('从首屏需要的代码和资源传输两方面入手。','Reduce both initial JavaScript work and network transfer.'),
      t('通过 Webpack 分包、代码分割和懒加载按需加载模块，结合 Gzip、HTTP 缓存和 CDN 分发静态资源。','Split bundles with Webpack, lazy-loaded modules and combined Gzip, HTTP caching and CDN delivery.'),
      t('LCP 从 10.1 秒降至 4.5 秒，耗时降低约 55%。','LCP dropped from 10.1 to 4.5 seconds, about 55% less time.'),
      t('懒加载会把部分等待移到首次操作，缓存策略还要兼顾发布后的资源更新。','Lazy loading can add latency to the first interaction. Cache freshness matters after each release.')],
    ['Personal Portfolio Engineering',t('个人站点重构','Portfolio rebuild'),'Astro · TypeScript · React · Three.js','GLSL','WebGL',
      t('原站依赖客户端渲染，模板元数据和简历链接过时，背景动画未启用减弱动态效果偏好。','The client-rendered site had stale metadata, an incorrect résumé link and disabled reduced-motion support.'),
      t('用 Astro 生成中英文页面，只给球体挂载 React 交互。','Use Astro for two static language routes and hydrate the sphere as a React island.'),
      t('复用噪声着色器，在可见时加载 Three.js，使用原生折叠面板展示案例。','Reuse the noise shader, load Three.js on visibility and use native disclosures for case studies.'),
      t('离线静态版通过 4 组 Playwright 测试，覆盖双语切换、简历下载、键盘操作与图形降级。完整 Astro 构建和线上性能待验证。','Four Playwright tests passed on the offline build, covering language changes, downloads, keyboard use and graphics fallbacks. Astro build and field performance checks are pending.'),
      t('保留原版 Three.js 以降低着色器迁移风险。低性能设备减少网格细分，轮廓会更粗糙。','Pinning the original Three.js reduces shader migration risk. Lighter meshes trade contour detail for less GPU work.')]
  ];
  const steps=[
    [t('拆解需求','Scope the change'),t('让 AI 整理需求、边界情况和待确认项。我核对业务规则，明确验收条件。','I use AI to surface edge cases and open questions, then verify business rules and acceptance criteria.')],
    [t('读懂存量代码','Trace existing code'),t('沿调用链理解数据流，比较不同技术方案的改动范围和维护成本。','I trace data flow through existing code and compare the scope and maintenance cost of possible solutions.')],
    [t('编码与调试','Implement and debug'),t('用 AI 辅助编码和小步重构。遇到异常先复现，再用日志和断点检验原因。','I use AI for small refactors and implementation. I reproduce bugs and check hypotheses against logs and breakpoints.')],
    [t('审查与验证','Review and verify'),t('结合 Code Review 检查权限、敏感信息和输入处理，人工核对变更并回归关键流程。','During code review I check permissions, sensitive data and input handling, inspect the diff and retest critical flows.')]
  ];
  const resume=en?'/Xiong_Xu_Frontend_Engineer_Resume_EN.pdf':'/徐雄_中高级前端工程师_5年经验.pdf';
  function heading(index:string,zh:string,english:string){
    return <h2><small>{index} /</small>{t(zh,english)}{!en&&<span>{english}</span>}</h2>
  }
  return <>
    <a className="skip" href="#main">{t('跳至正文','Skip to content')}</a>
    <header><div className="wrap flex items-center justify-between">
      <a className="brand" href="#main"><img width="34" height="34" src="/icon.svg" alt=""/>Xiong Xu</a>
      <nav>{nav.map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</nav>
      <div className="tools flex items-center"><a id="language" href={en?'/':'/en/'} hrefLang={en?'zh-CN':'en'}>{t('EN','中文')}</a>
      <button id="theme" aria-label={t('切换深浅主题','Toggle theme')}><svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7"><circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z"/></svg></button></div>
    </div></header>
    <main className="wrap" id="main">
      <div className="hero">
        <div className="intro">
          <div className="status"><i/>Open to Work <b>/</b> {t('上海','Shanghai')}</div>
          <h1>{t('徐雄','Xiong Xu')}<span>{t('Xiong Xu','徐雄')}</span></h1>
          <strong>{t('中高级前端开发工程师','Mid-to-Senior Frontend Engineer')}</strong>
          <p>{t('5 年前端开发经验，专注企业级 SaaS。','5 years in frontend development, focused on enterprise SaaS.')}<br/>{t('用 Vue 构建业务系统，关注工程化、性能优化与 AI 辅助研发。','I build Vue applications and work on tooling, web performance and AI-assisted development.')}</p>
          <div className="actions"><a className="primary" href="#work">{t('查看项目','View work')} ↓</a><a id="resume" download href={resume}>{t('下载简历','Download résumé')} ↧</a><a href="#contact">{t('联系我','Contact')} ↗</a></div>
        </div>
        <div id="visual" aria-hidden="true"><div className="ring"><div id="globe"/></div></div>
      </div>
      <section id="work">{heading('01','项目经历','Selected Case Studies')}
        {cases.map(([name,label,stack,value,metric,...details],i)=><details key={name}>
          <summary><span className="number">0{i+1}</span><span><span className="caseTitle">{name}</span><span className="caption">{label}　/　{stack}</span></span><span className="metric"><small>{metric}</small>{value}</span><span className="plus" aria-hidden="true"/></summary>
          <dl>{details.map((detail,j)=><React.Fragment key={j}><dt>{t(['问题','技术方案','实施','结果','取舍'][j],['Problem','Technical solution','Implementation','Results','Trade-offs'][j])}</dt><dd>{detail}</dd></React.Fragment>)}</dl>
        </details>)}
      </section>
      <section id="experience">{heading('02','工作经历','Engineering Experience')}
        <div className="job"><div><h3>Atalent</h3><p>2021.11 — 2025.12</p></div><div><h4>{t('前端开发工程师 · 上海塔岚特云计算科技有限公司','Frontend Engineer · Atalent, Shanghai')}</h4>
        <p>{t('参与企业级 SaaS 产品开发，覆盖员工门户、入职管理、企业学习平台及管理后台。长期参与敏捷迭代与 Code Review，关注移动端兼容性和首屏加载性能。','I worked on SaaS employee portals, onboarding, learning platforms and admin tools. Regular agile iterations and code reviews accompanied work on mobile compatibility and load performance.')}</p></div></div>
      </section>
      <section id="ai">{heading('03','AI 辅助研发','AI-assisted Engineering')}<h3>{t('约 2 年 AI Coding 实践','Around 2 years of AI-assisted coding')}</h3>
        <div className="steps">{steps.map(([title,body],i)=><div key={title}><small>0{i+1}</small><h4>{title}</h4><p>{body}</p></div>)}</div>
      </section>
      <section id="notes">{heading('04','技术笔记','Engineering Notes')}
      <div className="tags">{categories.map((cat,i)=><span key={cat}>{t(['前端性能优化','Vue 遗留系统维护','AI Coding','Code Review'][i],cat)}</span>)}</div>
      {notes.length?notes.map(n=><p key={n.url}><a href={n.url}>{n.category} / {n.title} ↗</a></p>):<p>{t('暂无已发布文章。','No published notes yet.')}</p>}</section>
      <section id="contact">{heading('05','联系我','Contact')}<div className="status"><i/>Open to Work</div>
      <a className="mail" href={'mailto:'+email}>{email} ↗</a>
      <div className="actions"><a href={github}>GitHub ↗</a><a download href={resume}>{t('下载简历','Download résumé')} ↧</a><a href="#main">{t('回到顶部','Back to top')} ↑</a></div></section>
    </main>
  </>
}
