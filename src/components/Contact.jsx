export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="section-header">
        <p className="eyebrow">Contact</p>
        <h2>Let’s connect</h2>
        <p>
          Feel free to reach out by email or visit my GitHub to explore more of
          my work.
        </p>
      </div>
      <div className="contact-grid">
        <a href="mailto:rajishar986@gmail.com" className="contact-card">
          <h3>Email</h3>
          <p>rajishar986@gmail.com</p>
        </a>
        <a
          href="https://github.com/Rajisha86"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <h3>GitHub</h3>
          <p>@Rajisha86</p>
        </a>
      </div>
    </section>
  )
}
