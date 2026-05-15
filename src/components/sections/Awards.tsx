import { type FC, type CSSProperties } from 'react';
import { useInView } from '@/hooks/useInView';
import './Awards.css';

interface Award {
  id: number;
  title: string;
  org: string;
  date: string;
  icon: string;
  color: string;
}

interface Language {
  name: string;
  level: string;
  flag: string;
  proficiency: number;
}

const awards: Award[] = [
  {
    id: 1,
    title: 'Participation in APOGEE Annual Technical Fest at BITS PILANI, Rajasthan — Hackathon & Blind Coding',
    org: 'BITS Pilani',
    date: 'Apr 2019',
    icon: '🏆',
    color: '#f59e0b',
  },
  {
    id: 2,
    title: '2nd Position in Long Jump — Sports & Cultural Fest',
    org: 'IILM College',
    date: 'Mar 2019',
    icon: '🥈',
    color: '#94a3b8',
  },
  {
    id: 3,
    title: 'National Conference on Emerging Trends in Electronics, IT & Communication',
    org: 'IILM College',
    date: 'Jan 2019',
    icon: '📡',
    color: '#00d4ff',
  },
  {
    id: 4,
    title: '3rd Rank — Check Your Knowledge at Dr. Abdul Kalam Zonal Level Fest',
    org: 'AKTU / G.L. Bajaj',
    date: 'Jan 2019',
    icon: '🥉',
    color: '#f97316',
  },
  {
    id: 5,
    title: '1st Position in Long Jump — Sports Fest',
    org: 'IILM College',
    date: 'Mar 2018',
    icon: '🥇',
    color: '#fbbf24',
  },
  {
    id: 6,
    title: '1st Position — Presentation on Blockchain at IGNITE Techfest',
    org: 'IILM College',
    date: 'Mar 2018',
    icon: '🏅',
    color: '#10b981',
  },
];

const languages: Language[] = [
  { name: 'Hindi', level: 'Professional working proficiency', flag: '🇮🇳', proficiency: 95 },
  { name: 'English', level: 'Professional working proficiency', flag: '🇬🇧', proficiency: 90 },
];

const Awards: FC = () => {
  const [headerRef, headerInView] = useInView();

  return (
    <section className="section awards-section" id="awards">
      <div className="container">
        <div
          className={`awards__header ${headerInView ? 'animate-in' : ''}`}
          ref={headerRef as React.RefObject<HTMLDivElement>}
        >
          <p className="section-tag">// honors_&_awards</p>
          <h2 className="section-title">
            Honors & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="section-subtitle">
            Recognitions from hackathons, tech fests, sports, and academic conferences.
          </p>
        </div>

        <div className="awards__timeline">
          {awards.map((award, i) => (
            <AwardItem key={award.id} award={award} index={i} />
          ))}
        </div>

        {/* Languages */}
        <div className="languages">
          <h3 className="languages__title">
            <span className="languages__title-icon">🌐</span>
            Languages
          </h3>
          <div className="languages__grid">
            {languages.map((lang) => (
              <LanguageCard key={lang.name} language={lang} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

interface AwardItemProps {
  award: Award;
  index: number;
}

const AwardItem: FC<AwardItemProps> = ({ award, index }) => {
  const [ref, inView] = useInView();

  return (
    <div
      className={`award-item ${inView ? 'animate-in' : ''}`}
      ref={ref as React.RefObject<HTMLDivElement>}
      style={{ '--award-color': award.color, '--delay': `${index * 0.12}s` } as CSSProperties}
    >
      <div className="award-item__line">
        <div className="award-item__dot" />
      </div>
      <div className="award-item__card">
        <div className="award-item__icon">{award.icon}</div>
        <div className="award-item__content">
          <h4 className="award-item__title">{award.title}</h4>
          <div className="award-item__meta">
            <span className="award-item__org">{award.org}</span>
            <span className="award-item__date">{award.date}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

interface LanguageCardProps {
  language: Language;
}

const LanguageCard: FC<LanguageCardProps> = ({ language }) => {
  const [ref, inView] = useInView();

  return (
    <div className={`lang-card ${inView ? 'animate-in' : ''}`} ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="lang-card__flag">{language.flag}</div>
      <div className="lang-card__info">
        <div className="lang-card__name">{language.name}</div>
        <div className="lang-card__level">{language.level}</div>
      </div>
      <div className="lang-card__bar-track">
        <div
          className="lang-card__bar-fill"
          style={{ width: inView ? `${language.proficiency}%` : '0%' }}
        />
      </div>
    </div>
  );
};

export default Awards;
