import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';

import { projects } from '../data/projects';

import './Projects.css';

function Projects() {
  return (
    <section
      id="work"
      className="section section-dark projects"
      aria-labelledby="projects-title"
    >
      <div className="container">

        <SectionHeading
          number="03"
          label="Work"
          description="Selected Projects"
        />

        {/* Section introduction */}

        <div className="projects-introduction">

          <h2 id="projects-title">
            Selected Projects.
          </h2>

          <p>
            Exploring practical problems through thoughtful design, software engineering and scalable solutions.
          </p>

        </div>

        {/* Featured projects */}

        <div className="projects-grid">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;
