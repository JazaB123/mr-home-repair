import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/animations/framer/variants';
import { ShieldCheckIcon, ClockIcon, TargetIcon } from '@/components/ui/icons/ServiceIcons';
import { TRUST_BADGES } from '@/data/services';
import { IMAGES } from '@/data/images';

function BadgeIcon({ icon }: { icon: string }) {
  const cls = 'h-10 w-10 text-brand-yellow';
  switch (icon) {
    case 'shield':
      return <ShieldCheckIcon className={cls} />;
    case 'nhbrc':
      return (
        <img
          src={IMAGES.nhbrcLogo}
          alt="NHBRC – National Home Builders Registration Council"
          className="h-12 w-auto object-contain"
        />
      );
    case 'clock':
      return <ClockIcon className={cls} />;
    case 'target':
      return <TargetIcon className={cls} />;
    default:
      return null;
  }
}

export function TrustBadges() {
  return (
    <section className="bg-brand-gray py-16" aria-label="Trust badges">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid grid-cols-2 gap-8 md:grid-cols-4"
        >
          {TRUST_BADGES.map((badge) => (
            <motion.div
              key={badge.id}
              variants={staggerItem}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm">
                <BadgeIcon icon={badge.icon} />
              </div>
              <p className="text-sm font-semibold text-brand-gray-dark leading-snug">
                {badge.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
