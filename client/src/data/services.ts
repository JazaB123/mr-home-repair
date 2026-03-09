import type { ServiceItem } from '@/types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'home-renovations',
    title: 'Home Renovations',
    description:
      'Modernize any aspect of your existing home including bathrooms, kitchens & entertainment areas etc…',
    icon: 'home',
  },
  {
    id: 'building-alterations',
    title: 'Building Alterations',
    description:
      'Add on an extra room, home office or simply increase your living space.',
    icon: 'building',
  },
  {
    id: 'construction-projects',
    title: 'Construction Projects',
    description:
      'Commercial warehousing, offices, or your dream house.',
    icon: 'hard-hat',
  },
];

export const TRUST_BADGES = [
  { id: 'quality', icon: 'shield' as const, label: 'Quality guaranteed' },
  {
    id: 'nhbrc',
    icon: 'nhbrc' as const,
    label: 'National home builders registration council approved',
  },
  { id: 'experience', icon: 'clock' as const, label: '20+ years experience' },
  { id: 'budget', icon: 'target' as const, label: 'On time and within budget' },
];
