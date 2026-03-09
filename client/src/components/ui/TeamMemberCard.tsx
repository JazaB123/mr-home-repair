import { motion } from 'framer-motion';
import { staggerItem } from '@/animations/framer/variants';
import type { TeamMember } from '@/types';

interface TeamMemberCardProps {
  member: TeamMember;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <motion.div
      variants={staggerItem}
      className="flex flex-col items-center gap-4 text-center"
    >
      <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-brand-yellow shadow-md">
        <img
          src={member.imageUrl}
          alt={member.name}
          className="h-full w-full object-cover object-top"
          loading="lazy"
        />
      </div>
      <div>
        <h3 className="font-display text-xl font-bold text-brand-black">{member.name}</h3>
        <p className="text-sm font-medium text-brand-yellow">{member.role}</p>
      </div>
      <p className="max-w-sm text-sm leading-relaxed text-brand-gray-mid">{member.description}</p>
    </motion.div>
  );
}
