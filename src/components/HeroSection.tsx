import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_MEDIA, buildWhatsappUrl } from '../data/atelierData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = buildWhatsappUrl(
    'Olá! Gostaria de pedir um orçamento de bordado personalizado no Belo Ponto Bordados.',
  );

  return (
    <section
      id="inicio"
      className="relative mx-auto flex min-h-[calc(100svh-5.5rem)] max-w-6xl flex-col justify-center px-5 pt-10 pb-14 sm:px-8 lg:pt-12 lg:pb-16"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Editorial Left Column */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center lg:col-span-5"
        >
          <p className="mb-4 text-sm font-medium text-muted">
            Ateliê de bordados · Jardim Colibri
          </p>

          <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.03em] text-ink">
            Bordados que eternizam cada detalhe.
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Enxoval infantil, toalhas personalizadas, fraldas e panos de prato feitos sob encomenda.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-on-accent whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-accent-hover"
            >
              <span>Peça seu orçamento</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>

        {/* Dominant Visual Anchor */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-hairline bg-surface-muted">
            <ResilientImage
              src={HERO_MEDIA.image}
              alt={HERO_MEDIA.alt}
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
