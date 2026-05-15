import { type FC } from 'react';
import { personalInfo } from '@/data/portfolioData';
import { scrollToSection } from '@/utils/helpers';
import './Footer.css';

const NAV_SECTIONS = ['hero', 'about', 'skills', 'experience', 'projects', 'testimonials', 'certifications', 'publications', 'contact'] as const;

const Footer: FC = () => {
  return (
    <footer className="footer">
      <div className="footer__glow" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-bracket">&lt;</span>
              SP
              <span className="footer__logo-bracket">/&gt;</span>
            </div>
            <p className="footer__tagline">Building the future, one commit at a time.</p>
            <div className="footer__socials">
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="footer__social" aria-label="LinkedIn">
                in
              </a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="footer__social" aria-label="GitHub">
                gh
              </a>
              <a href={`mailto:${personalInfo.email}`} className="footer__social" aria-label="Email">
                ✉
              </a>
            </div>
          </div>

          <div className="footer__nav">
            <h4>Navigation</h4>
            {NAV_SECTIONS.map((id) => (
              <button key={id} onClick={() => scrollToSection(id)} className="footer__nav-link">
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
          </div>

          <div className="footer__contact">
            <h4>Contact</h4>
            <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
            <span>{personalInfo.location}</span>
          </div>
        </div>

        <div className="footer__tech">
          <h4>Built With</h4>
          <div className="footer__tech-tags">
            {['React', 'TypeScript', 'Vite', 'Framer Motion', 'CSS3'].map((t) => (
              <span key={t} className="footer__tech-tag">{t}</span>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Sunny Pandey. All rights reserved.</p>
          <p className="footer__built">
            Press <kbd>Ctrl+K</kbd> for command palette
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
