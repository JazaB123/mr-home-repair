import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { staggerContainer } from '@/animations/framer/variants';
import { PageHero } from '@/components/ui/PageHero';
import { TeamMemberCard } from '@/components/ui/TeamMemberCard';
import { IMAGES } from '@/data/images';
import { TEAM_MEMBERS } from '@/data/team';

export function AboutUs() {
  return (
    <>
      <Helmet>
        <title>About Us – Mr Home Repair</title>
        <meta
          name="description"
          content="Meet the Mr Home Repair family team. Over 25 years of experience in renovations and construction in Johannesburg."
        />
      </Helmet>

      <PageHero
        title="About Us"
        subtitle="A family business with over 25 years of experience in Johannesburg."
        backgroundImage="/images/thumb-interior.jpg"
      />

      {/* ── Our Experience ───────────────────────────────────────────────────── */}
      <section className="bg-white py-24 lg:py-32" aria-labelledby="experience-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <p className="mb-5 font-sans text-[11px] uppercase tracking-[0.25em] text-brand-yellow">
                Who We Are
              </p>
              <h2
                id="experience-heading"
                className="font-display text-5xl font-light italic leading-tight text-brand-black lg:text-6xl"
              >
                Our experience,<br />your advantage.
              </h2>
              <div className="mt-6 h-px w-12 bg-brand-yellow/50" />
              <p className="mt-6 font-sans text-sm leading-relaxed text-brand-gray-mid lg:text-base">
                We are a family-run construction business specialising in renovations and
                alterations to residential and commercial properties. Having been in business
                for the past 25 years, the passion for what we do has only intensified.
              </p>
              <p className="mt-4 font-sans text-sm leading-relaxed text-brand-gray-mid lg:text-base">
                Based in Wynberg, we service the northern suburbs of Johannesburg —
                bringing craftsmanship, honesty and a personal touch to every project.
              </p>
            </motion.div>

            {/* Image */}
            <motion.div
              className="overflow-hidden"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src={IMAGES.aboutExperience}
                alt="Mr Home Repair team working on a project"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Our History — full-bleed split ──────────────────────────────────── */}
      <section className="flex min-h-[560px] flex-col lg:flex-row" aria-labelledby="history-heading">

        {/* Image half */}
        <motion.div
          className="relative h-72 w-full overflow-hidden lg:h-auto lg:w-1/2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <img
            src={IMAGES.aboutHistory}
            alt="Mr Home Repair historical project"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Text half */}
        <motion.div
          className="flex w-full items-center bg-brand-black px-10 py-16 lg:w-1/2 lg:px-16 xl:px-24"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
        >
          <div className="max-w-md">
            <p className="mb-5 font-sans text-[11px] uppercase tracking-[0.25em] text-brand-yellow">
              Since 2001
            </p>
            <h2
              id="history-heading"
              className="font-display text-5xl font-light italic leading-tight text-white lg:text-6xl"
            >
              Our history.
            </h2>
            <div className="mt-6 h-px w-12 bg-brand-yellow/50" />
            <p className="mt-6 font-sans text-sm leading-relaxed text-white/60 lg:text-base">
              Mr Home Repair has been putting smiles on hundreds of home and business
              owners' faces since 2001. Our mission is to provide the most efficient,
              attentive and skilled service to meet any budget requirement.
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-white/60 lg:text-base">
              We work hand in hand with all our clients to deliver a finished project
              that will last a lifetime. The entire Mr Home Repair team works as a family
              — and we consider each and every client part of that family.
            </p>
          </div>
        </motion.div>

      </section>

      {/* ── Meet the Team ────────────────────────────────────────────────────── */}
      <section className="bg-white py-24 lg:py-32" aria-labelledby="team-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <p className="mb-5 font-sans text-[11px] uppercase tracking-[0.25em] text-brand-yellow">
              The People
            </p>
            <h2
              id="team-heading"
              className="font-display text-5xl font-light italic text-brand-black lg:text-6xl"
            >
              Meet the team.
            </h2>
            <div className="mt-5 h-px w-12 bg-brand-yellow/50" />
            <p className="mt-5 max-w-md font-sans text-sm leading-relaxed text-brand-gray-mid">
              Hover over each team member to learn more about them.
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
          >
            {TEAM_MEMBERS.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </motion.div>

        </div>
      </section>
    </>
  );
}
