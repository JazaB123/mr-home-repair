import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { PageHero } from '@/components/ui/PageHero';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';
import { IMAGES } from '@/data/images';

const SERVICE_ROWS = [
  {
    number: '01',
    title: 'Home Renovations',
    description:
      'Modernize any aspect of your existing home. From full bathroom and kitchen transformations to entertainment area upgrades — we handle every detail from design through to the finished product.',
    bullets: ['Bathrooms & kitchens', 'Entertainment areas & patios', 'Interior & exterior updates', 'Custom tiling & finishes'],
    image: '/images/homerenovations.jpeg',
  },
  {
    number: '02',
    title: 'Building Alterations',
    description:
      'Need more space? We extend, convert and reconfigure existing structures to suit your lifestyle and budget — handling all council submissions where required.',
    bullets: ['Room additions & extensions', 'Home office conversions', 'Garage conversions', 'Council approval assistance'],
    image: '/images/buildingalterations.jpeg',
  },
  {
    number: '03',
    title: 'Construction Projects',
    description:
      'From commercial warehousing to your dream home, our complete design and build package takes care of everything from initial concept through to handing over the keys.',
    bullets: ['New builds (off-plan)', 'Commercial warehouses & offices', 'Full design & build package', 'Architectural liaison'],
    image: '/images/constructionprojects.jpeg',
  },
];

// ─── Before/After pairs ────────────────────────────────────────────────────────
// Replace these with actual before/after photos when available.
// Both images should have the same dimensions for the best result.
const BEFORE_AFTER_PAIRS = [
  {
    id: 'project-1',
    label: 'Home Renovation',
    before: '/images/before_after/before.jpeg',
    after: '/images/before_after/after.jpeg',
  },
  {
    id: 'st-davids',
    label: 'St Davids Project',
    before: '/images/before_after/beforeStDavids.jpeg',
    after: '/images/before_after/afterStDavids.jpeg',
  },
];

export function OurServices() {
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

      {/* ── Service rows ─────────────────────────────────────────────────────── */}
      {SERVICE_ROWS.map((service, i) => {
        const isEven = i % 2 === 1;
        return (
          <section
            key={service.id ?? service.number}
            className="bg-white"
            aria-label={service.title}
          >
            <div className={`flex min-h-[560px] flex-col lg:flex-row ${isEven ? 'lg:flex-row-reverse' : ''}`}>

              {/* Image half */}
              <motion.div
                className="relative h-72 w-full overflow-hidden lg:h-auto lg:w-1/2"
                initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
              </motion.div>

              {/* Text half */}
              <motion.div
                className={`flex w-full items-center px-10 py-16 lg:w-1/2 lg:px-16 xl:px-24 ${isEven ? 'lg:justify-end' : ''}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
              >
                <div className="max-w-md">
                  <p className="mb-4 font-display text-7xl font-light text-brand-black/8 lg:text-8xl">
                    {service.number}
                  </p>
                  <p className="mb-3 font-sans text-[11px] uppercase tracking-[0.25em] text-brand-yellow">
                    Our Services
                  </p>
                  <h2 className="font-display text-4xl font-light italic text-brand-black lg:text-5xl">
                    {service.title}
                  </h2>
                  <div className="mt-5 h-px w-10 bg-brand-yellow/50" />
                  <p className="mt-6 font-sans text-sm leading-relaxed text-brand-gray-mid">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-2">
                    {service.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-3 font-sans text-xs text-brand-gray-mid">
                        <span className="h-px w-4 shrink-0 bg-brand-yellow" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

            </div>
            {/* Thin bottom border between rows */}
            {i < SERVICE_ROWS.length - 1 && (
              <div className="h-px bg-brand-black/5" />
            )}
          </section>
        );
      })}

      {/* ── Before & After ───────────────────────────────────────────────────── */}
      <section className="bg-brand-black py-24 lg:py-32" aria-label="Before and after transformations">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="mb-14"
          >
            <p className="mb-4 font-sans text-[11px] uppercase tracking-[0.25em] text-brand-yellow">
              The Results
            </p>
            <h2 className="font-display text-4xl font-light italic text-white lg:text-5xl">
              See the Transformation
            </h2>
            <div className="mt-5 h-px w-10 bg-brand-yellow/50" />
            <p className="mt-5 max-w-lg font-sans text-sm leading-relaxed text-white/50">
              Drag the handle to compare before and after. Each project tells a story of
              careful craftsmanship and attention to detail.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2">
            {BEFORE_AFTER_PAIRS.map((pair, i) => (
              <motion.div
                key={pair.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
              >
                <BeforeAfterSlider
                  beforeSrc={pair.before}
                  afterSrc={pair.after}
                  beforeLabel="Before"
                  afterLabel="After"
                  className="aspect-[4/3] rounded-none"
                />
                <p className="mt-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-white/40">
                  {pair.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────────── */}
      <section className="bg-white py-24 lg:py-32" aria-label="Get a quote">
        <motion.div
          className="mx-auto max-w-3xl px-6 text-center lg:px-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 font-sans text-[11px] uppercase tracking-[0.25em] text-brand-yellow">
            Let's Work Together
          </p>
          <h2 className="font-display text-4xl font-light italic text-brand-black lg:text-5xl">
            Ready to transform your home?
          </h2>
          <div className="mx-auto mt-5 h-px w-10 bg-brand-yellow/50" />
          <p className="mx-auto mt-6 max-w-md font-sans text-sm leading-relaxed text-brand-gray-mid">
            Share your idea and we'll get back to you with a detailed quote — no obligation.
          </p>
          <Link
            to="/get-a-quote"
            className="mt-10 inline-flex items-center gap-3 border border-brand-black px-8 py-4 font-sans text-xs font-medium uppercase tracking-[0.15em] text-brand-black transition-all hover:border-brand-yellow hover:text-brand-yellow"
          >
            Get a Free Quote
          </Link>
        </motion.div>
      </section>
    </>
  );
}
