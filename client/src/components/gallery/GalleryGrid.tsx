import { useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomInIcon } from '@/components/ui/icons/ServiceIcons';
import { BlurImage } from '@/components/ui/BlurImage';
import { LightboxModal } from './LightboxModal';
import type { GalleryPhoto } from '@/types';

interface GalleryGridProps {
  photos: GalleryPhoto[];
  categoryName: string;
}

export function GalleryGrid({ photos, categoryName }: GalleryGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (photos.length === 0) {
    return (
      <div className="py-20 text-center text-brand-gray-mid">
        <p className="text-lg">Photos coming soon.</p>
      </div>
    );
  }

  return (
    <>
      <div
        className="columns-2 gap-3 md:columns-3 lg:columns-4"
        aria-label={`${categoryName} photo gallery`}
      >
        {photos.map((photo, i) => (
          <motion.button
            key={photo.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.6), ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setLightboxIndex(i)}
            aria-label={`View ${photo.alt}`}
            className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-md bg-brand-gray focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
          >
            <BlurImage
              src={photo.thumbnailUrl}
              alt={photo.alt}
              loading="lazy"
              className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/40">
              <ZoomInIcon className="h-8 w-8 scale-0 text-white transition-transform duration-300 group-hover:scale-100" />
            </div>
          </motion.button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <LightboxModal
          photos={photos}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
