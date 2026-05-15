import { type FC, type CSSProperties } from 'react';
import { useInView } from '@/hooks/useInView';
import './Certifications.css';

interface Certification {
  id: number;
  title: string;
  issuer: string;
  issued: string;
  credentialId: string;
  link: string;
  color: string;
  logoImg: string;
  skills?: string[];
}

const certifications: Certification[] = [
  {
    id: 1,
    title: 'ASP.NET Specialization For Experienced Developers',
    issuer: 'Board Infinity',
    issued: 'Feb 2024',
    credentialId: 'Z3YS2C9E254Y',
    link: 'https://www.coursera.org/account/accomplishments/specialization/Z3YS2C9E254Y',
    color: '#8b5cf6',
    logoImg: '/logos/coursera.png',
    skills: ['ASP.NET Core'],
  },
  {
    id: 2,
    title: 'Data Structures and Algorithms Specialization',
    issuer: 'UC San Diego',
    issued: 'Jul 2023',
    credentialId: 'K8XYAGWHCLM4',
    link: 'https://www.coursera.org/account/accomplishments/professional-cert/K8XYAGWHCLM4',
    color: '#00629b',
    logoImg: '/logos/coursera.png',
  },
  {
    id: 3,
    title: 'Front-End Developer Professional Certificate',
    issuer: 'Meta',
    issued: 'Jun 2023',
    credentialId: 'SHQ7UJ5GDH26',
    link: 'https://www.coursera.org/account/accomplishments/professional-cert/SHQ7UJ5GDH26',
    color: '#0081fb',
    logoImg: '/logos/coursera.png',
  },
  {
    id: 4,
    title: 'Server-side Development with NodeJS, Express and MongoDB',
    issuer: 'The Hong Kong University of Science and Technology',
    issued: 'Jun 2023',
    credentialId: 'PETXL7Z7FDAQ',
    link: 'https://www.coursera.org/account/accomplishments/verify/PETXL7Z7FDAQ',
    color: '#003d6b',
    logoImg: '/logos/coursera.png',
  },
  {
    id: 5,
    title: 'UX & Web Design Master Course: Strategy Design Development',
    issuer: 'Udemy',
    issued: 'Jan 2022',
    credentialId: 'UC-ddd51555-dfd8-47e6-8e5a-56ed81505ba1',
    link: 'https://www.udemy.com/certificate/UC-ddd51555-dfd8-47e6-8e5a-56ed81505ba1/',
    color: '#a435f0',
    logoImg: '/logos/udemy.png',
  },
  {
    id: 6,
    title: 'Web Design for Beginners: Real World Coding in HTML & CSS',
    issuer: 'Udemy',
    issued: 'Oct 2021',
    credentialId: 'UC-99dcf725-1194-4597-99d7-eb9e80588f03',
    link: 'https://www.udemy.com/certificate/UC-99dcf725-1194-4597-99d7-eb9e80588f03/',
    color: '#a435f0',
    logoImg: '/logos/udemy.png',
  },
  {
    id: 7,
    title: 'Foundations of User Experience (UX) Design',
    issuer: 'Google',
    issued: 'Sep 2021',
    credentialId: 'RABWB2GFL4AH',
    link: 'https://www.coursera.org/account/accomplishments/verify/RABWB2GFL4AH',
    color: '#4285f4',
    logoImg: '/logos/google.png',
  },
  {
    id: 8,
    title: 'Angular — The Complete Guide (2021 Edition)',
    issuer: 'Udemy',
    issued: 'Aug 2021',
    credentialId: 'UC-ec3e50ad-6469-4271-bdc0-a6388a37f562',
    link: 'https://www.udemy.com/certificate/UC-ec3e50ad-6469-4271-bdc0-a6388a37f562/',
    color: '#a435f0',
    logoImg: '/logos/udemy.png',
  },
  {
    id: 9,
    title: 'Technical Support Fundamentals',
    issuer: 'Google',
    issued: 'Nov 2020',
    credentialId: 'PAMWZZF3MMA5',
    link: 'https://www.coursera.org/account/accomplishments/verify/PAMWZZF3MMA5',
    color: '#34a853',
    logoImg: '/logos/google.png',
  },
  {
    id: 10,
    title: 'Responsive Website Basics: Code with HTML, CSS, and JavaScript',
    issuer: 'University of London',
    issued: 'Nov 2020',
    credentialId: 'ZBAXB9HUQ2F7',
    link: 'https://www.coursera.org/account/accomplishments/verify/ZBAXB9HUQ2F7',
    color: '#6c2c91',
    logoImg: '/logos/coursera.png',
  },
  {
    id: 11,
    title: 'Programming Foundations with JavaScript, HTML and CSS',
    issuer: 'Duke University',
    issued: 'Aug 2020',
    credentialId: 'YNSMTB6SZPL9',
    link: 'https://www.coursera.org/account/accomplishments/certificate/YNSMTB6SZPL9',
    color: '#012169',
    logoImg: '/logos/coursera.png',
  },
  {
    id: 12,
    title: 'The Fundamentals of Digital Marketing',
    issuer: 'Google Digital Garage',
    issued: 'Aug 2020',
    credentialId: 'SW7 QGT 6BT',
    link: 'https://grow.google/intl/en_in/',
    color: '#fbbc04',
    logoImg: '/logos/google.png',
  },
  {
    id: 13,
    title: 'Cloud Computing Basics',
    issuer: 'LearnQuest',
    issued: 'Aug 2020',
    credentialId: 'TNGPXX777R6H',
    link: 'https://www.coursera.org/account/accomplishments/verify/TNGPXX777R6H',
    color: '#00d4ff',
    logoImg: '/logos/coursera.png',
  },
  {
    id: 14,
    title: 'Getting Started with AWS Machine Learning',
    issuer: 'DeepLearning.AI',
    issued: 'Aug 2020',
    credentialId: 'EWSU59TXXXY8',
    link: 'https://www.coursera.org/account/accomplishments/verify/EWSU59TXXXY8',
    color: '#f97316',
    logoImg: '/logos/deeplearning.png',
  },
  {
    id: 15,
    title: 'AI for Everyone',
    issuer: 'DeepLearning.AI',
    issued: 'Jul 2020',
    credentialId: 'GB7TTC5F78KJ',
    link: 'https://www.coursera.org/account/accomplishments/certificate/GB7TTC5F78KJ',
    color: '#ef4444',
    logoImg: '/logos/deeplearning.png',
  },
  {
    id: 16,
    title: 'C for Everyone: Programming Fundamentals',
    issuer: 'University of California, Santa Cruz',
    issued: 'Jul 2020',
    credentialId: 'XAW68E6DgFET',
    link: 'https://www.coursera.org/account/accomplishments/certificate/XAW68E6D9FET',
    color: '#003c6c',
    logoImg: '/logos/coursera.png',
  },
];

