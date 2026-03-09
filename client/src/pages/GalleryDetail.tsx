import { Link, useParams, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { PageHero } from '@/components/ui/PageHero';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { ChevronLeftIcon } from '@/components/ui/icons/ServiceIcons';
import { GALLERY_CATEGORIES } from '@/data/gallery';

export function GalleryDetail() {
  const { category } = useParams<{ category: string }>();
  const cat = GALLERY_CATEGORIES.find((c) => c.slug === category);

  if (!cat) return <Navigate to="/gallery" replace />;

  return (
    <>
      <Helmet>
        <title>{cat.name} Gallery – Mr Home Repair</title>
        <meta
          name="description"
          content={`Browse our ${cat.name.toLowerCase()} renovation portfolio. Quality workmanship by Mr Home Repair in Johannesburg.`}
        />
      </Helmet>

      <PageHero
        title={cat.name}
        subtitle={`Browse our ${cat.name.toLowerCase()} renovation portfolio`}
        backgroundImage={cat.thumbnailUrl}
      />

      {/* Back link + grid */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <Link
            to="/gallery"
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gray-mid transition-colors hover:text-brand-yellow"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            Back to Gallery
          </Link>

          <GalleryGrid photos={cat.photos} categoryName={cat.name} />
        </div>
      </section>
    </>
  );
}
