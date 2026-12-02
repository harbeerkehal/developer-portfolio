import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

import './Navbar.css';

const navigationLinks = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">

        <Link
          to="/#home"
          className="navbar-brand"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">/</span>
          Harbeer Kehal
        </Link>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`navbar-links ${menuOpen ? 'is-open' : ''}`}
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              to={`/${link.href}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
