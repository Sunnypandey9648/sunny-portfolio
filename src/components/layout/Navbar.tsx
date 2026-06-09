import { useState, useEffect, type FC } from 'react';
import { scrollToSection } from '@/utils/helpers';
import { personalInfo } from '@/data/portfolioData';
import type { NavLink } from '@/types';
import ThemeToggle from '@/components/ui/ThemeToggle';
import './Navbar.css';

const navLinks: NavLink[] = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'genai', label: 'GenAI' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'publications', label: 'Research' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
}

const Navbar: FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNav = (id: string): void => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <button className="navbar__logo" onClick={() => handleNav('hero')} aria-label="Go to top">
          <span className="navbar__logo-bracket">&lt;</span>
          <span className="navbar__logo-name">SP</span>
          <span className="navbar__logo-bracket">/&gt;</span>
        </button>

        <ul className="navbar__links">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                className={`navbar__link ${activeSection === link.id ? 'navbar__link--active' : ''}`}
                onClick={() => handleNav(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <ThemeToggle />
        <a href={personalInfo.resumeUrl} download className="navbar__cta btn btn-primary">
          Resume
        </a>

        <button
          className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}>
        {navLinks.map((link) => (
          <button
            key={link.id}
            className={`navbar__mobile-link ${activeSection === link.id ? 'active' : ''}`}
            onClick={() => handleNav(link.id)}
          >
            {link.label}
          </button>
        ))}
        <a href={personalInfo.resumeUrl} download className="btn btn-primary navbar__mobile-cta">
          Download Resume
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
