import type {
  PersonalInfo,
  Experience,
  Skills,
  Project,
  Testimonial,
  Education,
  Stat,
} from '@/types';

export const personalInfo: PersonalInfo = {
  name: 'Sunny Pandey',
  title: 'Team Lead @ NeoSOFT | Senior ASP.Net Core Developer',
  headline: 'Full Stack Architect | .NET Core, Microservices, Cloud-Native (AWS/Azure) | Angular, React | CI/CD | AI-Enabled Applications | Scalable & Distributed Systems',
  taglines: [
    'Team Lead @ NeoSOFT | Senior ASP.Net Core Developer',
    'Full Stack Architect',
    '.NET Core & Microservices',
    'Cloud-Native (AWS/Azure)',
    'AI-Enabled Applications',
  ],
  email: 'sunnypandey2017@gmail.com',
  phone: '+91-9648842336',
  location: 'Noida, India',
  linkedin: 'https://linkedin.com/in/sunny-pandey-36b632148',
  github: 'https://github.com/sunnypandey',
  resumeUrl: '/Sunny_Pandey_Resume_2026.pdf',
  bio: 'With 5+ years of experience in Full Stack Development, currently working as a Team Lead, I specialize in building dynamic front-end applications using JavaScript, Angular, and React, and developing robust back-end solutions with .NET Core. I design scalable database architectures and manage production deployments using IIS, along with cloud platforms such as AWS and Azure.',
  yearsExp: 5,
  projectsDelivered: 20,
  clientsServed: 12,
  linesOfCode: '500K+',
};

export const experiences: Experience[] = [
  {
    id: 1,
    company: 'NeoSOFT',
    role: 'Senior Software Engineer',
    period: 'Apr 2024 – Present',
    location: 'Noida, India',
    type: 'Full Time',
    color: '#00d4ff',
    icon: '🚀',
    highlights: [
      'Architect and deliver full-stack applications using Angular, React.js, ASP.NET Core Web API, and Microsoft SQL Server',
      'Lead development of multi-tenant SaaS platforms with role-based access control (RBAC)',
      'Optimize front-end performance via lazy loading, code splitting, and RxJS operators',
      'Configure Azure DevOps CI/CD pipelines with zero-downtime release strategies',
      'Collaborate in Agile/Scrum sprints with cross-functional teams (QA, BA, DevOps)',
    ],
  },
  {
    id: 2,
    company: 'Manupatra Information Solutions',
    role: 'Senior Software Developer',
    period: 'Feb 2023 – Apr 2024',
    location: 'Noida, India',
    type: 'Full Time',
    color: '#8b5cf6',
    icon: '⚙️',
    highlights: [
      'Developed enterprise-grade web apps using Angular 15 and ASP.NET Core MVC',
      'Led successful Angular 11 → Angular 15 migration with standalone components',
      'Integrated AI-driven contract analysis reducing review cycle time significantly',
      'Designed RESTful APIs with EF Core and SQL Server stored procedures',
      'Implemented configurable approval workflow automation',
    ],
  },
  {
    id: 3,
    company: 'Bursys Infotech India Pvt. Ltd.',
    role: 'Software Engineer',
    period: 'Apr 2021 – Feb 2023',
    location: 'Panchkula, Haryana',
    type: 'Full Time',
    color: '#10b981',
    icon: '💻',
    highlights: [
      'Built Angular web applications for SaaS-based Field Service Management platform',
      'Designed scalable system architecture for Oil & Gas, E-Commerce, and Logistics',
      'Delivered real-time analytics dashboards using AG-Grid and MongoDB',
      'Improved user satisfaction by 30% through complex bug resolution',
    ],
  },
];

