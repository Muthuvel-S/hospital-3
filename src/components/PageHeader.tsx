import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { BotanicalSprig, GoldLineDraw, LUXURY_EASE, OrganicWaveDivider } from './MotionPrimitives';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image?: string;
  breadcrumbs: { label: string; to?: string }[];
  dark?: boolean;
}

/** Airy, bright coastal-teal & warm-sand inner page header */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  image,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-ivory-warm pt-28 pb-16 sm:pt-36 sm:pb-20">
      {image && (
        <div className="pointer-events-none absolute inset-0">
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-[0.12]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-emerald-50/75" />
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-emerald-glow opacity-75" />
      <BotanicalSprig className="absolute -right-8 top-12 hidden h-56 w-56 text-emerald-600/15 sm:block" />

      <div className="container-luxury relative z-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em]">
          <Link to="/" className="text-ink-muted transition-colors hover:text-emerald-900">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="inline-flex items-center gap-2">
              <ChevronRight className="h-3.5 w-3.5 text-gold" />
              {crumb.to ? (
                <Link to={crumb.to} className="text-ink-muted hover:text-emerald-900">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-emerald-900">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: LUXURY_EASE }}
          className="eyebrow mb-4"
        >
          <span className="h-px w-8 bg-gold" />
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.05, ease: LUXURY_EASE }}
          className="max-w-4xl font-serif text-3xl font-normal leading-[1.1] text-emerald-950 sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>

        <GoldLineDraw className="my-6 max-w-36" delay={0.12} />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: LUXURY_EASE }}
          className="max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-lg"
        >
          {subtitle}
        </motion.p>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <OrganicWaveDivider topColor="transparent" bottomColor="#FAFCFF" />
      </div>
    </section>
  );
}
