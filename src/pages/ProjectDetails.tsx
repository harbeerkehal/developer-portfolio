import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ArrowRight, Code2 } from 'lucide-react';

import { projects } from '../data/projects';
import { projectDetails } from '../data/projectDetails';

import DesktopGallery from '../components/DesktopGallery';

import './ProjectDetails.css';

function ProjectDetails() {
  const { projectId } = useParams<{ projectId: string }>();
  const [failedImages, setFailedImages] = useState<string[]>([]);

  const project = projects.find((item) => item.id === projectId);
  const details = projectDetails.find((item) => item.id === projectId);
  const currentIndex = projects.findIndex((item) => item.id === projectId);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const mobileScreenshots =
    project?.screenshots?.filter(
      (screenshot) => !failedImages.includes(screenshot.src)
    ) ?? [];

  const desktopScreenshots = project?.desktopScreenshots ?? [];
  const desktopImage = project?.image;
  const hasDesktopImage =
    Boolean(desktopImage) &&
    !desktopScreenshots.length &&
    !project?.screenshots?.length &&
    !failedImages.includes(desktopImage ?? '');

  function handleImageError(src: string) {
    setFailedImages((previous) =>
      previous.includes(src) ? previous : [...previous, src]
    );
  }

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });

    if (project) {
      document.title = `${project.title} | Harbeer Kehal`;
    }

    return () => {
      document.title = 'Harbeer Kehal | Portfolio';
    };
  }, [projectId, project]);

  if (!project || !details) {
    return (
      <main className="project-not-found section-dark">
        <div className="container">
          <h1>Project not found</h1>
          <p>The requested project could not be located.</p>

          <Link to="/#work" className="case-back-link">
            <ArrowLeft size={18} aria-hidden="true" />
            Back to projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="case-study">
      <header className="case-navigation section-dark">
        <div className="container case-navigation-inner">
          <Link to="/" className="case-brand">
            Harbeer Kehal
          </Link>

          <Link to="/#work" className="case-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to projects
          </Link>
        </div>
      </header>

      <section className="case-hero section-dark" aria-labelledby="case-title">
        <div className="container">
          <div className="case-hero-content">
            <p className="case-category">{project.category}</p>
            <h1 id="case-title">{project.title}</h1>
            <p className="case-overview">{details.overview}</p>
          </div>

          <div className="case-metadata">
            <div className="case-metadata-item">
              <span>Role</span>
              <p>{project.role}</p>
            </div>
            <div className="case-metadata-item">
              <span>Timeline</span>
              <p>{project.period}</p>
            </div>
            <div className="case-metadata-item">
              <span>Project type</span>
              <p>{details.projectType}</p>
            </div>
          </div>

          <ul className="case-technologies" aria-label="Project technologies">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>

          {(details.githubUrl || details.demoUrl) && (
            <div className="case-external-links">
              {details.githubUrl && (
                <a
                  href={details.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Code2 size={18} aria-hidden="true" />
                  View source code
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {details.demoUrl && (
                <a
                  href={details.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {details.demoLabel ?? 'Live application'}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      {desktopScreenshots.length > 0 && (
        <section className="case-desktop-section section-dark">
          <div className="container">
            <DesktopGallery
              key={project.id}
              screenshots={desktopScreenshots}
              title={project.title}
              variant="case"
            />
          </div>
        </section>
      )}

      {hasDesktopImage && desktopImage && (
        <section className="case-desktop-section section-dark">
          <div className="container">
            <div className="case-desktop-preview">
              <img
                src={desktopImage}
                alt={project.imageAlt ?? project.title}
                loading="lazy"
                onError={() => handleImageError(desktopImage)}
              />
              <span className="case-preview-note">
                Original application screenshot
              </span>
            </div>
          </div>
        </section>
      )}

      {mobileScreenshots.length > 0 && (
        <section className="case-gallery-section section-dark">
          <div className="container">
            <div className="case-gallery">
              {mobileScreenshots.map((screenshot) => (
                <figure key={screenshot.src} className="case-gallery-item">
                  <img
                    src={screenshot.src}
                    alt={screenshot.alt}
                    loading="lazy"
                    onError={() => handleImageError(screenshot.src)}
                  />
                  <figcaption>{screenshot.label}</figcaption>
                </figure>
              ))}
              <span className="case-preview-note">
                Original app screenshots
              </span>
            </div>
          </div>
        </section>
      )}

      <section className="case-content section-light" aria-label="Case study">
        <div className="container">
          <div className="case-editorial">
            <div className="case-intro-grid">
              <article>
                <h2>About the project</h2>
                <p>{details.motivation}</p>
              </article>
              <article>
                <h2>My contribution</h2>
                <p>{details.contribution}</p>
              </article>
            </div>

            <section className="case-editorial-section">
              <h2>What I built</h2>
              <dl className="case-feature-grid">
                {details.features.map((feature) => (
                  <div key={feature.title} className="case-feature">
                    <dt>{feature.title}</dt>
                    <dd>{feature.description}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="case-editorial-section">
              <h2>System architecture</h2>
              <p className="case-architecture-intro">
                {details.architecture.description}
              </p>
              <figure className="case-architecture">
                <ol className="case-architecture-flow" aria-label="System data flow">
                  {details.architecture.steps.map((step) => (
                    <li key={step.title} className="case-architecture-step">
                      <div className="case-architecture-node">
                        <span className="case-node-title">{step.title}</span>
                        <span className="case-node-description">{step.description}</span>
                      </div>
                    </li>
                  ))}
                </ol>
                {details.architecture.note && (
                  <figcaption>{details.architecture.note}</figcaption>
                )}
              </figure>
            </section>

            <div className="case-engineering">
              {details.sections.map((section) => (
                <article key={section.title} className="case-engineering-section">
                  <h2>{section.title}</h2>

                  <div className="case-engineering-copy">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {section.metrics?.length ? (
                    <div className="case-evidence">
                      <dl className="case-metrics">
                        {section.metrics.map((metric) => (
                          <div key={metric.label} className="case-metric">
                            <dt>{metric.label}</dt>
                            <dd>{metric.value}</dd>
                          </div>
                        ))}
                      </dl>
                      {section.metricNote && (
                        <p className="case-metric-note">{section.metricNote}</p>
                      )}
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="case-next section-dark">
        <div className="container">
          {nextProject && (
            <Link
              to={`/projects/${nextProject.id}`}
              className="case-next-link"
            >
              <div>
                <p>Next project</p>
                <h2>{nextProject.title}</h2>
              </div>
              <ArrowRight
                size={36}
                strokeWidth={1.3}
                className="case-next-arrow"
                aria-hidden="true"
              />
            </Link>
          )}

          <Link to="/#work" className="case-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to all projects
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ProjectDetails;