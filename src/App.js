import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Minaxi</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section id="home" className="hero">
        <h1>WELCOME</h1>
        <p className="tagline">
          Break barriers. Build confidence through code.
        </p>
        <h2>Start Your Developer Journey</h2>
        <p className="hero-subtext">
          I build responsive, clean and user-focused web applications using modern technologies.
        </p>
        <a href="#projects" className="btn">Explore My Work</a>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>My Skills</h2>

        <div className="cards">
          <div className="card">
            <h3>☕ Java</h3>
            <p>Strong OOP concepts and backend logic.</p>
          </div>

          <div className="card">
            <h3>⚛️ React</h3>
            <p>Modern UI development with reusable components.</p>
          </div>

          <div className="card">
            <h3>🌐 JavaScript</h3>
            <p>Dynamic and interactive web applications.</p>
          </div>

          <div className="card">
            <h3>🎨 HTML & CSS</h3>
            <p>Clean layouts with responsive design.</p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section dark">
        <h2>Projects</h2>

        <div className="cards">
          <div className="card">
            <h3>Portfolio Website</h3>
            <p>Responsive portfolio built using React.</p>
          </div>

          <div className="card">
            <h3>Java Application</h3>
            <p>OOP-based system with structured design.</p>
          </div>

          <div className="card">
            <h3>Mini Web Apps</h3>
            <p>Practice-based projects for JS fundamentals.</p>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section">
        <h2>Achievements</h2>

        <div className="stats">
          <div className="stat-box">
            <h3>10+</h3>
            <p>Projects Built</p>
          </div>

          <div className="stat-box">
            <h3>5+</h3>
            <p>Technologies</p>
          </div>

          <div className="stat-box">
            <h3>100+</h3>
            <p>Hours Coding</p>
          </div>

          <div className="stat-box">
            <h3>4★</h3>
            <p>Confidence</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section dark contact">
        <h2>Contact</h2>
        <p>Email: minaxi@example.com</p>
        <p>Phone: +91 XXXXX XXXXX</p>
      </section>

      {/* Footer */}
      <footer>
        <h3>minaxi Portfolio</h3>
        <p>Building skills. Creating impact.</p>
      </footer>

    </div>
  );
}

export default App;