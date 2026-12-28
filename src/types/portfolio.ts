export type ProjectCategory = 'Web Application' | 'Mobile Application' | 'Business Software' | 'Tool';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  typeLabel: string;
  featured: boolean;
  featuredRank?: number;
  description: string;
  problemGoal: string;
  approach: string;
  techStack: string[];
  highlights: string[];
  metaInfo: {
    role: string;
    timeline: string;
    affiliation?: string;
  };
  placeholderNote: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  order: number;
  bullets: string[];
  technologies: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
  iconName: string;
}
