
import { useState } from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';

import type { Project } from '../data/projects';
import { Link } from 'react-router-dom';

import './ProjectCard.css';
import { projectDetails } from '../data/projectDetails';


interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const [failedScreenshots, setFailedScreenshots] =
    useState<string[]>([]);

  const isMobileProject =
    Boolean(project.screenshots?.length);

  const githubUrl = projectDetails.find(
    (item) => item.id === project.id
  )?.githubUrl;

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
                  key={screenshot.previewSrc}
                  className={`mobile-showcase-item ${
                    index === 1 ? 'mobile-showcase-featured' : ''
                  }`}
                >

                  <div className="mobile-device">

                    {failedScreenshots.includes(screenshot.previewSrc) ? (
                      <div className="mobile-image-placeholder">
                        Screenshot unavailable
                      </div>
                    ) : (
                      <img
                        src={screenshot.previewSrc}
                        alt={screenshot.alt}
                        className="mobile-screenshot"
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedScreenshots((previous) => [
                            ...previous,
                            screenshot.previewSrc,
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
            decoding="async"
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
          {project.category}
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

        <Link
          to={`/projects/${project.id}`}
          className="project-case-study-link mono-label"
        >
          Explore Project
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>

        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-github-link mono-label"
          >
            <Code2 size={16} aria-hidden="true" />
            GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}

      </div>

    </article>
  );
}

export default ProjectCard;
