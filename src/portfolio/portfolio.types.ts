export type Tone = 'cyan' | 'violet' | 'purple';

export interface Stat {
  value: string;
  label: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  tone: Tone;
  achievements: string[];
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  count: number;
  tone: Tone;
  skills: string[];
}

export interface TechnicalSkill {
  name: string;
  badge: string;
  iconSrc?: string;
}

export interface TechnicalSkillGroup {
  title: string;
  icon: string;
  skills: TechnicalSkill[];
}

export interface Education {
  institution: string;
  period: string;
  program: string;
  description?: string;
  logoSrc?: string;
  logoAlt?: string;
  tone: Tone;
}

export interface Certification {
  title: string;
  issuer: string;
  period: string;
  tone: Tone;
  linkHref?: string;
}

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectVideo {
  src: string;
  title: string;
  caption?: string;
}

export interface RevoProject {
  title: string;
  subtitle: string;
  group: 'RevoU' | 'Shell' | 'Personal';
  category: string;
  period: string;
  tone: Tone;
  highlights: string[];
  metrics: Stat[];
  stack: string[];
  linkLabel?: string;
  linkHref?: string;
  imageHref?: string;
  galleryImages?: ProjectGalleryImage[];
  video?: ProjectVideo;
}

export interface ContactLink {
  label: string;
  href: string;
}

export interface Portfolio {
  profile: {
    name: string;
    initials: string;
    role: string;
    location: string;
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    summary: string;
  };
  stats: Stat[];
  experience: Experience[];
  skillGroups: SkillGroup[];
  technicalSkillGroups: TechnicalSkillGroup[];
  education: Education[];
  revoProjects: RevoProject[];
  certifications: Certification[];
  interests: string[];
  contact: ContactLink[];
}
