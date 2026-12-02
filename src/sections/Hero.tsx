import { ArrowUpRight, ArrowDown } from 'lucide-react';
import './Hero.css';
import InteractiveGeometry from '../components/InteractiveGeometry';

function Hero() {
  return (
    <section
      id="home"
      className="hero section-dark"
      aria-labelledby="hero-title"
    >
      <div className="container hero-container">

        <div className="hero-main">

          {/* Left: Introduction */}

          <div className="hero-content">
            <p className="hero-name">
              Harbeer Kehal
            </p>

            <h1 id="hero-title" className="hero-title">
              Software
            <br />
              Engineer.
            </h1>

            <p className="hero-specialties mono-label">
              Full-stack / Backend / Automation
            </p>

            <p className="hero-description">
              I build reliable software, scalable systems
              and tools that solve real-world problems.
            </p>

            <div className="hero-actions">
              <a
                href="#experience"
                className="hero-primary-button"
              >
                View Experience
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#contact"
                className="hero-secondary-button"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Right: Interactive geometry */}

          <div className="hero-visual">
            <div className="geometry-frame">

              <span className="frame-corner top-left" />
              <span className="frame-corner top-right" />
              <span className="frame-corner bottom-left" />
              <span className="frame-corner bottom-right" />

              <InteractiveGeometry/>

            </div>

            <div className="geometry-caption mono-label">
              <span>Figure 1 - Torus Knot</span>
              <span>Interactive Panel</span>
            </div>
          </div>

        </div>

        {/* Bottom information bar */}

        <div className="hero-footer">
          <div className="hero-location mono-label">
            <span>Ontario, Canada</span>
            <span>Western University / 2027</span>
          </div>

          <a
            href="#experience"
            className="hero-scroll mono-label"
          >
            Scroll to Explore
            <ArrowDown size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Hero;
