export type PageType = 
  | 'home' 
  | 'features' 
  | 'solutions' 
  | 'pricing' 
  | 'about' 
  | 'blog' 
  | 'careers' 
  | 'contact' 
  | 'privacy' 
  | 'terms';

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  metric?: string;
  metricLabel?: string;
}

export interface WorkflowStep {
  id: number;
  title: string;
  phase: string;
  description: string;
  status: 'completed' | 'active' | 'upcoming';
  delay: number;
}

export interface AutomationCard {
  title: string;
  description: string;
  status: string;
  efficiency: string;
  runtime: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export interface PricingTier {
  name: string;
  priceMonthly: string;
  priceAnnually: string;
  description: string;
  features: string[];
  ctaText: string;
  popular: boolean;
  badge?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
}
