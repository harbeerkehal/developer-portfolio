import {ArrowUpRight, Download, FileText, FileDown} from 'lucide-react';

import SectionHeading from '../components/SectionHeading';

import {
  employer,
  experience,
  professionalImpact,
} from '../data/experience';

import './Experience.css';

const RESUME_PATH = '/resume/Harbeer-Kehal-Resume.pdf';

function Experience() {
  return (
    <section
      id="experience"
      className="section section-light experience"
      aria-labelledby="experience-title"
    >
      <div className="container">

        <SectionHeading
          number="02"
          label="Experience"
          description="Professional Background"
        />

        <div className="experience-layout">

          {/* Section introduction */}

          <div className="experience-introduction">

            <h2 id="experience-title">
              Professional
              <br />
              Experience.
            </h2>

            <p>
              	Enterprise software development, business analysis, quality assurance and process automation within the Ontario government.
            </p>

            {/* Resume panel */}

            <div className="experience-resume-panel">

            {/* View Resume */}

                <a
                    href={RESUME_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resume-panel-header"
                    aria-label="View resume PDF in a new tab"
                >
                    <FileText
                        size={30}
                        strokeWidth={1.3}
                        className="resume-document-icon"
                    />

                    <div className="resume-panel-information">
                        <span className="resume-panel-title">
                            View Resume
                        </span>

                        <span className="resume-panel-subtitle mono-label">
                            Open in New Tab / PDF
                        </span>
                    </div>

                    <ArrowUpRight
                        size={20}
                        strokeWidth={1.5}
                        className="resume-panel-arrow"
                    />
                </a>

                {/* Download Resume */}

                <a
                    href={RESUME_PATH}
                    download="Harbeer-Kehal-Resume.pdf"
                    className="resume-panel-header resume-panel-download"
                    aria-label="Download resume PDF"
                >
                    <FileDown
                        size={30}
                        strokeWidth={1.3}
                        className="resume-document-icon"
                    />

                    <div className="resume-panel-information">
                        <span className="resume-panel-title">
                            Download Resume
                        </span>

                        <span className="resume-panel-subtitle mono-label">
                            Save a Local Copy / PDF
                        </span>
                    </div>

                    <Download
                        size={20}
                        strokeWidth={1.5}
                        className="resume-panel-arrow"
                    />
                </a>

            </div>
          </div>

          {/* Employment history */}

          <div className="experience-history">

            <div className="employer-heading">

              <h3>{employer.name}</h3>

              <p className="employer-branch">
                {employer.branch} · {employer.location}
              </p>

              <p className="employer-ministry">
                {employer.ministry}
              </p>

            </div>

            <ol className="experience-timeline">

              {experience.map((role) => (
                <li
                  key={role.id}
                  className="experience-role"
                >

                  <div
                    className="timeline-marker"
                    aria-hidden="true"
                  />

                  <div className="experience-role-header">

                    <h3>{role.title}</h3>

                    <span className="experience-period mono-label">
                      {role.period}
                    </span>

                  </div>

                  <p className="experience-description">
                    {role.description}
                  </p>

                  <ul
                    className="experience-technologies"
                    aria-label="Relevant technologies and expertise"
                  >
                    {role.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="experience-technology"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>

                </li>
              ))}

            </ol>
          </div>

        </div>

        {/* Professional impact */}

        <div className="experience-impact">

          <p className="impact-heading mono-label">
            Selected Professional Impact
          </p>

          <div className="impact-grid">

            {professionalImpact.map((metric) => (
              <div
                key={metric.description}
                className="impact-item"
              >

                <span className="impact-value">
                  {metric.value}
                </span>

                <p className="impact-description">
                  {metric.description}
                </p>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;