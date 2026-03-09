import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/animations/framer/variants';
import { HomeIcon, BuildingIcon, HardHatIcon } from '@/components/ui/icons/ServiceIcons';
import { SERVICES } from '@/data/services';
import type { ServiceItem } from '@/types';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'w-5 h-5 text-brand-yellow';
  switch (icon) {
    case 'home':
      return <HomeIcon className={cls} />;
    case 'building':
      return <BuildingIcon className={cls} />;
    case 'hard-hat':
      return <HardHatIcon className={cls} />;
  }
}

export function ServicesShowcase() {
  return (
    <section className="flex min-h-[600px] bg-brand-black">
      {/* Left — image, natural portrait crop, no stretching */}
      <div className="relative hidden w-1/2 overflow-hidden lg:block">
        <img
          src="/images/ourservices.jpeg"
          alt="Our services"
          className="h-full w-full object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Right — dark panel with services */}
      <div className="flex w-full items-center justify-center px-10 py-20 lg:w-1/2 lg:px-16 xl:px-24">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="w-full max-w-sm space-y-10"
        >
          <motion.div variants={staggerItem}>
            <p className="mb-3 font-sans text-[11px] uppercase tracking-[0.25em] text-brand-yellow">
              Our Services
            </p>
            <h2 className="font-display text-4xl font-light italic text-white lg:text-5xl">
              What We Do
            </h2>
            <div className="mt-4 h-px w-10 bg-brand-yellow/50" />
          </motion.div>

          {SERVICES.map((service) => (
            <motion.div
              key={service.id}
              variants={staggerItem}
              className="flex items-start gap-5 border-b border-white/10 pb-10 last:border-0 last:pb-0"
            >
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-brand-yellow/50">
                <ServiceIcon icon={service.icon} />
              </div>
              <div>
                <h3 className="mb-2 font-display text-lg font-light italic text-white">
                  {service.title}
                </h3>
                <p className="font-sans text-xs leading-relaxed text-white/50">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
