
import React from "react";
import "./Projects.css";

function Projects() {

  const projects = [
    {
      title: "Hospital Management System",
      description:
        "A web application to manage patients, doctors and appointments with an admin dashboard.",
      tech: "Java, JSP, Servlets, JDBC, MySQL",
      github: "https://github.com/MaheshGade7/Hospital-Management-System.git"
    },
    {
      title: "ShopEase - E-commerce",
      description:
        "A full stack e-commerce application with product browsing, cart, authentication and order management.",
      tech: "Spring Boot, React.js, MySQL",
      github: "https://github.com/yourusername/ShopEase"
    },
    {
      title: "Personal Portfolio",
      description:
        "A responsive personal portfolio website to showcase my skills, projects and professional profile.",
      tech: "React.js, JavaScript, HTML, CSS",
      github: "https://github.com/MaheshGade7/My_Portfolio.git"
    }
  ];

  return (
    <section className="projects-section" id="projects">

      <div className="projects-container">

        <div className="projects-heading">
          <h2>My <span>Projects</span></h2>
          <p>Some of my recent work</p>
        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              <div className="project-number">
                0{index + 1}
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-btn"
              >
                View GitHub →
              </a>

            </div>
          ))}

        </div>
      </div>

    </section>
  );
}

export default Projects;
