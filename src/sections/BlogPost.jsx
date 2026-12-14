
import "./BlogPost.css";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function BlogPost({ post, onBack }) {
  return (
    <div className="blog-post-page">
      <header className="blog-post-header">
        <div className="blog-post-logo">
          <h1>MRIGANKA SAIKIA</h1>
        </div>

        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
      </header>

      <main className="blog-post-content">
        <article className="blog-post-container">
          <span className="blog-post-date">
            {post.date} • {post.readTime}
          </span>

          <h1 className="blog-post-title">{post.title}</h1>

          <div className="blog-post-body">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h2 className="article-heading">{children}</h2>
                ),
                h2: ({ children }) => (
                  <h2 className="article-heading">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="article-subheading">{children}</h3>
                ),
                p: ({ children }) => <p>{children}</p>,
                ul: ({ children }) => <ul>{children}</ul>,
                ol: ({ children }) => <ol>{children}</ol>,
                li: ({ children }) => <li>{children}</li>,
                code({ children, className }) {
                  const match = /language-(\w+)/.exec(
                    className || ""
                  );

                  const code = String(children).replace(/\n$/, "");

                  if (match) {
                    return (
                      <SyntaxHighlighter
                        language={match[1]}
                        style={vscDarkPlus}
                        PreTag="div"
                        customStyle={{
                          margin: "24px 0",
                          padding: "24px",
                          borderRadius: "12px",
                          fontSize: "14px",
                          lineHeight: "1.7",
                          overflowX: "auto",
                        }}
                      >
                        {code}
                      </SyntaxHighlighter>
                    );
                  }

                  return <code className="inline-code">{children}</code>;
                },
                pre: ({ children }) => <>{children}</>,
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </article>
      </main>
    </div>
  );
}
