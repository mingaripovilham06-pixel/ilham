
import React from 'react';

export interface Project {
  id: string;
  title: string;
  tag: string; 
  shortDescription: string;
  fullDescription: string;
  whatIDid: string[];
  result?: string;
  technologies: string[];
  imageUrl: string;
  gallery?: string[]; // Новое поле для скриншотов
  links?: {
    label: string;
    url: string;
    type: 'telegram' | 'web' | 'try';
  }[];
}

export interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}
