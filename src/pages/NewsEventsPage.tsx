import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Clock, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LUXURY_EASE, PageTransition, Reveal } from '../components/MotionPrimitives';
import { LuxuryImage } from '../components/LuxuryImage';
import { NEWS_ARTICLES, type NewsArticle } from '../data/news';
import { MEDIA } from '../data/media';

const CATS = ['All', 'Campus Update', 'Community Camp', 'Medical Milestone', 'Wellness Event'] as const;

export function NewsEventsPage() {
  const [cat, setCat] = useState<(typeof CATS)[number]>('All');
  const [selected, setSelected] = useState<NewsArticle | null>(null);

  const items = cat === 'All' ? NEWS_ARTICLES : NEWS_ARTICLES.filter((n) => n.category === cat);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Journal & Community"
        title="News, Milestones & Wellness Gatherings"
        subtitle="Stay close to campus expansions, free rural health screening camps, and seasonal family wellness workshops."
        image={MEDIA.communityCamp}
        breadcrumbs={[{ label: 'About' }, { label: 'News & Events' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury">
          <div className="mb-12 flex flex-wrap justify-center gap-2.5">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-all ${
                  cat === c ? 'bg-emerald-900 text-ivory' : 'border border-gold/30 bg-pearl text-ink-soft hover:border-gold'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {items.map((article, idx) => (
              <Reveal key={article.id} delay={idx * 0.05}>
                <article
                  onClick={() => setSelected(article)}
                  className="card-luxury group flex h-full cursor-pointer flex-col overflow-hidden"
                >
                  <div className="relative h-52 overflow-hidden">
                    <LuxuryImage
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-emerald-950/85 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-gold-light">
                      {article.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-4 text-[11px] text-ink-muted">
                      <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5 text-gold-deep" />{article.date}</span>
                      <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-gold-deep" />{article.readTime}</span>
                    </div>
                    <h2 className="mt-3 font-serif text-2xl text-emerald-950 group-hover:text-emerald-700">{article.title}</h2>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-soft">{article.excerpt}</p>
                    <p className="mt-5 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">Read Dispatch →</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-emerald-950/85 p-4 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.article
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-gold/30 bg-pearl shadow-luxury-lg"
            >
              <div className="relative h-64">
                <LuxuryImage src={selected.image} alt={selected.title} className="h-full w-full" />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-950/80 text-ivory hover:bg-gold hover:text-emerald-950"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-8">
                <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">{selected.category} · {selected.date}</p>
                <h2 className="mt-2 font-serif text-3xl text-emerald-950">{selected.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">{selected.excerpt}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">{selected.body}</p>
                <p className="mt-6 rounded-xl bg-ivory-warm p-3 text-[11px] text-ink-muted">
                  Illustrative hospital news item published for website demonstration.
                </p>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
