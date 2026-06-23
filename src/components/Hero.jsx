export default function Hero() {
  return (
    <section id="home" className="section hero-section">
      <div className="hero-copy">
        <p className="eyebrow">Hello, I’m</p>
        <h1>Rajisha M V</h1>
        <p className="hero-intro">
          B.Tech Computer Science Engineering student passionate about building
          clean, responsive websites and useful software solutions. I enjoy
          learning new technologies and turning ideas into polished projects.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="button button-primary">
            View Projects
          </a>
          <a href="#contact" className="button button-secondary">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-panel">
        <div className="hero-panel-card">
          <span className="panel-tag">Current</span>
          <h2>3rd Year CSE Student</h2>
          <p>
            Studying at Sree Narayana Guru College of Engineering and Technology
            with a focus on web development, programming, and practical software
            skills.
          </p>
        </div>
        <div className="hero-highlights">
          <div className="highlight-card">
            <h3>Career Goal</h3>
            <p>
              Launch a strong software career by learning, building, and
              collaborating on impactful applications.
            </p>
          </div>
          <div className="highlight-card">
            <h3>Professional Focus</h3>
            <p>
              Responsive UI, modern React patterns, and clean, user-friendly
              layouts.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
