import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/animations/framer/variants';
import { PageHero } from '@/components/ui/PageHero';
import { GALLERY_CATEGORIES } from '@/data/gallery';

export function Gallery() {
  return (
    <>
      <Helmet>
        <title>Gallery – Mr Home Repair</title>
        <meta
          name="description"
          content="Browse our portfolio of completed bathroom, kitchen, exterior, interior and entertainment area renovations in Johannesburg."
        />
      </Helmet>

      <PageHero
        title="Gallery"
        subtitle="Some projects we have done in the past"
        backgroundImage={GALLERY_CATEGORIES[0].thumbnailUrl}
      />

      {/* Category grid */}
      <section className="bg-white py-16 lg:py-24" aria-label="Gallery categories">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6"
          >
            {GALLERY_CATEGORIES.map((cat) => (
              <motion.div key={cat.id} variants={staggerItem}>
                <Link
                  to={`/gallery/${cat.slug}`}
                  aria-label={`Browse ${cat.name} photos`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-lg shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
                >
                  <img
                    src={cat.thumbnailUrl}
                    alt={`${cat.name} renovation by Mr Home Repair`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Caption overlay */}
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-4">
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-white">
                      {cat.name}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
