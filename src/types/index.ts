export interface PersonalInfo {
  name: string;
  title: string;
  headline: string;
  taglines: string[];
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  bio: string;
  yearsExp: number;
  projectsDelivered: number;
  clientsServed: number;
  linesOfCode: string;
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  color: string;
  icon: string;
  highlights: string[];
}

export interface LanguageSkill {
  name: string;
  level: number;
  color: string;
}

export interface FrontendSkill {
  name: string;
  level: number;
  icon: string;
}

export interface BackendSkill {
  name: string;
  level: number;
}

export interface CloudSkill {
  name: string;
  icon: string;
  level: number;
}

export interface DatabaseSkill {
  name: string;
  level: number;
}

export interface Skills {
  languages: LanguageSkill[];
  frontend: FrontendSkill[];
  backend: BackendSkill[];
  cloud: CloudSkill[];
  databases: DatabaseSkill[];
  tools: string[];
}

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  period: string;
  status: 'Live' | 'Completed';
  color: string;
  gradient: string;
  tech: string[];
  description: string;
  highlights: string[];
  category: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar: string;
  color: string;
  text: string;
}

export interface Education {
  degree: string;
  university: string;
  location: string;
  period: string;
  cgpa: string;
  color: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
  color: string;
}

export interface NavLink {
  id: string;
  label: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface InfoCard {
  icon: string;
  label: string;
  value: string;
  copyable: boolean;
}

export type ContactStatus = 'sending' | 'success' | 'error' | null;
