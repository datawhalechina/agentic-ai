import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';

/** 取 hast 节点中的纯文本（用于复制代码块） */
function hastText(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value || '';
  if (!Array.isArray(node.children)) return '';
  return node.children.map(hastText).join('');
}

function scrollToAnchor(e) {
  e.preventDefault();
  const id = e.currentTarget.getAttribute('href').slice(1);
  document.getElementById(decodeURIComponent(id))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function CodeBlock({ node, children, ...rest }) {
  const [copied, setCopied] = useState(false);
  const text = hastText(node);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="code-block">
      <pre {...rest}>{children}</pre>
      <button className="copy-btn" onClick={copy} type="button">
        {copied ? '已复制 ✓' : '复制'}
      </button>
    </div>
  );
}

const customComponents = {
  pre: CodeBlock,
  a({ node, href = '', ...rest }) {
    const isAnchor = href.startsWith('#');
    const isExternal = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        {...rest}
        onClick={isAnchor ? scrollToAnchor : undefined}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noreferrer' : undefined}
      />
    );
  },
  img({ node, ...rest }) {
    return <img {...rest} loading="lazy" />;
  },
};

export default function Markdown({ children, className = '' }) {
  return (
    <div className={`markdown ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug, [rehypeHighlight, { detect: true }]]}
        components={customComponents}
      >
        {children || ''}
      </ReactMarkdown>
    </div>
  );
}
