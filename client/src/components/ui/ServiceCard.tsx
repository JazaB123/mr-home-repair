import { motion } from 'framer-motion';
import { staggerItem } from '@/animations/framer/variants';
import type { ServiceItem } from '@/types';
import { HomeIcon, BuildingIcon, HardHatIcon } from './icons/ServiceIcons';

interface ServiceCardProps {
  service: ServiceItem;
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'w-9 h-9 text-brand-yellow';
  switch (icon) {
    case 'home':
      return <HomeIcon className={cls} />;
    case 'building':
      return <BuildingIcon className={cls} />;
    case 'hard-hat':
      return <HardHatIcon className={cls} />;
  }
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={{
        y: -8,
        boxShadow: '0 24px 48px rgba(246,178,33,0.15)',
        transition: { duration: 0.25, ease: 'easeOut' },
      }}
      className="group relative flex flex-col gap-5 overflow-hidden rounded-lg bg-brand-black p-8 text-left"
    >
      {/* Yellow top accent bar slides in from left on hover */}
      <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand-yellow transition-transform duration-500 group-hover:scale-x-100" />

      <div className="flex h-14 w-14 items-center justify-center rounded-md bg-brand-yellow/10">
        <ServiceIcon icon={service.icon} />
      </div>

      <h3 className="font-display text-xl font-bold text-white">{service.title}</h3>
      <p className="leading-relaxed text-white/60">{service.description}</p>
    </motion.div>
  );
}
