import { useState } from 'react';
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
        <a
          href="#home"
          className="navbar-brand"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">/</span>
          Harbeer Kehal
        </a>

        <button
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
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
