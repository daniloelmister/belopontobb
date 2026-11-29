import { useEffect, useState } from 'react';
import { ArrowUpRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  EMBROIDERY_SERVICES,
  GALLERY_FILTERS,
  GALLERY_WORKS,
  type EmbroideryService,
  type GalleryCategory,
  type GalleryWork,
  buildWhatsappUrl,
} from '../data/atelierData';
import { ResilientImage } from './ResilientImage';

type InspectableItem = EmbroideryService | GalleryWork;

export function ServicesGallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('todos');
  const [selectedWork, setSelectedWork] = useState<InspectableItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const visibleServices =
    activeFilter === 'todos'
      ? EMBROIDERY_SERVICES
      : EMBROIDERY_SERVICES.filter((item) => item.category === activeFilter);

  const visibleGalleryWorks =
    activeFilter === 'todos'
      ? GALLERY_WORKS
      : GALLERY_WORKS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedWork) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedWork(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedWork]);

  const getBentoSpan = (index: number, total: number) => {
    if (total === 1) {
      return 'lg:col-span-8 lg:col-start-3';
    }
    if (total === 2) {
      return 'lg:col-span-6';
    }
    if (index === 0 || index === 3) {
      return 'lg:col-span-7';
    }
    return 'lg:col-span-5';
  };

  return (
    <section
      id="servicos"
      className="border-t border-hairline py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + Interactive Gallery Filter */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-accent">
              Serviços e galeria de bordados
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink">
              Peças bordadas sob encomenda.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar bordados por categoria"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-hairline bg-surface p-1"
          >
            {GALLERY_FILTERS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  aria-pressed={isActive}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'bg-accent text-on-accent'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Core Embroidery Service Cards (Asymmetric Bento with Gradient Photo Framing) */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {visibleServices.map((service, index) => (
            <motion.article
              key={service.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-surface transition-colors duration-200 hover:border-accent/50 ${getBentoSpan(
                index,
                visibleServices.length,
              )}`}
            >
              <div className="bg-photo-highlight p-1.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-muted lg:aspect-[16/10]">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stage/45 via-transparent to-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedWork(service)}
                    aria-label={`Ampliar trabalho de ${service.title}`}
                    className="absolute right-4 bottom-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-hairline bg-surface/95 px-3.5 py-2 text-xs font-medium text-ink backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ver detalhe</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-muted tabular-nums">
                    <span className="text-accent">{service.number}.</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.categoryLabel}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
                    {service.title}
                  </h3>

                  <p className="mt-3 max-w-lg text-base leading-relaxed text-muted">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
                  <span className="text-xs text-subtle">
                    {service.workNote}
                  </span>

                  <a
                    href={buildWhatsappUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-accent whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-accent-hover"
                  >
                    <span>Orçar bordado</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Highlighted Gradient Stage for Recent Atelier Works */}
        {visibleGalleryWorks.length > 0 && (
          <div className="mt-20 rounded-3xl bg-photo-stage p-6 text-on-stage sm:p-10 lg:p-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-on-stage-muted">
                  Galeria de encomendas
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-on-stage sm:text-3xl">
                  Trabalhos recentes do ateliê
                </h3>
              </div>
              <p className="max-w-sm text-sm text-on-stage-muted">
                Toque em qualquer peça para ampliar os detalhes do ponto e solicitar o mesmo estilo pelo WhatsApp.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
              {visibleGalleryWorks.map((work, idx) => {
                const colClass =
                  visibleGalleryWorks.length === 1
                    ? 'md:col-span-8 md:col-start-3'
                    : idx === 0 && visibleGalleryWorks.length === 3
                      ? 'md:col-span-12 lg:col-span-6'
                      : visibleGalleryWorks.length === 3
                        ? 'md:col-span-6 lg:col-span-3'
                        : 'md:col-span-6';

                return (
                  <motion.article
                    key={work.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className={`group flex flex-col overflow-hidden rounded-2xl border border-on-stage/15 bg-surface/5 backdrop-blur-sm transition-colors duration-200 hover:border-on-stage/35 ${colClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedWork(work)}
                      aria-label={`Ampliar trabalho ${work.title}`}
                      className="bg-photo-highlight p-1.5 text-left cursor-pointer"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stage">
                        <ResilientImage
                          src={work.image}
                          alt={work.imageAlt}
                          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stage/55 via-transparent to-transparent"
                        />
                        <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface/95 text-ink backdrop-blur-sm transition-colors duration-200 group-hover:border-accent group-hover:text-accent">
                          <Expand className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-medium text-on-stage-muted">
                          {work.categoryLabel}
                        </p>
                        <h4 className="mt-1.5 font-display text-lg font-bold tracking-tight text-on-stage">
                          {work.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-on-stage-muted">
                          {work.workNote}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-on-stage/15 pt-4">
                        <a
                          href={buildWhatsappUrl(work.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-on-stage underline-offset-4 transition-colors duration-200 hover:underline"
                        >
                          <span>Pedir neste estilo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Work Gallery Inspection Lightbox */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setSelectedWork(null)}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-hairline bg-surface md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="Fechar visualização"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-surface/95 text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="bg-photo-highlight p-1.5 md:col-span-7">
                <div className="aspect-[4/3] h-full w-full overflow-hidden rounded-xl bg-surface-muted md:aspect-auto">
                  <ResilientImage
                    src={selectedWork.image}
                    alt={selectedWork.imageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
                <div>
                  <p className="text-xs font-medium text-accent">
                    {'number' in selectedWork ? `${selectedWork.number} · ` : ''}
                    {selectedWork.categoryLabel}
                  </p>
                  <h3
                    id="lightbox-title"
                    className="mt-2 font-display text-2xl font-bold tracking-tight text-ink"
                  >
                    {selectedWork.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {selectedWork.detailText}
                  </p>
                  <p className="mt-4 text-xs font-medium text-subtle">
                    Peça exibida: {selectedWork.workNote}
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-hairline pt-6">
                  <a
                    href={buildWhatsappUrl(selectedWork.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-on-accent transition-colors duration-200 hover:bg-accent-hover"
                  >
                    <span>Conversar no WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
