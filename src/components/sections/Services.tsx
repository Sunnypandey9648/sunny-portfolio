import { type FC } from 'react';
import { motion } from 'framer-motion';
import './Services.css';

interface Service {
  icon: string;
  title: string;
  description: string;
  tech: string[];
  color: string;
}

const services: Service[] = [
  {
    icon: '🏗️',
    title: 'Full-Stack Development',
    description: 'End-to-end web applications with modern frontend frameworks and robust .NET Core backend APIs.',
    tech: ['React', 'Angular', 'ASP.NET Core', 'SQL Server'],
    color: '#00d4ff',
  },
  {
    icon: '☁️',
    title: 'Cloud Architecture',
    description: 'Scalable cloud solutions with automated CI/CD pipelines and container orchestration.',
    tech: ['Azure', 'AWS', 'Docker', 'GitHub Actions'],
    color: '#8b5cf6',
  },
  {
    icon: '⚡',
    title: 'API Design & Microservices',
    description: 'High-performance RESTful APIs and microservices architectures for distributed systems.',
    tech: ['REST', 'Microservices', 'Entity Framework', 'SignalR'],
    color: '#10b981',
  },
  {
    icon: '🤖',
    title: 'AI Integration',
    description: 'Building intelligent applications leveraging OpenAI and ML-powered automation solutions.',
    tech: ['OpenAI', 'ML Integration', 'NLP', 'Smart Workflows'],
    color: '#f97316',
  },
  {
    icon: '📊',
    title: 'Enterprise Solutions',
    description: 'Multi-tenant SaaS platforms, RBAC systems, and complex workflow automation.',
    tech: ['SaaS', 'RBAC', 'Multi-tenant', 'Workflow Engine'],
    color: '#f59e0b',
  },
  {
    icon: '🔧',
    title: 'Technical Consulting',
    description: 'Code reviews, architecture audits, performance optimization, and tech stack advisory.',
    tech: ['Code Review', 'Architecture', 'Performance', 'Mentoring'],
    color: '#ec4899',
  },
];

const Services: FC = () => {
  return (
    <section className="section services" id="services">
      <div className="container">
        <motion.div
          className="services__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">// what_i_offer</p>
          <h2 className="section-title">
            Services & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-subtitle">
            Comprehensive solutions tailored to your business needs.
          </p>
        </motion.div>

        <div className="services__grid">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              style={{ '--service-color': service.color } as React.CSSProperties}
            >
              <div className="service-card__glow" />
              <div className="service-card__icon">{service.icon}</div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.description}</p>
              <div className="service-card__tech">
                {service.tech.map((t) => (
                  <span key={t} className="service-card__tag">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
