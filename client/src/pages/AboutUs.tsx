import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { staggerContainer } from '@/animations/framer/variants';
import { useFadeUpStagger } from '@/animations/gsap/useScrollGsap';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PageHero } from '@/components/ui/PageHero';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { TeamMemberCard } from '@/components/ui/TeamMemberCard';
import { IMAGES } from '@/data/images';
import { TEAM_MEMBERS } from '@/data/team';

export function AboutUs() {
  const historyRef = useFadeUpStagger<HTMLDivElement>('.history-item');

  return (
    <>
      <Helmet>
        <title>About Us – Mr Home Repair</title>
        <meta
          name="description"
          content="Meet the Mr Home Repair family team. Over 20 years of experience in renovations and construction in Johannesburg."
        />
      </Helmet>

      <PageHero
        title="About Us"
        subtitle="A family business with over 20 years of experience in Johannesburg."
        backgroundImage={IMAGES.aboutExperience}
      />

      {/* Block 2 – Our Experience, Your Advantage */}
      <section className="bg-white py-16 lg:py-24" aria-labelledby="experience-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            {/* Left: text */}
            <div>
              <div className="mb-4 h-1 w-12 rounded-full bg-brand-yellow" />
              <h2
                id="experience-heading"
                className="font-display text-3xl font-bold text-brand-black md:text-4xl"
              >
                Our Experience, Your Advantage
              </h2>
              <p className="mt-5 text-base leading-relaxed text-brand-gray-mid md:text-lg">
                We are a family run construction business specializing in renovations and
                alterations to residential and commercial properties. Having been in business for
                the past 20 years the passion for what we do has only intensified.
              </p>
            </div>
            {/* Right: image */}
            <div className="overflow-hidden rounded-lg shadow-lg">
              <img
                src={IMAGES.aboutExperience}
                alt="Mr Home Repair team working on a project"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <SectionDivider from="#ffffff" to="#000000" />

      {/* Block 3 – Our History */}
      <section className="bg-brand-black py-16 lg:py-24" aria-labelledby="history-heading">
        <div ref={historyRef} className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            {/* Left: image */}
            <div className="history-item overflow-hidden rounded-lg shadow-lg">
              <img
                src={IMAGES.aboutHistory}
                alt="Mr Home Repair historical project"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            {/* Right: text */}
            <div className="history-item">
              <div className="mb-4 h-1 w-12 rounded-full bg-brand-yellow" />
              <h2
                id="history-heading"
                className="font-display text-3xl font-bold text-white md:text-4xl"
              >
                Our History
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/70 md:text-lg">
                Mr Home Repair has been putting smiles on hundreds of home and business owners'
                faces since 2001. Our mission is to provide the most efficient, attentive and
                skilled service to meet any budget requirement. We work hand in hand with all our
                clients to deliver a finished project that will last a lifetime. The entire Mr Home
                Repair team works as a family and we consider each and every client part of that
                family.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider from="#000000" to="#ffffff" flip />

      {/* Block 4 – Meet the Team */}
      <section className="bg-white py-20 lg:py-28" aria-labelledby="team-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <SectionHeading title="Meet the Team" />

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-3"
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