export const skills: Skills = {
  languages: [
    { name: 'TypeScript', level: 95, color: '#3178c6' },
    { name: 'C#', level: 92, color: '#9b4f96' },
    { name: 'JavaScript (ES6+)', level: 95, color: '#f7df1e' },
    { name: 'SQL', level: 88, color: '#e48e00' },
    { name: 'HTML5 / CSS3', level: 96, color: '#e34f26' },
    { name: 'Node.js', level: 75, color: '#3c873a' },
  ],
  frontend: [
    { name: 'Angular', level: 95, icon: 'A' },
    { name: 'React.js', level: 92, icon: 'R' },
    { name: 'RxJS', level: 88, icon: 'Rx' },
    { name: 'Tailwind CSS', level: 90, icon: 'TW' },
    { name: 'Bootstrap', level: 92, icon: 'BS' },
    { name: 'AG-Grid', level: 85, icon: 'AG' },
  ],
  backend: [
    { name: 'ASP.NET Core', level: 95 },
    { name: 'Web API / REST', level: 96 },
    { name: 'Entity Framework Core', level: 90 },
    { name: 'Microservices', level: 85 },
    { name: 'LINQ', level: 92 },
    { name: 'SignalR', level: 78 },
  ],
  cloud: [
    { name: 'Microsoft Azure', icon: '☁️', level: 88 },
    { name: 'Azure DevOps', icon: '🔧', level: 90 },
    { name: 'CI/CD Pipelines', icon: '⚡', level: 90 },
    { name: 'AWS (S3, EC2)', icon: '🌐', level: 72 },
    { name: 'Docker', icon: '🐳', level: 78 },
    { name: 'IIS Server', icon: '🖥️', level: 88 },
  ],
  databases: [
    { name: 'Microsoft SQL Server', level: 92 },
    { name: 'MongoDB', level: 82 },
  ],
  tools: [
    'Postman', 'JIRA', 'SonarQube', 'Sentry', 'Power BI',
    'GitHub Actions', 'Git/SVN', 'npm/Webpack', 'NuGet',
    'ChatGPT', 'GitHub Copilot', 'Claude AI', 'CKEditor', 'Form.io',
  ],
};

