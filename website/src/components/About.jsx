import Markdown from './Markdown.jsx';

export default function About({ readme }) {
  return (
    <div className="article-page single">
      <article className="article">
        <nav className="breadcrumb">
          <a href="#/">首页</a>
          <span>/</span>
          <span>关于本项目</span>
        </nav>
        <Markdown className="about-markdown">{readme}</Markdown>
      </article>
    </div>
  );
}
