
export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  imageUrl: string;
  category: 'interior' | 'exterior' | 'specialty';
  priceRange: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  imageBefore: string;
  imageAfter: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  sqft: number;
  message: string;
  status: 'pending' | 'responded' | 'closed';
  date: string;
}
