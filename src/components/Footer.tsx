import { ArrowUp } from 'lucide-react';

import { contact } from '../data/contact';

function Footer() {
  const currentYear = new Date().getFullYear();

  function scrollToTop() {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'instant' : 'smooth',
    });
  }

  return (
    <footer className="site-footer">
      <div className="container">

        <div className="footer-content">

          <p className="footer-copyright mono-label">
            © {currentYear} {contact.name}
          </p>

          <button
            type="button"
            className="footer-back-to-top"
            onClick={scrollToTop}
          >
            Back to Top

            <ArrowUp
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
