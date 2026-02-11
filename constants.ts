
import { Service, Testimonial, Project } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Interior Painting',
    description: 'Breathe new life into your rooms with our premium emulsion finishes and designer palettes.',
    benefits: ['Low VOC Paints', 'Dust-free Execution', 'Laser-finish perfection'],
    imageUrl: 'https://images.unsplash.com/photo-1581850518616-bcb819054456?auto=format&fit=crop&q=80&w=800',
    category: 'interior',
    priceRange: '₹18 - ₹45/sq.ft'
  },
  {
    id: '2',
    title: 'Wall Texture Designs',
    description: 'Exclusive artistic textures for your accent walls. From Royal Play to Metallica.',
    benefits: ['Artisan craftsmanship', 'Waterproof', '5-year warranty'],
    imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&q=80&w=800',
    category: 'specialty',
    priceRange: '₹60 - ₹180/sq.ft'
  },
  {
    id: '3',
    title: 'Exterior Protection',
    description: 'Weather-resistant coating that shields your home from Ludhiana\'s extreme seasons.',
    benefits: ['UV Protection', 'Algae resistance', 'Crack-fill technology'],
    imageUrl: 'https://images.unsplash.com/photo-1595844730298-b9f1ff9b5993?auto=format&fit=crop&q=80&w=800',
    category: 'exterior',
    priceRange: '₹12 - ₹35/sq.ft'
  },
  {
    id: '4',
    title: 'Wooden Polish',
    description: 'Italian PU and melamine finishes for your furniture, doors, and floorings.',
    benefits: ['High Gloss/Matt', 'Anti-scratch', 'Premium durability'],
    imageUrl: 'https://images.unsplash.com/photo-1622737133809-d95047b9e673?auto=format&fit=crop&q=80&w=800',
    category: 'specialty',
    priceRange: '₹80 - ₹250/sq.ft'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sanjeev Malhotra',
    role: 'Homeowner, Sarabha Nagar',
    content: 'Prime Coat transformed our villa into a masterpiece. Their attention to detail in wall textures is unmatched in Ludhiana.',
    rating: 5,
    avatar: 'https://picsum.photos/id/64/100/100'
  },
  {
    id: '2',
    name: 'Anjali Gupta',
    role: 'Interior Designer',
    content: 'As a professional, I trust Prime Coat for all my high-end projects. Their modular kitchen finishing is top-notch.',
    rating: 5,
    avatar: 'https://picsum.photos/id/65/100/100'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Luxury Living Room Revamp',
    category: 'Interior',
    imageBefore: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=60&w=800',
    imageAfter: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p2',
    title: 'Modern Facade Painting',
    category: 'Exterior',
    imageBefore: 'https://images.unsplash.com/photo-1505843513577-22bb7d21ef45?auto=format&fit=crop&q=60&w=800',
    imageAfter: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800'
  }
];
