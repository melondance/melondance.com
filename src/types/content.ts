export type EditorialSection = {
  heading: string;
  body: string[];
  list?: string[];
  quote?: string;
};

export type EditorialContent = {
  slug: string;
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  sections: EditorialSection[];
};

export type Stage = {
  slug: string;
  number: number;
  name: string;
  essence: string;
  description: string;
  doctrine: string[];
  exercises: string[];
  literature: string[];
  graduation: string;
};

export type Publication = {
  slug: string;
  title: string;
  year: number;
  category: string;
  coverTone: string;
  description: string;
  history: string;
  sample: string[];
};

export type Location = {
  slug: string;
  name: string;
  city: string;
  region: string;
  country: string;
  coordinates: { x: number; y: number };
  opened: number;
  capacity: number;
  description: string;
  architecture: string;
  schedule: string[];
};

export type Initiative = {
  slug: string;
  name: string;
  tagline: string;
  focus: string;
  description: string[];
  impact: string[];
};

export type Video = {
  slug: string;
  title: string;
  category: string;
  duration: string;
  year: number;
  synopsis: string;
  image: string;
  featured?: boolean;
};

export type NewsArticle = {
  slug: string;
  title: string;
  date: string;
  location: string;
  category: string;
  excerpt: string;
  image: string;
  body: string[];
};

export type Testimonial = {
  name: string;
  role: string;
  location: string;
  quote: string;
  stage: string;
};

export type Course = {
  slug: string;
  title: string;
  length: string;
  description: string;
  lessons: string[];
};

export type QuizQuestion = {
  question: string;
  answers: { text: string; ripeness: number }[];
};
