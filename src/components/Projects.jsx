import { useEffect, useState } from "react";
import { projectsData } from "../data/projects";

const filters = [
  ["all", "All"],
  ["web", "Web App"],
  ["landing", "Landing Page"],
  ["ecommerce", "E-Commerce"],
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [limit, setLimit] = useState(6);

  const filtered =
    filter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  // Fade-up animation for the cards (same as initAOS in the original)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("aos-animate");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    document
      .querySelectorAll("#projectsGrid [data-aos]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filter, limit]);

  const selectFilter = (value) => {
    setFilter(value);
    setLimit(6);
  };

  return (
    <>
      <div className="projects-filter" data-aos="fade-up">
        {filters.map(([value, label]) => (
          <button
            key={value}
            data-filter={value}
            className={`filter-btn${filter === value ? " active" : ""}`}
            onClick={() => selectFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>{" "}
      <div className="projects-grid" id="projectsGrid">
        {filtered.slice(0, limit).map((project) => (
          <div
            // new key on filter/load more replays the animation, as before
            key={`${filter}-${limit}-${project.id}`}
            className="project-card"
            data-aos="fade-up"
            data-category={project.category}
          >
            <div className="project-image">
              <img src={project.image} alt={project.title} loading="lazy" />
              <div className="project-overlay">
                <div className="project-links">
                  <a href={String(project.github)} target="_blank" rel="noopener noreferrer" className="project-link" title="View Code">
                    <i className="fab fa-github" />
                  </a>{" "}
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link" title="Live Demo">
                    <i className="fas fa-external-link-alt" />
                  </a>
                </div>
              </div>
            </div>
            <div className="project-content">
              <span className="project-category">{project.category}</span>{" "}
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>{" "}
      <div className="projects-actions" data-aos="fade-up">
        <button
          className="btn btn-outline"
          id="loadMoreBtn"
          style={{ display: filtered.length <= limit ? "none" : "inline-flex" }}
          onClick={() => setLimit(limit + 3)}
        >
          {" "}
          <span>Load More Projects</span> <i className="fas fa-plus" />{" "}
        </button>
      </div>
    </>
  );
}
