export type ProjectStatus = "live" | "in-progress" | "research";

export interface SiteConfig {
  name: string;
  role: string;
  tagline: string;
  typewriterLines: string[];
  statusLine: string;
  bio: string;
  email: string;
  socialLinks: {
    github: string;
    linkedin: string;
  };
}

export interface Project {
  id: string;
  title: string;
  status: ProjectStatus;
  description: string;
  highlight?: string;
  stack: string[];
  thumbnail?: string;
  videoUrl?: string;
  links: {
    repo?: string;
    demo?: string;
  };
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  dateRange: string;
  description: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  dateRange: string;
  score: string;
}

export interface AchievementItem {
  year: string;
  title: string;
  issuer: string;
  category: "achievement" | "certification";
  link?: string;
}

export interface SkillItem {
  name: string;
  globeLabel?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: SkillItem[];
}
