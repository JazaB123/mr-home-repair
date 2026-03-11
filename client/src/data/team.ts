import type { TeamMember } from '@/types';
import { IMAGES } from './images';

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'clifford-boere',
    name: 'Clifford Boere',
    role: 'Founder & Project Manager',
    imageUrl: IMAGES.team.clifford,
    description:
      'Clifford is a qualified Dip. Tech Civil Engineer who worked for 12 years in the civil engineering industry, rising to Project Manager before founding Mr Home Repair. He started the company 25 years ago together with his sister Glynis, with the backing of their father. The company has grown from strength to strength, with Clifford handling all site works. This hands-on, family-run business has made many a client happy — ensuring respectful, communicative teams that make every project as painless and enjoyable as possible.',
  },
  {
    id: 'solly-gama',
    name: 'Solly Gama',
    role: 'General Foreman',
    imageUrl: IMAGES.team.solly,
    description:
      'Solly has been with Mr Home Repair for 16 years and has worked himself up to General Foreman. He is an integral part of the company and oversees all junior foremen on sites. Solly is a dedicated family man looking after his wife and three children — that same dedication carries through to every project he leads, making him the perfect fit in the Mr Home Repair family.',
  },
  {
    id: 'glynis-boere',
    name: 'Glynis Boere',
    role: 'Co-Founder & Office Manager',
    imageUrl: IMAGES.team.glynis,
    description:
      'Glynis has been with the company since inception. In 2001 she co-founded Mr Home Repair together with her brother Clifford and their father. With a career background in administration and accounting, she ran the admin and office at Precast Walls & Buildings before channelling all her energy into establishing Mr Home Repair. Through 25 years of hard work — navigating good times, bad times, and the challenges of Covid — she has kept the company strong. A powerful force in the workplace, she manages the office, materials procurement, and client relationships with tireless energy and a positive attitude.',
  },
];
