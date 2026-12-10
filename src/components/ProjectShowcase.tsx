import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  Github,
  Layers3,
  X,
} from "lucide-react";
import { Project, ProjectCategory, projects } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const filters: ("All" | ProjectCategory)[] = [
  "All",
  "Robotics",
  "Embedded systems",
  "Automation",
  "Software",
];

function normalizeProjectTitle(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function normalizeRepositoryUrl(url: string) {
  return url.replace(/\/+$/, "").toLowerCase();
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("dialog-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("dialog-open");
    };
  }, [onClose]);

  async function copySample() {
    try {
      await navigator.clipboard.writeText(project.sample);
      setCopied(true);
      setCopyError("");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setCopyError("Copy is unavailable here. Select the code and copy it manually.");
    }
  }

  return (
    <motion.div
      className="dialog-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.article
        className="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        initial={{ opacity: 0, y: 22, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: 0.22 }}
      >
        <button
          type="button"
          className="dialog-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={19} />
        </button>
        <div className="dialog-hero">
          <img src={project.image} alt={project.imageAlt} />
          <div className="dialog-title">
            <span className="project-category">{project.category}</span>
            <h2 id="project-dialog-title">{project.title}</h2>
            <p>{project.summary}</p>
          </div>
        </div>
        <div className="dialog-body">
          {(project.githubUrl || project.liveUrl) && (
            <div className="dialog-repository-links">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  <Github size={16} /> View repository <ArrowUpRight size={14} />
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                  View live project <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          )}
          <div className="detail-grid">
            <div className="detail-block">
              <h3><Cpu size={16} /> Hardware</h3>
              <ul>{project.hardware.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="detail-block">
              <h3><Code2 size={16} /> Technology stack</h3>
              <ul>{project.software.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="detail-block detail-block--wide">
              <h3><Layers3 size={16} /> Architecture</h3>
              <p>{project.architecture}</p>
            </div>
            <div className="detail-block detail-block--wide">
              <h3>Operation</h3>
              <p>{project.principle}</p>
            </div>
            <div className="detail-block detail-block--wide consideration-block">
              <h3>Configuration notes</h3>
              <p>{project.considerations}</p>
            </div>
          </div>
          <div className="dialog-gallery">
            <div className="dialog-subheading">
                <div><h3>Project gallery</h3></div>
            </div>
            <div className="gallery-row">
              {project.gallery.map((image) => (
                <figure key={image.src}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          </div>
          <div className="dialog-sample">
            <div className="dialog-subheading">
              <div><h3>Code example</h3></div>
              <span>{project.sampleLanguage}</span>
            </div>
            <pre><code>{project.sample}</code></pre>
            <button type="button" className="copy-button" onClick={copySample}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? "Copied" : "Copy code"}
            </button>
            {copyError && <p className="copy-error" role="status">{copyError}</p>}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function ProjectShowcase() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [githubProjects, setGithubProjects] = useState<Project[]>([]);
  const [githubStatus, setGithubStatus] = useState<"loading" | "loaded" | "fallback">("loading");

  useEffect(() => {
    let cancelled = false;

    async function loadRepositories() {
      try {
        const response = await fetch(
          "https://api.github.com/users/vedsharma14863/repos?sort=updated&per_page=100",
          { headers: { Accept: "application/vnd.github+json" } },
        );
        if (!response.ok) throw new Error(`GitHub returned ${response.status}`);

        const repositories = await response.json() as Array<{
          id: number;
          name: string;
          description: string | null;
          html_url: string;
          homepage: string | null;
          language: string | null;
          topics?: string[];
          fork: boolean;
          archived: boolean;
          pushed_at: string;
        }>;

        const mapped = repositories
          .filter((repository) => !repository.fork && !repository.archived)
          .map((repository): Project => {
            const topics = repository.topics ?? [];
            const combined = `${repository.name} ${repository.description ?? ""} ${topics.join(" ")}`.toLowerCase();
            let category: ProjectCategory = "Software";
            if (/robot|ros|arduino|esp32|servo|raspberry|embedded|autonomous|navigation/.test(combined)) {
              category = /arduino|esp32|embedded|node mcu|sensor/.test(combined)
                ? "Embedded systems"
                : "Robotics";
            } else if (/automation|iot|home|irrigation|industry|industrial/.test(combined)) {
              category = "Automation";
            }

            const technologies = [
              ...(repository.language ? [repository.language] : []),
              ...topics.slice(0, 4),
            ].slice(0, 5);
            const title = repository.name
              .replace(/[-_]+/g, " ")
              .replace(/\b\w/g, (letter) => letter.toUpperCase());

            return {
              title,
              category,
              summary: repository.description?.trim()
                || "Project details and source code are available in the linked repository.",
              image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
              imageAlt: "Close-up of an electronic circuit board",
              githubUrl: repository.html_url,
              liveUrl: repository.homepage || undefined,
              updatedAt: repository.pushed_at,
              tools: technologies,
              hardware: ["See linked repository"],
              software: technologies.length ? technologies : ["See linked repository"],
              architecture: "See the repository for architecture details.",
              principle: "See the repository for implementation details.",
              considerations: "Review repository requirements before use.",
              sample: `# Source code: ${repository.html_url}`,
              sampleLanguage: repository.language || "Repository",
              gallery: [
                {
                  src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
                  alt: "Microelectronics circuit board",
                },
                {
                  src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=80",
                  alt: "Electronics prototyping workspace",
                },
              ],
            };
          });

        const liveProjectTitles = new Set(
          projects.map((project) => normalizeProjectTitle(project.title)),
        );
        const liveProjectUrls = new Set(
          projects.flatMap((project) =>
            project.githubUrl ? [normalizeRepositoryUrl(project.githubUrl)] : [],
          ),
        );
        const uniqueGithubProjects = mapped.filter((project) =>
          !liveProjectTitles.has(normalizeProjectTitle(project.title))
          && (!project.githubUrl || !liveProjectUrls.has(normalizeRepositoryUrl(project.githubUrl))),
        );

        if (!cancelled) {
          setGithubProjects(uniqueGithubProjects);
          setGithubStatus("loaded");
        }
      } catch {
        if (!cancelled) setGithubStatus("fallback");
      }
    }

    loadRepositories();
    const refresh = window.setInterval(loadRepositories, 15 * 60 * 1000);
    return () => {
      cancelled = true;
      window.clearInterval(refresh);
    };
  }, []);

  const allProjects = [...projects, ...githubProjects];
  const visibleProjects =
    filter === "All"
      ? allProjects
      : allProjects.filter((project) => project.category === filter);

  return (
    <section className="section section-projects" id="projects">
      <div className="page-container">
        <div className="projects-heading-row">
          <SectionHeading
            eyebrow="Portfolio"
            title="Selected projects"
            description="Work across robotics, embedded systems, automation, and software."
          />
          <span className="project-count">
            <span>{String(allProjects.length).padStart(2, "0")}</span>
            {" projects"}
          </span>
        </div>
        <div className="project-filters" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              type="button"
              key={item}
              className={filter === item ? "filter-chip filter-chip--active" : "filter-chip"}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                className={`project-card${index === 0 && filter === "All" ? " project-card--featured" : ""}`}
                key={project.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.24 }}
              >
                <button
                  type="button"
                  className="project-image-button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                >
                  <img
                    className="project-image"
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                  />
                  {project.githubUrl && (
                    <span className="github-project-badge"><Github size={12} /> GitHub repository</span>
                  )}
                  <span className="project-open"><ArrowUpRight size={18} /></span>
                </button>
                <div className="project-content">
                  <div className="project-card-topline">
                    <span className="project-category">{project.category}</span>
                    <span className="project-number">
                      {String(allProjects.indexOf(project) + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="tag-row">
                    {project.tools.slice(0, 3).map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                  {project.githubUrl ? (
                    <a
                      className="text-link"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Explore project <ChevronRight size={16} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => setSelectedProject(project)}
                    >
                      Explore project <ChevronRight size={16} />
                    </button>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        {githubStatus === "fallback" && (
          <div className="project-integrity-note" role="status">
            <span className="integrity-dot" />
            <p>GitHub sync is unavailable. Showing curated projects.</p>
          </div>
        )}
      </div>
      <AnimatePresence>
        {selectedProject && (
          <ProjectDialog
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
