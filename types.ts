export interface Education {
  degree: string;
  institution: string;
  year: string;
  score?: string;
}

export interface Internship {
  role: string;
  company: string;
  duration: string;
  description: string[];
}

export interface Certification {
  name: string;
  provider: string;
  details: string[];
  date?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Award {
  title: string;
  date: string;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    role: string;
    location: string;
    linkedin?: string;
  };
  education: Education[];
  internships: Internship[];
  certifications: Certification[];
  skills: SkillCategory[];
  awards: Award[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}