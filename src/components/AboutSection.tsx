import { motion, useReducedMotion } from 'motion/react';
import { ABOUT_HIGHLIGHTS, ABOUT_MEDIA } from '../data/atelierData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="sobre"
      className="border-t border-hairline bg-atelier-warm-band py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left Visual Column with Gradient Frame */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:col-span-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-5 -z-10 rounded-full bg-photo-aura blur-2xl"
          />
          <div className="rounded-[1.25rem] bg-photo-highlight p-1.5 sm:p-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-muted">
              <ResilientImage
                src={ABOUT_MEDIA.image}
                alt={ABOUT_MEDIA.alt}
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stage/25 via-transparent to-transparent"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Authoritative Editorial Copy */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="text-sm font-medium text-accent">
            Sobre o ateliê
          </p>

          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink">
            Pontos definidos e acabamento artesanal.
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            No Ateliê Marcia Faganello, cada encomenda nasce da escolha cuidadosa das linhas, dos barrados em tecido e das rendas que compõem a peça. Atendemos no Jardim Colibri para entregar bordados nítidos, delicados ao toque e feitos para durar.
          </p>

          <div className="mt-10 divide-y divide-hairline border-t border-b border-hairline">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.title}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="flex items-baseline gap-3 sm:col-span-5">
                  <span className="font-display text-xs font-semibold text-accent tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-base font-bold text-ink">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted sm:col-span-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
