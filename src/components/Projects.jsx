export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-header">
        <p className="eyebrow">Projects</p>
        <h2>Featured work</h2>
        <p>
          One example project that demonstrates responsive layout, clean
          styling, and a polished presentation of skills, education, and
          achievements.
        </p>
      </div>
      <div className="card-grid project-grid">
        <article className="project-card">
          <div className="project-tag">Project 1</div>
          <h3>Personal Portfolio Website</h3>
          <p>
            Responsive portfolio showcasing skills, education, and achievements
            with a clean, modern interface.
          </p>
          <p className="project-tech">
            <strong>Technologies:</strong> HTML, CSS
          </p>
        </article>
      </div>
    </section>
  )
}
