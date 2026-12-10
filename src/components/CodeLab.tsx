import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Highlight, themes } from "prism-react-renderer";
import { projects } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function CodeLab() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeFileIndex, setActiveFileIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const activeProject = projects[activeIndex];
  const sourceFiles = activeProject.sourceFiles ?? [];
  const activeFile = sourceFiles[activeFileIndex] ?? sourceFiles[0];
  const sourceCode = activeFile?.code ?? activeProject.sample;
  const language = activeFile?.language ?? (
    activeProject.sampleLanguage.startsWith("Python")
      ? "python"
      : activeProject.sampleLanguage.startsWith("SQL")
        ? "sql"
        : "cpp"
  );

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(sourceCode);
      setCopied(true);
      setCopyError("");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setCopyError("Copy is unavailable here. Select the code and copy it manually.");
    }
  }

  return (
    <section className="section section-code" id="code-lab">
      <div className="page-container">
        <div className="code-layout">
          <div className="code-intro">
            <SectionHeading
              eyebrow="Code"
              title="Project source code"
              description="Browse the main implementation files for each project."
            />
          </div>
          <div className="code-card">
            <div className="code-topbar">
              <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
              <span className="code-file-name">project-source / {activeFile?.name ?? String(activeIndex + 1).padStart(2, "0")}</span>
              <span className="code-language">{activeFile?.languageLabel ?? activeProject.sampleLanguage}</span>
            </div>
            <div className="code-tabs" role="tablist" aria-label="Projects">
              {projects.map((project, index) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === index}
                  className={activeIndex === index ? "code-tab code-tab--active" : "code-tab"}
                  key={project.title}
                  id={`project-code-tab-${index}`}
                  aria-controls="project-code-panel"
                  onClick={() => {
                    setActiveIndex(index);
                    setActiveFileIndex(0);
                    setCopied(false);
                    setCopyError("");
                  }}
                >
                  {project.title}
                </button>
              ))}
            </div>
            <div
              className="code-explanation"
              id="project-code-panel"
              role="tabpanel"
              aria-labelledby={`project-code-tab-${activeIndex}`}
              tabIndex={0}
            >
              {activeProject.summary}
            </div>
            {sourceFiles.length > 0 && (
              <div
                className="code-tabs code-tabs--files"
                role="tablist"
                aria-label={`${activeProject.title} source files`}
              >
                {sourceFiles.map((file, index) => (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeFileIndex === index}
                    className={activeFileIndex === index ? "code-tab code-tab--active" : "code-tab"}
                    key={file.name}
                    id={`project-source-tab-${activeIndex}-${index}`}
                    aria-controls="project-source-panel"
                    onClick={() => {
                      setActiveFileIndex(index);
                      setCopied(false);
                      setCopyError("");
                    }}
                  >
                    {file.name}
                  </button>
                ))}
              </div>
            )}
            <div
              className="code-frame"
              id="project-source-panel"
              role={activeFile ? "tabpanel" : undefined}
              aria-labelledby={activeFile ? `project-source-tab-${activeIndex}-${activeFileIndex}` : undefined}
              aria-label={`${activeProject.title} source code`}
            >
              <Highlight
                code={sourceCode}
                language={language}
                theme={themes.github}
              >
                {({ className, style, tokens, getLineProps, getTokenProps }) => (
                  <pre className={`syntax-code ${className}`} style={style}>
                    {tokens.map((line, lineIndex) => (
                      <div
                        key={lineIndex}
                        {...getLineProps({ line })}
                        className="syntax-line"
                      >
                        <span className="line-number" aria-hidden="true">
                          {lineIndex + 1}
                        </span>
                        <span className="line-content">
                          {line.map((token, tokenIndex) => (
                            <span
                              key={tokenIndex}
                              {...getTokenProps({ token })}
                            />
                          ))}
                        </span>
                      </div>
                    ))}
                  </pre>
                )}
              </Highlight>
            </div>
            <div className="code-footer">
              <span>{activeProject.title} · {activeFile?.name ?? "example"}</span>
              <div className="code-footer-actions">
                {activeFile && (
                  <a
                    className="text-link"
                    href={activeFile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub source <ArrowUpRight size={14} />
                  </a>
                )}
                <button
                  type="button"
                  className="copy-button"
                  onClick={copyCode}
                  aria-live="polite"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? "Copied" : "Copy code"}
                </button>
              </div>
            </div>
            {copyError && <p className="copy-error" role="status">{copyError}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
