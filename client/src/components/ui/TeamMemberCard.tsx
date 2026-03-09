import { motion } from 'framer-motion';
import { staggerItem } from '@/animations/framer/variants';
import type { TeamMember } from '@/types';

interface TeamMemberCardProps {
  member: TeamMember;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <motion.div variants={staggerItem} className="group">
      {/* Photo with hover bio overlay */}
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={member.imageUrl}
          alt={member.name}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {/* Bio overlay slides up on hover */}
        <div className="absolute inset-0 flex flex-col justify-end bg-brand-black/85 p-6 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
          <div className="mb-3 h-px w-8 bg-brand-yellow/60" />
          <p className="font-sans text-xs leading-relaxed text-white/75">
            {member.description}
          </p>
        </div>
      </div>

      {/* Name + role below photo */}
      <div className="mt-5">
        <h3 className="font-display text-xl font-light italic text-brand-black">
          {member.name}
        </h3>
        <p className="mt-1 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-brand-yellow">
          {member.role}
        </p>
      </div>
    </motion.div>
  );
}
