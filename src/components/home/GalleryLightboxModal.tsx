import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../../data/gallery';
import { LUXURY_EASE } from '../MotionPrimitives';

interface LightboxProps {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}

export function GalleryLightboxModal({ items, index, onClose, onChange }: LightboxProps) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, items.length, onClose, onChange]);

  const current = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {current && index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-emerald-950/95 p-4 backdrop-blur-lg sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery viewer"
            className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-ivory/10 text-ivory transition-colors hover:bg-gold hover:text-emerald-950"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index - 1 + items.length) % items.length);
            }}
            aria-label="Previous photograph"
            className="absolute left-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-emerald-950/60 text-ivory transition-colors hover:border-gold-light hover:text-gold-light sm:left-8"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index + 1) % items.length);
            }}
            aria-label="Next photograph"
            className="absolute right-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-emerald-950/60 text-ivory transition-colors hover:border-gold-light hover:text-gold-light sm:right-8"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-gold/30 bg-emerald-900/60 shadow-luxury-lg"
          >
            <div className="relative max-h-[70vh] flex-1 overflow-hidden bg-emerald-950">
              <img src={current.image} alt={current.title} className="h-full max-h-[70vh] w-full object-contain" />
            </div>
            <div className="flex flex-col justify-between gap-2 bg-emerald-950/95 px-6 py-4 text-ivory sm:flex-row sm:items-center">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold-light">
                  {current.category} · {index + 1} / {items.length}
                </p>
                <h3 className="font-serif text-xl">{current.title}</h3>
                <p className="mt-0.5 text-xs text-ivory/72">{current.caption}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
