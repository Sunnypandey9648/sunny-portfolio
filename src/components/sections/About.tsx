import { type FC } from 'react';
import { personalInfo, education } from '@/data/portfolioData';
import { useInView } from '@/hooks/useInView';
import './About.css';

interface Highlight {
  icon: string;
  label: string;
  value: string;
}

const highlights: Highlight[] = [
  { icon: '🎓', label: 'Education', value: 'B.Tech CSE, CGPA 8.9/10' },
  { icon: '📍', label: 'Location', value: 'Noida, India' },
  { icon: '💼', label: 'Experience', value: '5+ Years' },
  { icon: '🚀', label: 'Current Role', value: 'Team Lead @ NeoSOFT | Senior ASP.Net Core Developer' },
];

const About: FC = () => {
  const [ref, inView] = useInView();

  return (
    <section className="section about" id="about" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <div className={`about__inner ${inView ? 'animate-in' : ''}`}>
          <div className="about__left">
            <div className="about__avatar-wrap">
              <div className="about__avatar-ring" />
              <div className="about__avatar-ring about__avatar-ring--2" />
              <div className="about__avatar">
                <img src="/sunny-pandey.png" alt="Sunny Pandey" />
              </div>
              <div className="about__avatar-badge">
                <span>5+</span>
                <small>Years</small>
              </div>
            </div>
            <div className="about__highlights">
              {highlights.map((h) => (
                <div className="about__highlight" key={h.label}>
                  <span className="about__highlight-icon">{h.icon}</span>
                  <div>
                    <div className="about__highlight-label">{h.label}</div>
                    <div className="about__highlight-value">{h.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about__right">
            <p className="section-tag">// about_me</p>
            <h2 className="section-title">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="about__bio">
              With 5+ years of experience in Full Stack Development, currently working as a <strong>Team Lead</strong>, I specialize in building dynamic front-end applications using <strong>JavaScript, Angular, and React</strong>, and developing robust back-end solutions with <strong>.NET Core</strong>.
            </p>
            <p className="about__bio">
              I design scalable database architectures and manage production deployments using <strong>IIS</strong>, along with cloud platforms such as <strong>AWS and Azure</strong>. I have hands-on experience implementing <strong>CI/CD pipelines</strong> to ensure smooth, automated deployments and high-quality releases.
            </p>
            <p className="about__bio">
              I also explore <strong>OpenAI based solutions</strong> to build intelligent applications. Known for strong problem-solving skills and an analytical mindset, I deliver high-quality, maintainable code while effectively leading cross-functional teams to build scalable, end-to-end solutions.
            </p>

            <div className="about__edu">
              <div className="about__edu-icon">🎓</div>
              <div>
                <div className="about__edu-degree">{education.degree}</div>
                <div className="about__edu-uni">{education.university}</div>
                <div className="about__edu-meta">
                  {education.period} &nbsp;|&nbsp; CGPA:{' '}
                  <strong style={{ color: 'var(--accent-gold)' }}>{education.cgpa}</strong>
                </div>
              </div>
            </div>

            <div className="about__actions">
              <a
                href={personalInfo.email ? `mailto:${personalInfo.email}` : '#'}
                className="btn btn-primary"
              >
                Get in Touch ✉
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
