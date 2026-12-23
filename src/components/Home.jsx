
import React from 'react';

function Home() {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-7 hero-content">

            <p className="welcome-text">
              HELLO, I'M
            </p>

            <h1>
              Mahesh <span>Gade</span>
            </h1>

            <h2>
              Java Full Stack Developer
            </h2>

            <p className="hero-description">
              I am an MCA graduate and passionate Java Full Stack
              Developer. I enjoy building responsive web applications
              using Java, Spring Boot, React and MySQL.
              I am looking for an opportunity to start my career
              as a Software Developer.
            </p>

            <div className="hero-buttons">

              <a href="#contact" className="btn btn-info me-3">
                Contact Me
              </a>

              <a
                href="/Mahesh_Resume.pdf"
                className="btn btn-outline-light"
                download
              >
                Download Resume
              </a>

            </div>

            <div className="social-links mt-4">
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                GitHub
              </a>

              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>

          </div>

          {/* Right Profile */}
          <div className="col-lg-5 text-center">
            <div className="profile-circle">
              <img src="/profile.png" alt="Mahesh Gade" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Home;
