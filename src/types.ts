export interface ExperienceCard {
  role: string;
  organization: string;
  period: string;
  points: string[];
  color: string;
  tag?: string;
  website?: string;
}

export interface SkillItem {
  name: string;
  level: number;
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
  tools: string[];
}

export interface ProjectItem {
  icon: string;
  name: string;
  sub: string;
  desc: string;
  backDesc: string;
  tags: string[];
  githubUrl: string;
  linkLabel?: string;
  category?: "security" | "software" | "web";
}

export interface TimelineItem {
  year: string;
  title: string;
  desc: string;
}

export interface EducationInfo {
  institution: string;
  location: string;
  degree: string;
  period: string;
  cgpa: string;
  collaboration: string;
}

export interface CredentialItem {
  title: string;
  detail: string;
}
