export type PageView = 'home' | 'properties' | 'team' | 'blog' | 'contact';

export type PropertyStatus = 'For Sale' | 'For Rent' | 'New Launch';

export type PropertyType =
  | 'Family Home'
  | 'Townhouse'
  | 'Apartment'
  | 'Commercial'
  | 'Penthouse';

export interface Property {
  id: string;
  title: string;
  status: PropertyStatus;
  type: PropertyType;
  location: string;
  address: string;
  price: number;
  priceLabel: string;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  yearBuilt: number;
  image: string;
  description: string;
  amenities: string[];
  agentName: string;
  agentPhone: string;
  featured?: boolean;
}

export interface PropertyFilters {
  status: string;
  location: string;
  bedrooms: string;
  bathrooms: string;
  type: string;
  minPrice: string;
  maxPrice: string;
}

export interface ServicePillar {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  iconName: 'home' | 'shield' | 'building' | 'handshake';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experienceYears: number;
  dealsClosed: number;
  phone: string;
  email: string;
  bio: string;
  initials: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  excerpt: string;
  content: string[];
}

export interface UserProfile {
  name: string;
  email: string;
}
