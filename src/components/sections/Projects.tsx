import { useState, type FC, type CSSProperties } from 'react';
import { projects } from '@/data/portfolioData';
import { useInView } from '@/hooks/useInView';
import type { Project } from '@/types';
import './Projects.css';

const FILTERS: string[] = [
  'All',
  'SaaS Platform',
  'Enterprise',
  'Healthcare',
  'HR Tech',
  'Legal Tech',
  'Field Service',
];

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: FC<ProjectCardProps> = ({ project, index }) => {
  const [ref, inView] = useInView();
  const [expanded, setExpanded] = useState<boolean>(false);

  return (
    <div
      className={`project-card ${inView ? 'animate-in' : ''}`}
      ref={ref as React.RefObject<HTMLDivElement>}
      style={{ '--delay': `${index * 0.1}s`, '--color': project.color } as CSSProperties}
    >
      <div className="project-card__gradient" style={{ background: project.gradient }} />
      <div className="project-card__top">
        <div className="project-card__meta">
          <span className="project-card__category">{project.category}</span>
          <span className={`project-card__status ${project.status === 'Live' ? 'live' : ''}`}>
            {project.status === 'Live' && <span className="live-dot" />}
            {project.status}
          </span>
        </div>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__period">{project.period}</p>
      </div>

      <p className="project-card__desc">{project.description}</p>

      <div className={`project-card__highlights ${expanded ? 'expanded' : ''}`}>
        {project.highlights.map((h, i) => (
          <div key={i} className="project-card__highlight">
            <span style={{ color: project.color }}>✦</span>
            <span>{h}</span>
          </div>
        ))}
      </div>

      {project.highlights.length > 2 && (
        <button className="project-card__expand" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show less ↑' : 'Show more ↓'}
        </button>
      )}

      <div className="project-card__tech">
        {project.tech.map((t) => (
          <span key={t} className="project-card__tag">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};

const Projects: FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [ref, inView] = useInView();

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className={`projects__header ${inView ? 'animate-in' : ''}`} ref={ref as React.RefObject<HTMLDivElement>}>
          <p className="section-tag">// featured_work</p>
          <h2 className="section-title">
            Key <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Enterprise-grade applications built for real business impact.
          </p>
        </div>

        <div className="projects__filters">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`projects__filter ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
