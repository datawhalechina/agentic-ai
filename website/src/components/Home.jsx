const FEATURES = [
  {
    icon: '双',
    title: '中英对照精译',
    desc: '忠实还原原课程技术细节，兼顾术语准确性与中文表达流畅性，原文标题保留英文以便对照。',
  },
  {
    icon: '评',
    title: '评估驱动开发',
    desc: '贯穿全课程的核心理念：以评估（evals）与错误分析为纪律，贯穿智能体开发的每一个环节。',
  },
  {
    icon: '图',
    title: '全流程图解',
    desc: '课程关键概念均配有原课配图，工作流、反思循环、多智能体协作一目了然。',
  },
  {
    icon: '纲',
    title: '结构化知识体系',
    desc: '5 大模块循序渐进：Agentic 工作流 → 反思模式 → 工具使用 → 实用技巧 → 高自治模式。',
  },
];

export default function Home({ data }) {
  const { stats, modules } = data;
  const first = modules[0]?.chapters[0];

  const browseModules = () => {
    document.getElementById('modules')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <span className="hero-badge">
          <span className="dot" />
          Andrew Ng · DeepLearning.AI 课程 · 中文精译
        </span>

        <h1>
          系统掌握 <span className="grad-text">Agentic AI</span>
          <br />
          从反思、工具到自主智能体
        </h1>

        <p className="hero-sub">
          基于吴恩达《Agentic AI》系列课程整理：Agentic 工作流、反思设计模式、
          工具使用、评估驱动的开发流程与高度自治智能体模式 —— 中英对照 · 结构化梳理 · 配套图解。
        </p>

        <div className="hero-actions">
          {first && (
            <a className="btn primary" href={`#/article/${first.slug}`}>
              开始学习
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          )}
          <button className="btn ghost" onClick={browseModules}>
            浏览目录
          </button>
          <a className="btn ghost" href="#/about">
            关于项目
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <b>{modules.length}</b>
            <span>大模块</span>
          </div>
          <div className="stat">
            <b>{stats.chapters}</b>
            <span>篇文档</span>
          </div>
          <div className="stat">
            <b>{stats.images}</b>
            <span>张图解</span>
          </div>
          <div className="stat">
            <b>100%</b>
            <span>中英对照</span>
          </div>
        </div>
      </section>

      <section id="modules" className="modules">
        <div className="section-head">
          <h2 className="section-title">课程目录</h2>
          <p className="section-sub">按模块线性学习，或直接跳转到感兴趣的主题</p>
        </div>

        <div className="module-grid">
          {modules.map((m) => (
            <div className="module-card" key={m.no} style={{ '--accent': m.color }}>
              <div className="module-card-top">
                <span className="module-no" style={{ '--accent': m.color }}>
                  Module {m.no}
                </span>
                <span className="module-count">{m.chapters.length} 篇</span>
              </div>
              <h3>{m.zh}</h3>
              <p className="module-en">{m.en}</p>

              <ul className="module-chapters">
                {m.chapters.map((c) => (
                  <li key={c.slug}>
                    <a href={`#/article/${c.slug}`}>
                      <span className="c-no">{c.no}</span>
                      {c.zh}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="features">
        <div className="section-head">
          <h2 className="section-title">为什么值得学习</h2>
          <p className="section-sub">一套从概念到工程实践的完整 Agentic AI 知识体系</p>
        </div>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <div className="feature-card" key={f.title}>
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
