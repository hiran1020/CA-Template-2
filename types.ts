
import type { ReactNode } from 'react';

export interface Service {
  icon: ReactNode;
  title: string;
  description: string;
  details: string;
}

export interface TeamMember {
  name: string;
  title: string;
  imageUrl: string;
}

export interface JobOpening {
    title: string;
    location: string;
    description: string;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  company: string;
}