
import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-section">

      <div className="footer-container">

        <div className="footer-about">
          <h2>Mahesh<span>.</span></h2>
          <p>
            Java Full Stack Developer passionate about
            building modern and responsive web applications.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <h3>Follow Me</h3>

          <a href="https://github.com/MaheshGade7"
             target="_blank" rel="noreferrer">
            GitHub
          </a>

          <a href="https://www.linkedin.com/"
             target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Mahesh Gade.
          All Rights Reserved.
        </p>
      </div>

      <a href="#home" className="back-to-top">
        ↑
      </a>

    </footer>
  );
}

export default Footer;
