export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  year: string;
  role: string;
  link?: string;
  image?: string;
  details: string[];
}

export interface TimelineEvent {
  id: string;
  year: string;
  dateStr: string;
  title: string;
  institution: string;
  description: string;
  grade?: string;
  details?: string[];
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: "Frontend" | "Backend" | "Design & Interactive" | "Data & Cloud" | "Core" | "Tools";
}

export interface ProfileLink {
  platform: string;
  username: string;
  url: string;
  description: string;
}
