
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Code2,
} from 'lucide-react';

import SectionHeading from '../components/SectionHeading';

import { projects } from '../data/projects';
import { projectDetails } from '../data/projectDetails';

import './ProjectDetails.css';

function ProjectDetails() {
  const { projectId } = useParams<{ projectId: string }>();

  const [failedImages, setFailedImages] = useState<string[]>([]);

  const project = projects.find(
    (item) => item.id === projectId
  );

  const details = projectDetails.find(
    (item) => item.id === projectId
  );

  const currentIndex = projects.findIndex(
    (item) => item.id === projectId
  );

  const nextProject =
    projects[(currentIndex + 1) % projects.length];

  const mobileScreenshots =
    project?.screenshots?.filter(
      (screenshot) => !failedImages.includes(screenshot.src)
    ) ?? [];

  const hasDesktopImage =
    Boolean(project?.image) &&
    !project?.screenshots?.length &&
    !failedImages.includes(project?.image ?? '');

  function handleImageError(src: string) {
    setFailedImages((previous) =>
      previous.includes(src)
        ? previous
        : [...previous, src]
    );
  }

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });

    if (project) {
      document.title =
        `${project.title} | Harbeer Kehal`;
    }

    return () => {
      document.title = 'Harbeer Kehal | Portfolio';
    };
  }, [projectId, project]);

  if (!project || !details) {
    return (
      <main className="project-not-found section-dark">
        <div className="container">

          <span className="mono-label">
            404 / PROJECT
          </span>

          <h1>Project not found.</h1>

          <p>
            The requested project could not be located.
          </p>

          <Link
            to="/#work"
            className="case-back-link"
          >
            <ArrowLeft size={18} />
            Back to Projects
          </Link>

        </div>
      </main>
    );
  }

  return (
    <main className="case-study">

      {/* Project navigation */}

      <header className="case-navigation section-dark">
        <div className="container case-navigation-inner">

          <Link to="/" className="case-brand">
            Harbeer Kehal
          </Link>

          <Link
            to="/#work"
            className="case-back-link"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>

        </div>
      </header>

      {/* Project introduction */}

      <section className="case-hero section-dark">
        <div className="container">

          <SectionHeading
            number={project.number}
            label="Selected Work"
            description={details.projectType}
          />

          <div className="case-hero-content">

            <p className="case-category mono-label">
              {project.category}
            </p>

            <h1>{project.title}.</h1>

            <p className="case-overview">
              {details.overview}
            </p>

          </div>

          {/* Project metadata */}

          <div className="case-metadata">

            <div className="case-metadata-item">
              <span className="mono-label">
                Role
              </span>

              <p>{project.role}</p>
            </div>

            <div className="case-metadata-item">
              <span className="mono-label">
                Timeline
              </span>

              <p>{project.period}</p>
            </div>

            <div className="case-metadata-item">
              <span className="mono-label">
                Project Type
              </span>

              <p>{details.projectType}</p>
            </div>

          </div>

          {/* Technologies */}

          <ul
            className="case-technologies"
            aria-label="Project technologies"
          >
            {project.technologies.map((technology) => (
              <li key={technology}>
                {technology}
              </li>
            ))}
          </ul>

          {/* Optional external links */}

          {(details.githubUrl || details.demoUrl) && (
            <div className="case-external-links">

              {details.githubUrl && (
                <a
                  href={details.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Code2 size={18} />

                  View Source Code

                  <ArrowUpRight size={16} />
                </a>
              )}

              {details.demoUrl && (
                <a
                  href={details.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Application

                  <ArrowUpRight size={16} />
                </a>
              )}

            </div>
          )}

        </div>
      </section>

      {/* Desktop application screenshot */}

      {hasDesktopImage && project.image && (
        <section className="case-desktop-section section-dark">
          <div className="container">

            <div className="case-desktop-preview">

              <img
                src={project.image}
                alt={project.imageAlt ?? project.title}
                loading="lazy"
                onError={() =>
                  handleImageError(project.image!)
                }
              />

              <span className="case-preview-note mono-label">
                Original Application Screenshot
              </span>

            </div>

          </div>
        </section>
      )}

      {/* Mobile application screenshots */}

      {mobileScreenshots.length > 0 && (
        <section className="case-gallery-section section-dark">
          <div className="container">

            <div className="case-gallery">

              {mobileScreenshots.map((screenshot) => (
                <figure
                  key={screenshot.src}
                  className="case-gallery-item"
                >

                  <img
                    src={screenshot.src}
                    alt={screenshot.alt}
                    loading="lazy"
                    onError={() =>
                      handleImageError(screenshot.src)
                    }
                  />

                  <figcaption className="mono-label">
                    {screenshot.label}
                  </figcaption>

                </figure>
              ))}

              <span className="case-preview-note mono-label">
                Original App Screenshots
              </span>

            </div>

          </div>
        </section>
      )}

      {/* Case study content */}

      <section className="case-content section-light">
        <div className="container">

          {details.sections.map((section) => (
            <article
              key={section.number}
              className="case-content-section"
            >

              <div className="case-section-heading">

                <p className="mono-label">
                  {section.number} / {section.label}
                </p>

                <h2>{section.title}</h2>

              </div>

              <div className="case-section-body">

                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>
                    {paragraph}
                  </p>
                ))}

              </div>

            </article>
          ))}

        </div>
      </section>

      {/* Next project */}

      <section className="case-next section-dark">
        <div className="container">

          <p className="mono-label case-next-label">
            Continue Exploring
          </p>

          {nextProject && (
            <Link
              to={`/projects/${nextProject.id}`}
              className="case-next-link"
            >

              <div>

                <p className="mono-label">
                  Next Project
                </p>

                <h2>{nextProject.title}</h2>

              </div>

              <ArrowRight
                size={36}
                strokeWidth={1.3}
                className="case-next-arrow"
              />

            </Link>
          )}

          <Link
            to="/#work"
            className="case-back-link"
          >
            <ArrowLeft size={16} />
            Back to All Projects
          </Link>

        </div>
      </section>

    </main>
  );
}

export default ProjectDetails;
