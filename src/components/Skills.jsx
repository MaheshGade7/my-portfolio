
import React from "react";
import "./Skills.css";

function Skills() {

  const skills = [
    { name: "HTML", level: "80%", percent: 80 },
    { name: "CSS", level: "75%", percent: 75 },
    { name: "JavaScript", level: "60%", percent: 60 },
    { name: "Core Java", level: "60%", percent: 60 },
    { name: "Spring Boot", level: "50%", percent: 50 },
    { name: "React.js", level: "50%", percent: 50 },
    { name: "MySQL", level: "65%", percent: 65 },
    { name: "Bootstrap", level: "70%", percent: 70 },
  ];

  return (
    <section className="skills-section" id="skills">

      <div className="skills-container">

        <div className="skills-heading">
          <h2>My <span>Skills</span></h2>
          <p>Technologies and tools I work with</p>
        </div>

        <div className="skills-grid">

          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>

              <div className="skill-info">
                <h3>{skill.name}</h3>
                <span>{skill.level}</span>
              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: skill.percent + "%" }}
                ></div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;
