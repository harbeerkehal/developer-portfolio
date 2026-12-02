import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

import type { Project } from '../data/projects';

import './ProjectCard.css';

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const [failedScreenshots, setFailedScreenshots] =
    useState<string[]>([]);

  const isMobileProject =
    Boolean(project.screenshots?.length);

  return (
    <article
      className="project-card"
      id={`project-${project.id}`}
    >

      {/* Project preview */}

      <div
        className={`project-preview ${
          isMobileProject ? 'project-preview-mobile' : ''
        }`}
      >

        {isMobileProject ? (

          <>
            <div className="mobile-showcase">

              {project.screenshots?.map((screenshot, index) => (
                <div
                  key={screenshot.src}
                  className={`mobile-showcase-item ${
                    index === 1 ? 'mobile-showcase-featured' : ''
                  }`}
                >

                  <div className="mobile-device">

                    {failedScreenshots.includes(screenshot.src) ? (
                      <div className="mobile-image-placeholder">
                        Screenshot unavailable
                      </div>
                    ) : (
                      <img
                        src={screenshot.src}
                        alt={screenshot.alt}
                        className="mobile-screenshot"
                        loading="lazy"
                        onError={() =>
                          setFailedScreenshots((previous) => [
                            ...previous,
                            screenshot.src,
                          ])
                        }
                      />
                    )}

                  </div>

                  <span className="mobile-screen-label">
                    {screenshot.label}
                  </span>

                </div>
              ))}

            </div>

            {/* Original screenshot attribution */}

            <span className="project-preview-note mono-label">
              Original App Screenshots
            </span>

          </>

        ) : project.image && !imageFailed ? (

          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            className="project-image"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />

        ) : (

          <div className="project-image-placeholder">

            <span className="placeholder-project-number">
              {project.number}
            </span>

            <span className="mono-label">
              Application Preview
            </span>

            <span className="project-placeholder-note">
              Screenshot coming soon
            </span>

          </div>

        )}

      </div>

      {/* Project metadata */}

      <div className="project-metadata mono-label">

        <span>
          {project.number} / {project.category}
        </span>

        <span>
          {project.period}
        </span>

      </div>

      {/* Project information */}

      <div className="project-information">

        <h3 className="project-title">
          {project.title}
        </h3>

        <p className="project-role">
          {project.role}
        </p>

        <p className="project-description">
          {project.description}
        </p>

        <ul
          className="project-technologies"
          aria-label="Project technologies"
        >
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="project-technology"
            >
              {technology}
            </li>
          ))}
        </ul>

      </div>

      {/* Case study navigation */}

      <div className="project-footer">

        <span className="project-case-study-status mono-label">
          Case Study Coming Soon
          <ArrowUpRight size={18} aria-hidden="true" />
        </span>

      </div>

    </article>
  );
}

export default ProjectCard;