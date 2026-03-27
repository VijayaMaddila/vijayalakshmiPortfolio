function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg-glow" />
      <div className="hero-content">
        <div className="hero-badge">Available for work ✦</div>
        <p className="hero-greeting">Hi, I am</p>
        <h1 className="hero-name">Vijayalakshmi Maddila</h1>
        <h2 className="hero-role">
          <span className="role-cursor">Full stack developer</span>
        </h2>
        <p className="hero-bio">
          I build clean, responsive, and user-friendly web applications. As a
          Full Stack Developer, I specialize in both frontend and backend
          development, turning ideas into scalable and real-world products.
          Passionate about writing efficient code and creating seamless user
          experiences.
        </p>
        <div className="hero-buttons">
          <a
            href="#projects"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="btn btn-outline"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Contact Me
          </a>
        </div>
        <div className="hero-scroll-hint">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </div>
      <div className="hero-avatar">
        <div className="avatar-ring" />
        <img src="/IMG20240727213728.jpg" alt="Vijayalakshmi Maddila" className="avatar-placeholder" />
      </div>
    </section>
  );
}

export default Hero;
