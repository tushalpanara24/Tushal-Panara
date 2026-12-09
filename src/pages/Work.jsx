import { useMemo, useState } from "react";
import { ArrowRight } from "../components/Icons.jsx";
import { projects } from "../data/portfolioData.js";
// import "./Work.css";
import "../styles/work.css";

const filters = ["All work", "Shopify", "CRO", "Analytics"];

function ProjectPreview({ project }) {
  const isAnalytics =
    project.kind === "analytics" ||
    project.kind === "funnel" ||
    project.kind === "tracking" ||
    project.kind === "heatmap" ||
    project.kind === "dashboard";

  return (
    <div
      className={`work-preview work-preview-${project.kind}`}
      aria-hidden={project.image ? undefined : "true"}
    >
      <div className="preview-window">
        {project.image ? (
          <div className="preview-image-wrap">
            <img
              src={project.image}
              alt={project.title}
              className="preview-image"
            />
          </div>
        ) : (
          <>
            <div className="preview-toolbar">
              <span></span>
              <span></span>
              <span></span>
              <small>{isAnalytics ? "store insights / overview" : "storefront / featured"}</small>
            </div>
            {isAnalytics ? (
              <div className="preview-dashboard">
                <div className="preview-dashboard-heading">
                  <span>PERFORMANCE OVERVIEW</span>
                  <b></b>
                </div>
                <div className="preview-dashboard-body">
                  <div className="preview-chart">
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                  <div className="preview-stats">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="preview-store">
                <div className="preview-store-copy">
                  <span>MADE FOR EVERY DAY</span>
                  <b>Find your new<br />favourite.</b>
                  <i>DISCOVER THE COLLECTION <ArrowRight size={12} /></i>
                </div>
                <div className="preview-store-image">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
          </>
        )}
      </div>
      <span className="preview-index">{project.number}</span>
    </div>
  );
}

function getProjectType(project) {
  const category = project.category.toLowerCase().split("·")[0].trim();
  if (category.includes("cro") || category.includes("ux")) {
    return "CRO";
  }
  if (category.includes("analytics") || category.includes("tracking")) {
    return "Analytics";
  }
  return "Shopify";
}

export default function Work() {
  const [activeFilter, setActiveFilter] = useState("All work");
  const visibleProjects = useMemo(
    () =>
      projects.filter(
        (project) =>
          activeFilter === "All work" || getProjectType(project) === activeFilter,
      ),
    [activeFilter],
  );

  return (
    <main className="work-page">
      <header className="work-page-nav">
        <a className="wordmark" href="/#top">
          Tushal Panara
        </a>
        <nav aria-label="Main navigation">
          <a className="work-nav-current" href="/work" aria-current="page">
            Work
          </a>
          <a href="/#services">Services</a>
          <a href="/#about">About</a>
          <a className="work-nav-contact" href="/#contact">
            Let&apos;s Talk <ArrowRight size={15} />
          </a>
        </nav>
      </header>

      <section className="work-page-hero section-shell">
        <p className="eyebrow">SELECTED WORK <span>·</span> 2026</p>
        <div className="work-page-hero-main">
          <h1>Thoughtful commerce, <em>built to work.</em></h1>
          <p>
            Shopify storefronts, conversion improvements, and measurement
            systems—made to solve real eCommerce problems.
          </p>
        </div>
        <div className="work-page-summary">
          <span>{projects.length.toString().padStart(2, "0")} PROJECTS</span>
          <span>SHOPIFY <i>·</i> CRO <i>·</i> ANALYTICS</span>
        </div>
      </section>

      <section className="work-page-projects section-shell" aria-label="Projects">
        {/* <div className="work-filter-row">
          <p>Browse by focus</p>
          <div className="work-filters" role="group" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={activeFilter === filter ? "active" : ""}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <span className="work-results-count">
            {visibleProjects.length.toString().padStart(2, "0")} RESULTS
          </span>
        </div> */}

        <div className="work-page-grid">
          {visibleProjects.map((project) => (
            <article
              className="work-project-card"
              key={`${project.number}-${project.title}`}
            >
              <ProjectPreview project={project} />
              <div className="work-project-meta">
                <span>{getProjectType(project)}</span>
                <span>{project.number}</span>
              </div>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="work-project-tags">
                {project.tags.split(" / ").map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="work-page-cta section-shell">
        <div>
          <p className="section-label">HAVE A PROJECT IN MIND?</p>
          <h2>Let&apos;s make your next move a good one.</h2>
        </div>
        <a href="/#contact" className="button">
          Start a conversation <ArrowRight size={16} />
        </a>
      </section>

      <footer className="work-page-footer section-shell">
        <a className="wordmark" href="/#top">Tushal Panara</a>
        <span>Shopify Development · CRO · Analytics</span>
        <a href="/#top">Back to home <ArrowRight size={14} /></a>
      </footer>
    </main>
  );
}
