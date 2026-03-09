import { motion } from 'framer-motion';
import { staggerContainer } from '@/animations/framer/variants';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { SERVICES } from '@/data/services';

export function WhatWeDo() {
  return (
    <section className="bg-brand-gray py-20 lg:py-28" aria-labelledby="what-we-do-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading
          eyebrow="Our Services"
          title="What We Do"
          subtitle="Based in Bramley, we service the northern suburbs of Johannesburg"
        />

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
