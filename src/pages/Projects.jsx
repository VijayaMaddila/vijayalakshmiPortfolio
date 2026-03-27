const projects = [
  {
    title: "Vfashion",
    description:
      "A modern online shopping website where users can browse and explore a wide range of fashion products. Built with React and CSS for a smooth, responsive shopping experience.",
    tech: ["React", "CSS"],
    demo: "https://vfashion-lehe.vercel.app/",
    code: "https://github.com/VijayaMaddila/Vfashion",
    gradient: "linear-gradient(135deg, #6c63ff, #a855f7)",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
  },
  {
    title: "Library Management System",
    description:
      "A web-based library management system to manage books, members, and borrowing records. Supports adding, searching, and tracking books along with member management.",
    tech: ["Java", "Spring Boot", "MySQL", "React", "CSS", "REST Apis"],
    demo: "#",
    code: "#",
    gradient: "linear-gradient(135deg, #06b6d4, #6c63ff)",
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80",
  },
  {
    title: "FoodVibe",
    description:
      "A food delivery application where users can browse restaurants, explore menus, and place orders online. Designed for a fast and seamless food ordering experience.",
    tech: ["Java", "Mysql", "JDBC", "JSP"],
    demo: "#",
    code: "#",
    gradient: "linear-gradient(135deg, #f59e0b, #ef4444)",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="section-label">WHAT I&apos;VE BUILT</div>
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.title} className="project-card">
            <div
              className="project-card-top"
              style={{ background: project.gradient }}
            >
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              )}
            </div>
            <div className="project-card-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t} className="tech-tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.demo} className="project-link">
                  Live Demo ↗
                </a>
                <a href={project.code} className="project-link">
                  Source ↗
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
