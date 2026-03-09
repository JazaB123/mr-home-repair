import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { staggerContainer } from '@/animations/framer/variants';
import { useFadeUpStagger } from '@/animations/gsap/useScrollGsap';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { ImageCarousel } from '@/components/ui/ImageCarousel';
import { SERVICES } from '@/data/services';
import { IMAGES } from '@/data/images';

export function OurServices() {
  const introRef = useFadeUpStagger<HTMLDivElement>('.intro-item');

  return (
    <>
      <Helmet>
        <title>Our Services – Mr Home Repair</title>
        <meta
          name="description"
          content="Home renovations, building alterations and construction projects in northern Johannesburg. Custom design and build solutions for residential and commercial clients."
        />
      </Helmet>

      <PageHero
        title="Our Services"
        subtitle="Custom design and build solutions for residential and commercial clients."
        backgroundImage={IMAGES.services[0]}
      />

      {/* Block 2 – Description */}
      <section className="bg-white py-16 lg:py-20" aria-labelledby="services-desc">
        <div ref={introRef} className="mx-auto max-w-4xl px-6 text-center lg:px-12">
          <div className="intro-item space-y-5 text-base leading-relaxed text-brand-gray-mid md:text-lg">
            <p>
              Based in Bramley, Johannesburg. We provide homeowners with an all-inclusive custom
              design and build solution including Bathroom and kitchen improvements, patio or
              entertainment area upgrades as well as interior or exterior renovations of any kind.
            </p>
            <p>
              Servicing the northern suburbs of Johannesburg we offer off plan build options for
              clients who already have their architectural plans drawn up, moreover our complete
              design and build package takes care of everything from designing your home to getting
              council approval and building it to a finished product.
            </p>
          </div>
        </div>
      </section>

      <SectionDivider from="#ffffff" to="#f5f5f5" flip />

      {/* Block 3 – Three service columns */}
      <section className="bg-brand-gray py-16 lg:py-20" aria-label="Services breakdown">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </motion.div>
        </div>
      </section>

      <SectionDivider from="#f5f5f5" to="#000000" />

      {/* Block 4 – Get a quote CTA */}
      <section className="bg-brand-black py-16" aria-label="Get a quote call to action">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="font-display text-2xl font-bold text-white md:text-3xl">
              Share your idea and let's get the job done right!
            </p>
            <Link
              to="/get-a-quote"
              className="shrink-0 bg-brand-yellow px-8 py-4 font-display font-semibold text-black transition-colors hover:bg-brand-yellow-dark"
            >
              Get A Quote
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider from="#000000" to="#ffffff" flip />

      {/* Block 5 – Image slider */}
      <section className="bg-white py-16 lg:py-20" aria-label="Project photo slider">
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <SectionHeading title="Our Work" subtitle="A glimpse at recent projects" />
          <ImageCarousel
            images={IMAGES.services}
            alts={[
              'Mr Home Repair project 1',
              'Mr Home Repair project 2',
              'Mr Home Repair project 3',
              'Mr Home Repair project 4',
              'Mr Home Repair project 5',
            ]}
            className="mt-10"
          />
        </div>
      </section>
    </>
  );
}
