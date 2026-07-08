import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Point this to your local backend for now
const API_URL = "https://portfolio-project-6x9g.onrender.com/api/projects";

function App() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // Fetch data from backend API
    axios.get(API_URL)
      .then(response => {
        setProjects(response.data);
      })
      .catch(error => {
        console.error("Error retrieving data from backend:", error);
      });
  }, []);

  return (
    <div className="portfolio-container">
      <header className="portfolio-header">
        <h1>My Personal Portfolio</h1>
        <p>Full-Stack Developer | Specialized Showcase</p>
      </header>

      <main>
        <section className="projects-section">
          <h2>Featured Projects</h2>
          {projects.length === 0 ? (
            <p>No projects found. Add some data to your database!</p>
          ) : (
            <div className="projects-grid">
              {projects.map((project) => (
                <div key={project._id} className="project-card">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech-tags">
                    {project.techStack.map((tech, index) => (
                      <span key={index} className="tag">{tech}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn btn-primary">Live Demo</a>
                    <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn btn-secondary">GitHub</a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;