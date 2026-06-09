import { type FC, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import './Skills.css';

interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  glow: string;
  skills: string[];
}

const categories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    icon: '⌨️',
    color: '#f7df1e',
    glow: 'rgba(247,223,30,0.15)',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'C#', 'SQL', 'Node.js'],
  },
  {
    title: 'Microsoft Technologies',
    icon: '🪟',
    color: '#00a4ef',
    glow: 'rgba(0,164,239,0.15)',
    skills: ['ASP.NET', 'ASP.NET Core', 'ASP.NET MVC', 'Web API', 'RESTful API Development', 'LINQ', 'Entity Framework Core'],
  },
  {
    title: 'Frontend Frameworks & Libraries',
    icon: '🎨',
    color: '#dd0031',
    glow: 'rgba(221,0,49,0.15)',
    skills: ['Angular', 'React.js', 'Bootstrap', 'Tailwind CSS', 'RxJS'],
  },
  {
    title: 'Databases',
    icon: '🗄️',
    color: '#e48e00',
    glow: 'rgba(228,142,0,0.15)',
    skills: ['Microsoft SQL Server', 'MongoDB'],
  },
  {
    title: 'Version Control',
    icon: '🔀',
    color: '#f05032',
    glow: 'rgba(240,80,50,0.15)',
    skills: ['Git', 'SVN', 'GitHub'],
  },
  {
    title: 'Cloud & DevOps',
    icon: '☁️',
    color: '#00d4ff',
    glow: 'rgba(0,212,255,0.15)',
    skills: ['Microsoft Azure', 'AWS (S3, EC2)', 'Docker', 'GitHub Actions', 'Azure DevOps', 'CI/CD Pipeline Implementation', 'Build & Release Management'],
  },
  {
    title: 'Deployment & Server Management',
    icon: '🚀',
    color: '#10b981',
    glow: 'rgba(16,185,129,0.15)',
    skills: ['IIS Server Configuration', 'Application Hosting', 'Web Deployments', 'Production Deployment Support', 'CI/CD-Based Automated Deployments', 'Environment Configuration', 'Deployment Troubleshooting'],
  },
  {
    title: 'Tools & Utilities',
    icon: '🛠️',
    color: '#8b5cf6',
    glow: 'rgba(139,92,246,0.15)',
    skills: ['Postman', 'JIRA', 'SonarQube', 'Sentry', 'Power BI', 'CKEditor', 'OCR Tools', 'Form.io'],
  },
  {
    title: 'Build & Package Management',
    icon: '📦',
    color: '#f97316',
    glow: 'rgba(249,115,22,0.15)',
    skills: ['npm', 'Webpack', 'Babel', 'NuGet'],
  },
  {
    title: 'GenAI & LLM Engineering',
    icon: '🧠',
    color: '#8b5cf6',
    glow: 'rgba(139,92,246,0.15)',
    skills: ['LLMs (GPT-4, Gemini, Llama)', 'RAG (Retrieval-Augmented Generation)', 'AI Agents & Tool Calling', 'Prompt Engineering', 'Vector Databases (Pinecone, ChromaDB)', 'MCP (Model Context Protocol)', 'Fine-Tuning (LoRA, QLoRA)', 'LLMOps & Observability'],
  },
  {
    title: 'AI Productivity Tools',
    icon: '🤖',
    color: '#ec4899',
    glow: 'rgba(236,72,153,0.15)',
    skills: ['ChatGPT', 'Claude AI', 'GitHub Copilot', 'LangChain', 'Hugging Face', 'Vercel AI SDK'],
  },
  {
    title: 'Professional Competencies',
    icon: '💡',
    color: '#fbbf24',
    glow: 'rgba(251,191,36,0.15)',
    skills: ['Effective Communication', 'Team Collaboration', 'Analytical Thinking', 'Problem Solving', 'Time Management'],
  },
];

const coreSkills = [
  { name: 'Angular', color: '#dd0031' },
  { name: 'React', color: '#61dafb' },
  { name: '.NET Core', color: '#512bd4' },
  { name: 'TypeScript', color: '#3178c6' },
  { name: 'Azure', color: '#0078d4' },
  { name: 'SQL Server', color: '#e48e00' },
  { name: 'Docker', color: '#2496ed' },
  { name: 'Node.js', color: '#3c873a' },
];

const SkillOrbit: FC = () => (
  <div className="skill-orbit">
    <div className="skill-orbit__center">
      <span>Full</span>
      <span>Stack</span>
    </div>
    <div className="skill-orbit__ring skill-orbit__ring--1">
      {coreSkills.slice(0, 4).map((skill, i) => (
        <motion.div
          key={skill.name}
          className="skill-orbit__item"
          style={{
            '--orbit-angle': `${i * 90}deg`,
            '--orbit-color': skill.color,
          } as CSSProperties}
          whileHover={{ scale: 1.2 }}
        >
          {skill.name}
        </motion.div>
      ))}
    </div>
    <div className="skill-orbit__ring skill-orbit__ring--2">
      {coreSkills.slice(4).map((skill, i) => (
        <motion.div
          key={skill.name}
          className="skill-orbit__item"
          style={{
            '--orbit-angle': `${i * 90 + 45}deg`,
            '--orbit-color': skill.color,
          } as CSSProperties}
          whileHover={{ scale: 1.2 }}
        >
          {skill.name}
        </motion.div>
      ))}
    </div>
  </div>
);

const Skills: FC = () => {
  const [headerRef, headerInView] = useInView();

  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div
          className={`skills__header ${headerInView ? 'animate-in' : ''}`}
          ref={headerRef as React.RefObject<HTMLDivElement>}
        >
          <p className="section-tag">// tech_stack</p>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive toolkit built over 5+ years of professional development.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SkillOrbit />
        </motion.div>

        <div className="skills__mosaic">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.title} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface CategoryCardProps {
  category: SkillCategory;
  index: number;
}

const CategoryCard: FC<CategoryCardProps> = ({ category, index }) => {
  const [ref, inView] = useInView();

  return (
    <div
      className={`scat ${inView ? 'animate-in' : ''}`}
      ref={ref as React.RefObject<HTMLDivElement>}
      style={
        {
          '--cat-color': category.color,
          '--cat-glow': category.glow,
          '--delay': `${index * 0.07}s`,
        } as CSSProperties
      }
    >
      <div className="scat__accent" />
      <div className="scat__head">
        <span className="scat__icon">{category.icon}</span>
        <h3 className="scat__title">{category.title}</h3>
      </div>
      <div className="scat__tags">
        {category.skills.map((skill) => (
          <span key={skill} className="scat__tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Skills;
