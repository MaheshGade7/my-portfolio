
import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-heading">
          <h2>About <span>Me</span></h2>
          <p>Get to know me</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>I'm Mahesh Gade</h3>

            <h4>Java Full Stack Developer</h4>

            <p>
              I am an MCA graduate with a strong interest in
              Java Full Stack Development. I have knowledge of
              Core Java, Spring Boot, React.js and MySQL.
              I enjoy developing responsive web applications
              and learning new technologies.
            </p>

            <p>
              My goal is to start my career as a Software
              Developer and contribute to real-world projects
              while continuously improving my technical skills.
            </p>

            <a href="#contact" className="about-btn">
              Let's Connect
            </a>
          </div>

          <div className="about-info">
            <div className="info-card">
              <h3>Education</h3>
              <p>Master of Computer Applications (MCA)</p>
            </div>

            <div className="info-card">
              <h3>Role</h3>
              <p>Java Full Stack Developer</p>
            </div>

            <div className="info-card">
              <h3>Location</h3>
              <p>Pune, Maharashtra</p>
            </div>

            <div className="info-card">
              <h3>Experience</h3>
              <p>Fresher</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
