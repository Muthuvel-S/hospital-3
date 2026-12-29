import { useMemo, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GalleryLightboxModal } from '../components/home/GalleryLightboxModal';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { LuxuryImage } from '../components/LuxuryImage';
import { GALLERY_ITEMS } from '../data/gallery';
import { MEDIA } from '../data/media';

const CATEGORIES = ['All', 'Architecture', 'Suites', 'Clinical Care', 'Maternity', 'Campus Gardens', 'Community'] as const;

export function GalleryPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (category === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === category)),
    [category]
  );

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Spaces & Light"
        title="Infrastructure & Sanctuary Gallery"
        subtitle="Explore our sunlit atriums, private healing suites, modular operating theatres, and tranquil garden courtyards."
        image={MEDIA.gardenCourtyard}
        breadcrumbs={[{ label: 'Campus' }, { label: 'Gallery' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury">
          <div className="mb-12 flex flex-wrap justify-center gap-2.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-all ${
                  category === cat
                    ? 'bg-emerald-900 text-ivory shadow-soft'
                    : 'border border-gold/30 bg-pearl text-ink-soft hover:border-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.04}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative block h-72 w-full overflow-hidden rounded-[1.75rem] border border-gold/25 bg-pearl text-left shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-luxury"
                >
                  <LuxuryImage
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/20 to-transparent" />
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-950/70 text-gold-light opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                  <div className="absolute bottom-5 left-5 right-5 text-ivory">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-gold-light">{item.category}</p>
                    <h2 className="mt-1 font-serif text-xl">{item.title}</h2>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GalleryLightboxModal
        items={filtered}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </PageTransition>
  );
}
