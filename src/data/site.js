import { Building2, Home, Trees, Castle, Store } from 'lucide-react'

export const site = {
  name: 'Aurelia Estates',
  tagline: 'The art of exceptional living',
  phone: '+1 (310) 555-0100',
  email: 'concierge@aureliaestates.com',
  address: '9200 Sunset Boulevard, Beverly Hills, CA 90210',
  hours: 'Mon – Sat · 9:00 AM – 7:00 PM',
  whatsapp: 'https://wa.me/919999999999',
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
  },
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const categories = [
  {
    icon: Castle,
    name: 'Villas',
    count: 128,
    filter: 'Villa',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Building2,
    name: 'Apartments',
    count: 214,
    filter: 'Apartment',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Store,
    name: 'Commercial',
    count: 56,
    filter: 'Commercial',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Home,
    name: 'Luxury Homes',
    count: 92,
    filter: 'Villa',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Trees,
    name: 'Land',
    count: 38,
    filter: 'Land',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
  },
]

export const stats = [
  { value: 2.4, suffix: 'B+', prefix: '$', label: 'In Property Sold' },
  { value: 1850, suffix: '+', label: 'Happy Clients' },
  { value: 32, suffix: '', label: 'Cities Covered' },
  { value: 15, suffix: '+', label: 'Years of Excellence' },
]
