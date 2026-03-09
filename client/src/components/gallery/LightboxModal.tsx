import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { backdrop, lightboxScale } from '@/animations/framer/variants';
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from '@/components/ui/icons/ServiceIcons';
import type { GalleryPhoto } from '@/types';
import { mod } from '@/lib/utils';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  initialIndex: number;
  onClose: () => void;
}

export function LightboxModal({ photos, initialIndex, onClose }: LightboxModalProps) {
  const [index, setIndex] = useState(initialIndex);
  const count = photos.length;
  const photo = photos[index];

  const prev = useCallback(() => setIndex((i) => mod(i - 1, count)), [count]);
  const next = useCallback(() => setIndex((i) => mod(i + 1, count)), [count]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [prev, next, onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        variants={backdrop}
        initial="initial"
        animate="animate"
        exit="exit"
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`Lightbox: ${photo.alt}`}
      >
        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
        >
          <XIcon className="h-6 w-6" />
        </button>

        {/* Prev */}
        {count > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous photo"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
        )}

        {/* Image */}
        <motion.div
          key={index}
          variants={lightboxScale}
          initial="initial"
          animate="animate"
          exit="exit"
          className="max-h-[90vh] max-w-[90vw]"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={photo.url}
            alt={photo.alt}
            className="max-h-[90vh] max-w-[90vw] rounded object-contain shadow-2xl"
          />
          <p className="mt-3 text-center text-sm text-white/60">
            {photo.alt} &bull; {index + 1} / {count}
          </p>
        </motion.div>

        {/* Next */}
        {count > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next photo"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