export const projects: Project[] = [
  {
    id: 1,
    title: 'Mainspring',
    subtitle: 'Multi-Tenant SaaS Platform',
    period: '2024 – Present',
    status: 'Live',
    color: '#00d4ff',
    gradient: 'linear-gradient(135deg, #00d4ff22, #3b82f622)',
    tech: ['ASP.NET Core', 'React', 'SQL Server', 'RBAC', 'AWS', 'Git'],
    description:
      'Centralized multi-tenant platform enabling Super Admin, Company Admin, and Employee roles to manage companies, users, and integrated services from a single dashboard.',
    highlights: [
      'Role-based access control with granular per-role permissions',
      'Seamless company onboarding with service selection',
      'Single gateway connecting users to Time & Attendance and ExecuPay portals',
      'Scalable architecture supporting multiple organizations',
    ],
    category: 'SaaS Platform',
  },
  {
    id: 2,
    title: 'PMS',
    subtitle: 'Performance Management System',
    period: 'Dec 2024 – Present',
    status: 'Live',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf622, #6366f122)',
    tech: ['Angular', 'TypeScript', 'ASP.NET Core', 'SQL', 'Azure AD'],
    description:
      "Automated project tracking and financial management for IREDA's renewable energy projects, reducing manual operational effort and improving data accuracy.",
    highlights: [
      'Real-time reporting for renewable energy project tracking',
      'Azure AD integration for enterprise authentication',
      'Scalable data management for growing project volumes',
      'Intuitive interface for complex PM workflows',
    ],
    category: 'Enterprise',
  },
  {
    id: 3,
    title: 'RCM System',
    subtitle: 'Revenue Cycle Management',
    period: 'Jun 2024 – Nov 2024',
    status: 'Completed',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b98122, #059f6b22)',
    tech: ['React', 'TypeScript', 'ASP.NET Core', 'Microservices', 'SQL'],
    description:
      'End-to-end patient eligibility verification and claims processing integrated with third-party insurance providers for the healthcare industry.',
    highlights: [
      'Automated insurance eligibility verification workflows',
      'Denial management with AI root-cause categorization',
      'Real-time revenue tracking reconciliation dashboard',
      'Microservices architecture decoupling billing & reporting',
    ],
    category: 'Healthcare',
  },
  {
    id: 4,
    title: 'HRMS',
    subtitle: 'Human Resource Management System',
    period: 'Apr 2024 – Dec 2024',
    status: 'Completed',
    color: '#f97316',
    gradient: 'linear-gradient(135deg, #f9731622, #ef444422)',
    tech: ['Angular', 'TypeScript', 'ASP.NET Core', 'MongoDB', 'Azure'],
    description:
      'Comprehensive HR platform automating payroll, leave management, performance evaluations, and end-to-end recruitment tracking.',
    highlights: [
      'Automated payroll, leave, and performance evaluation modules',
      'Centralized employee database with real-time access',
      'End-to-end recruitment tracking reducing time-to-hire',
      'MongoDB integration for flexible employee data management',
    ],
    category: 'HR Tech',
  },
  {
    id: 5,
    title: 'Manucontract',
    subtitle: 'Contract Management System',
    period: 'Feb 2023 – Mar 2024',
    status: 'Completed',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b22, #eab30822)',
    tech: ['Angular', 'ASP.NET Core MVC', 'SQL', 'AI Integration'],
    description:
      'Robust contract lifecycle management system with centralized access, AI-driven clause library, and automated approval workflows.',
    highlights: [
      'AI-driven clause library for optimized contract authoring',
      'Configurable approval workflow automation',
      'Automated AI risk identification and negotiation support',
      'End-to-end contract lifecycle from drafting to execution',
    ],
    category: 'Legal Tech',
  },
  {
    id: 6,
    title: 'FieldEquip',
    subtitle: 'Field Service Management SaaS',
    period: 'Apr 2021 – Feb 2023',
    status: 'Completed',
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #3b82f622, #6366f122)',
    tech: ['Angular', 'TypeScript', 'AG-Grid', 'MongoDB'],
    description:
      'Turn-key SaaS Field Service Management platform serving Oil & Gas, Postal, Logistics, and Warehouse industries with real-time analytics.',
    highlights: [
      'Real-time dashboards for field operations & workforce productivity',
      'Scalable architecture for growing data loads',
      'Served Oil & Gas, Postal, Logistics industries',
      'AG-Grid powered analytics with MongoDB backend',
    ],
    category: 'Field Service',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Rohit Sharma',
    role: 'Engineering Manager',
    company: 'NeoSOFT',
    avatar: 'RS',
    color: '#00d4ff',
    text: "Sunny consistently delivers exceptional results. His deep expertise in ASP.NET Core and Angular, combined with his proactive approach to performance optimization, has been instrumental in shipping our SaaS platform on time and within budget.",
  },
  {
    id: 2,
    name: 'Priya Mehta',
    role: 'Product Lead',
    company: 'Manupatra',
    avatar: 'PM',
    color: '#8b5cf6',
    text: 'The Angular 15 migration Sunny led was flawlessly executed with zero downtime. His ability to integrate AI features into our contract management system accelerated our review cycles significantly.',
  },
  {
    id: 3,
    name: 'Arjun Kapoor',
    role: 'CTO',
    company: 'Bursys Infotech',
    avatar: 'AK',
    color: '#10b981',
    text: 'Sunny brought a level of architectural thinking that elevated our entire platform. His work on the real-time analytics dashboards directly improved customer satisfaction scores by 30%.',
  },
  {
    id: 4,
    name: 'Neha Gupta',
    role: 'Tech Lead',
    company: 'Startup Client',
    avatar: 'NG',
    color: '#f97316',
    text: "Working with Sunny on our HRMS was a great experience. He understood complex business requirements quickly and translated them into clean, maintainable code with excellent CI/CD practices.",
  },
];

export const education: Education = {
  degree: 'Bachelor of Technology – Computer Science & Engineering',
  university: 'Dr. A.P.J. Abdul Kalam Technical University',
  location: 'Lucknow, India',
  period: 'Jul 2016 – Aug 2020',
  cgpa: '8.9 / 10',
  color: '#f59e0b',
};

export const stats: Stat[] = [
  { label: 'Years Experience', value: 5, suffix: '+', color: '#00d4ff' },
  { label: 'Projects Delivered', value: 20, suffix: '+', color: '#8b5cf6' },
  { label: 'Technologies Mastered', value: 25, suffix: '+', color: '#10b981' },
  { label: 'User Satisfaction Boost', value: 30, suffix: '%', color: '#f97316' },
];

export const techMarquee: string[] = [
  'Angular', 'React', 'ASP.NET Core', 'TypeScript', 'C#',
  'Azure', 'Docker', 'SQL Server', 'MongoDB', 'CI/CD',
  'REST API', 'Microservices', 'RxJS', 'EF Core', 'RBAC',
  'SaaS', 'Power BI', 'GitHub Actions', 'JIRA', 'Postman',
];
