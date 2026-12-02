
import SectionHeading from '../components/SectionHeading';

import {
  skillCategories,
  professionalSkills,
} from '../data/skills';

import './Skills.css';

function Skills() {
  return (
    <section
      id="skills"
      className="section section-light skills"
      aria-labelledby="skills-title"
    >
      <div className="container">

        <SectionHeading
          number="04"
          label="Skills"
          description="Technical Capabilities"
        />

        {/* Section introduction */}

        <div className="skills-introduction">

          <h2 id="skills-title">
            Skills &
            <br />
            Technologies.
          </h2>

          <p>
            Technical, analytical and interpersonal skills
            developed through enterprise experience,
            academic projects and hands-on software
            development.
          </p>

        </div>

        {/* Technical and analytical skills */}

        <div className="skills-grid">

          {skillCategories.map((category) => (
            <article
              key={category.id}
              className="skill-category"
            >

              <span className="skill-category-number mono-label">
                {category.number} /
              </span>

              <h3 className="skill-category-title">
                {category.title}
              </h3>

              <ul
                className="skill-list"
                aria-label={category.title}
              >
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="skill-item"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

            </article>
          ))}

        </div>

        {/* Professional skills */}

        <article className="professional-skills">

          <div className="professional-skills-heading">

            <span className="skill-category-number mono-label">
              07 /
            </span>

            <h3 className="skill-category-title">
              Professional Skills
            </h3>

          </div>

          <ul
            className="skill-list professional-skills-list"
            aria-label="Professional skills"
          >
            {professionalSkills.map((skill) => (
              <li
                key={skill}
                className="skill-item"
              >
                {skill}
              </li>
            ))}
          </ul>

        </article>

      </div>
    </section>
  );
}

export default Skills;
