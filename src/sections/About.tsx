
import {
  MapPin,
  Trophy,
  Dice5,
  BookOpen,
} from 'lucide-react';

import SectionHeading from '../components/SectionHeading';

import './About.css';

function About() {
  return (
    <section
      id="about"
      className="section section-dark about"
      aria-labelledby="about-title"
    >
      <div className="container">

        <SectionHeading
          number="05"
          label="About"
          description="Background & Interests"
        />

        {/* Section introduction */}

        <div className="about-introduction">

          <h2 id="about-title">
            A Little About Me.
          </h2>

          <p className="about-location mono-label">
            <MapPin size={15} strokeWidth={1.5} />
            Ontario, Canada
          </p>

        </div>

        {/* Biography and education */}

        <div className="about-layout">

          <div className="about-biography">

            <h3>Hi, I'm Harbeer.</h3>

            <p>
              I'm a Software Engineering student with
              experience building and supporting enterprise
              applications within the Ontario government.
            </p>

            <p>
              I enjoy solving problems, learning how systems
              work and exploring the intersection of
              technology and business.
            </p>

          </div>

          {/* Education */}

          <div className="about-education">

            <p className="about-education-label mono-label">
              Education
            </p>

            <h3 className="education-university">
              Western University
            </h3>

            <p className="education-degree">
              Bachelor of Engineering Science
            </p>

            <p className="education-program">
              Software Engineering (with Co-op)
            </p>

            <div className="education-metadata mono-label">

              <span>London, Ontario</span>

              <span>Expected April 2027</span>

            </div>

          </div>

        </div>

        {/* Personal interests */}

        <div className="about-interests">

          <p className="about-interests-label mono-label">
            Outside of Work
          </p>

          <ul
            className="about-interests-list"
            aria-label="Personal interests"
          >

            <li className="about-interest">

              <Trophy
                size={30}
                strokeWidth={1.3}
                aria-hidden="true"
              />

              <div className="about-interest-information">

                <span className="about-interest-title">
                  Sports
                </span>

                <span className="about-interest-description">
                  Playing & watching
                </span>

              </div>

            </li>

            <li className="about-interest">

              <Dice5
                size={30}
                strokeWidth={1.3}
                aria-hidden="true"
              />

              <div className="about-interest-information">

                <span className="about-interest-title">
                  Games
                </span>

                <span className="about-interest-description">
                  Board & card games
                </span>

              </div>

            </li>

            <li className="about-interest">

              <BookOpen
                size={30}
                strokeWidth={1.3}
                aria-hidden="true"
              />

              <div className="about-interest-information">

                <span className="about-interest-title">
                  Reading
                </span>

                <span className="about-interest-description">
                  Books & literature
                </span>

              </div>

            </li>

          </ul>

        </div>

      </div>
    </section>
  );
}

export default About;