const Certifications: FC = () => {
  const [headerRef, headerInView] = useInView();

  return (
    <section className="section certs-section" id="certifications">
      <div className="container">
        <div
          className={`certs__header ${headerInView ? 'animate-in' : ''}`}
          ref={headerRef as React.RefObject<HTMLDivElement>}
        >
          <p className="section-tag">// licenses_&_certifications</p>
          <h2 className="section-title">
            Licenses & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subtitle">
            Continuous learning through industry-recognized courses and specializations.
          </p>
          <div className="certs__count">
            <span className="certs__count-num">{certifications.length}</span>
            <span className="certs__count-label">Certifications Earned</span>
          </div>
        </div>

        <div className="certs__grid">
          {certifications.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface CertCardProps {
  cert: Certification;
  index: number;
}

const CertCard: FC<CertCardProps> = ({ cert, index }) => {
  const [ref, inView] = useInView();

  return (
    <div
      className={`cert-card ${inView ? 'animate-in' : ''}`}
      ref={ref as React.RefObject<HTMLDivElement>}
      style={{ '--cert-color': cert.color, '--delay': `${index * 0.06}s` } as CSSProperties}
    >
      <div className="cert-card__glow" />
      <div className="cert-card__top">
        <div className="cert-card__logo">
          <img src={cert.logoImg} alt={cert.issuer} />
        </div>
        <div className="cert-card__issued">{cert.issued}</div>
      </div>

      <h4 className="cert-card__title">{cert.title}</h4>
      <div className="cert-card__issuer">{cert.issuer}</div>

      <div className="cert-card__cred">
        <span className="cert-card__cred-label">ID:</span>
        <span className="cert-card__cred-value">{cert.credentialId}</span>
      </div>

      {cert.skills && cert.skills.length > 0 && (
        <div className="cert-card__skills">
          {cert.skills.map((s) => (
            <span key={s} className="cert-card__skill">{s}</span>
          ))}
        </div>
      )}

      <a
        href={cert.link}
        target="_blank"
        rel="noopener noreferrer"
        className="cert-card__link"
      >
        <span>Show Credential</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      </a>
    </div>
  );
};

export default Certifications;
