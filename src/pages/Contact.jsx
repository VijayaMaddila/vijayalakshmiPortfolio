function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="section-label">LET&apos;S TALK</div>
      <h2 className="section-title">Get In Touch</h2>
      <p className="contact-subtitle">
        Have a project in mind or just want to say hello? My inbox is always
        open!
      </p>
      <div className="contact-grid">
        <a href="mailto:vijayamaddila22@gmail.com" className="contact-card">
          <span className="contact-icon">📧</span>
          <div>
            <div className="contact-card-label">Email</div>
            <div className="contact-card-value">vijayamaddila22@gmail.com</div>
          </div>
          <span className="contact-arrow">→</span>
        </a>
        <a
          href="https://github.com/VijayaMaddila"
          className="contact-card"
          target="_blank"
          rel="noreferrer"
        >
          <span className="contact-icon">🐙</span>
          <div>
            <div className="contact-card-label">GitHub</div>
            <div className="contact-card-value">github.com/VijayaMaddila</div>
          </div>
          <span className="contact-arrow">→</span>
        </a>
        <a
          href="https://linkedin.com/in/maddila-vijayalakshmi-3320ba29a"
          className="contact-card"
          target="_blank"
          rel="noreferrer"
        >
          <span className="contact-icon">💼</span>
          <div>
            <div className="contact-card-label">LinkedIn</div>
            <div className="contact-card-value">
              linkedin.com/in/maddila-vijayalakshmi-3320ba29a
            </div>
          </div>
          <span className="contact-arrow">→</span>
        </a>
      </div>
      <a
        href="mailto:vijayamaddila22@gmail.com"
        className="btn btn-primary contact-cta"
      >
        Say Hello ✉
      </a>
    </section>
  );
}

export default Contact;
