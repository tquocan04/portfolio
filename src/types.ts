export type Tab = 'overview' | 'core-stacks' | 'projects' | 'contact';

export interface Project {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  linkText: string;
  image: string;
  imageAlt: string;
  dataAlt: string;
}

export interface Engagement {
  id: string;
  title: string;
  category: string;
  year: string;
}

export interface Member {
  name: string;
  role: string;
  avatar: string;
}
