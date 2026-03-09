import type { Slide } from '@/types';

export const HERO_SLIDES: Slide[] = [
  {
    id: 'slide-1',
    imageUrl: '/images/hero-1.jpg',
    alt: 'Mr Home Repair – Luxury bathroom renovation with freestanding bath',
    heading: 'Your Home, Reimagined',
    subheading: 'Quality renovations delivered on time and within budget.',
    ctaLabel: 'Get A Quote',
    ctaPath: '/get-a-quote',
  },
  {
    id: 'slide-2',
    imageUrl: '/images/hero-2.jpg',
    alt: 'Mr Home Repair – Modern kitchen renovation with island',
    heading: 'Built Right. The First Time.',
    subheading: '20+ years of experience. 550+ completed projects.',
    ctaLabel: 'Our Services',
    ctaPath: '/our-services',
  },
  {
    id: 'slide-3',
    imageUrl: '/images/hero-3.jpg',
    alt: 'Mr Home Repair – Contemporary new home construction exterior',
    heading: 'Northern Suburbs Specialists',
    subheading: "Based in Bramley, servicing Johannesburg's northern suburbs.",
    ctaLabel: 'View Gallery',
    ctaPath: '/gallery',
  },
];
