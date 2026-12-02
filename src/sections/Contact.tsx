
import { ArrowUpRight } from 'lucide-react';

import SectionHeading from '../components/SectionHeading';

import { contact } from '../data/contact';

import './Contact.css';

function Contact() {
  return (
    <section
      id="contact"
      className="section section-light contact"
      aria-labelledby="contact-title"
    >
      <div className="container">

        <SectionHeading
          number="06"
          label="Contact"
          description="Get in Touch"
        />

        {/* Section introduction */}

        <div className="contact-introduction">

          <h2 id="contact-title">
            Get in touch.
          </h2>

          <p className="contact-description">
            Open to full-time opportunities in software
            engineering, business analysis and quality
            assurance starting May 2027.
          </p>

        </div>

        {/* Contact links */}

        <div className="contact-links">

          <a
            href={`mailto:${contact.email}`}
            className="contact-link"
          >

            <div className="contact-link-heading">

              <span className="contact-link-title">
                Email
              </span>

              <ArrowUpRight
                size={20}
                strokeWidth={1.5}
                className="contact-link-arrow"
                aria-hidden="true"
              />

            </div>

            <span className="contact-link-description">
              {contact.email}
            </span>

          </a>

          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >

            <div className="contact-link-heading">

              <span className="contact-link-title">
                LinkedIn
              </span>

              <ArrowUpRight
                size={20}
                strokeWidth={1.5}
                className="contact-link-arrow"
                aria-hidden="true"
              />

            </div>

            <span className="contact-link-description">
              Professional profile
            </span>

          </a>

          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >

            <div className="contact-link-heading">

              <span className="contact-link-title">
                GitHub
              </span>

              <ArrowUpRight
                size={20}
                strokeWidth={1.5}
                className="contact-link-arrow"
                aria-hidden="true"
              />

            </div>

            <span className="contact-link-description">
              Projects & source code
            </span>

          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;
