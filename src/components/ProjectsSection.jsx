import Projects from "./Projects";

export default function ProjectsSection() {
  return (
    <section className="projects" id="projects">
      {" "}
      <div className="container">
        {" "}
        <div className="section-header" data-aos="fade-up">
          {" "}
          <span className="section-tag">
            Portfolio
          </span>
          {" "}
          <h2 className="section-title">
            {" "}
            Featured
            {" "}
            <span className="highlight">
              Projects
            </span>
            {" "}
          </h2>
          {" "}
          <p className="section-desc">
            Some of my recent work that I'm proud of
          </p>
          {" "}
        </div>
        {" "}
        <Projects />
        {" "}
      </div>
      {" "}
    </section>
  );
}
