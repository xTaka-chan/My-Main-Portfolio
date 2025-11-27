export interface Project {
  id: number;
  title: string;
  description: string;
  fullDescription?: string;
  tags: string[];
  imageUrl: string;
  link?: string;
  githubLink?: string;
  features?: string[];
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Tools' | 'Design';
  level: number; // 1-100
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
}