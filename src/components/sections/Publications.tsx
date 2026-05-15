import { type FC } from 'react';
import { useInView } from '@/hooks/useInView';
import './Publications.css';

interface Publication {
  id: number;
  title: string;
  journal: string;
  date: string;
  abstract: string;
  link: string;
  color: string;
  icon: string;
}

const publications: Publication[] = [
  {
    id: 1,
    title:
      'E-Commerce Computational Development with Cloud and Artificial Intelligence',
    journal: 'International Journal of Research and Analytical Reviews (IJRAR)',
    date: 'April 1, 2020',
    abstract:
      'Mobile computing is a study of learning and development in which we use an electronic commerce innovation model to analyze the differences in technological knowledge, business model, and dynamic capability aspects used in Internet-enabled commerce versus mobile commerce versus ubiquitous commerce. Computational development is arguably one of the most important trends in the development of mobile applications with cloud data and machine learning.',
    link: 'https://www.ijrar.org/viewfull.php?&p_id=IJRAR19W1024',
    color: '#00d4ff',
    icon: '☁️',
  },
  {
    id: 2,
    title:
      'A Study on Interface Design and Performance of Mobile Devices and Their Applications',
    journal: 'International Journal of Research and Analytical Reviews (IJRAR)',
    date: 'March 1, 2020',
    abstract:
      'In mobile computing technology, User Interface is explained by how a system represents itself to its user, usually via graphics, text and sound. UI design has played a critical role in computing for decades. With the exponential growth of mobile computing and web applications and the multiplication of smart mobile devices, UI now plays a vital role in enhancing the overall user experience (UX).',
    link: 'https://www.ijrar.org/viewfull.php?&p_id=IJRAR2002098',
    color: '#8b5cf6',
    icon: '📱',
  },
];

const Publications: FC = () => {
  const [ref, inView] = useInView();

  return (
    <section className="section publications" id="publications">
      <div className="container">
        <div
          className={`publications__header ${inView ? 'animate-in' : ''}`}
          ref={ref as React.RefObject<HTMLDivElement>}
        >
          <p className="section-tag">// research_papers</p>
          <h2 className="section-title">
            Published <span className="gradient-text">Research</span>
          </h2>
          <p className="section-subtitle">
            Academic contributions to the fields of cloud computing, AI, and mobile UX design.
          </p>
        </div>

        <div className="publications__grid">
          {publications.map((pub) => (
            <PublicationCard key={pub.id} publication={pub} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface PublicationCardProps {
  publication: Publication;
}

const PublicationCard: FC<PublicationCardProps> = ({ publication }) => {
  const [ref, inView] = useInView();

  return (
    <article
      className={`pub-card ${inView ? 'animate-in' : ''}`}
      ref={ref as React.RefObject<HTMLElement>}
      style={{ '--pub-color': publication.color } as React.CSSProperties}
    >
      <div className="pub-card__glow" />
      <div className="pub-card__accent" />

      <div className="pub-card__header">
        <div className="pub-card__icon">{publication.icon}</div>
        <div className="pub-card__meta">
          <span className="pub-card__journal">{publication.journal}</span>
          <span className="pub-card__date">{publication.date}</span>
        </div>
      </div>

      <h3 className="pub-card__title">{publication.title}</h3>

      <p className="pub-card__abstract">{publication.abstract}</p>

      <div className="pub-card__footer">
        <div className="pub-card__tags">
          <span className="pub-card__tag">Research Paper</span>
          <span className="pub-card__tag">Peer Reviewed</span>
        </div>
        <a
          href={publication.link}
          target="_blank"
          rel="noreferrer"
          className="pub-card__link"
        >
          <span>Read Paper</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </a>
      </div>
    </article>
  );
};

export default Publications;
