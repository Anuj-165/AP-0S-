export type AssistantMode = 'recruiter' | 'developer' | 'founder' | 'research';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
  isStreaming?: boolean; 
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  status: string;
  details: string;
  features: string[];
  links: {
    live?: string;
    github?: string;
    
  };
}

export interface Skill {
  name: string;
  category: string;
  level: number;
}

export interface Experience {
  year: string;
  role: string;
  company: string;
  description: string;
  achievements: string[];
}