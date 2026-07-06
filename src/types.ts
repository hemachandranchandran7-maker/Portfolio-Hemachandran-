export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  bullets: string[];
  color: string;
}

export interface Skill {
  name: string;
  category: 'marketing' | 'design' | 'video' | 'logo';
  level: number; // percentage 0-100
  tags: string[];
}

export interface ProjectPlaceholder {
  id: string;
  category: string;
  aspect: string; // for layout aspect ratio
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  sub: string;
  description: string;
  aspect: string;
  tools?: string[];
  image?: string;
  gallery?: string[];
  galleryItems?: {
    image: string;
    title: string;
    description: string;
    tools: string[];
  }[];
  categories?: string[];
  link?: string;
}
