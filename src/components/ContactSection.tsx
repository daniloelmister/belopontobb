import { type FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BUSINESS_INFO, FORM_SERVICE_OPTIONS, buildWhatsappUrl } from '../data/atelierData';

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
}

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(FORM_SERVICE_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    const cleanName = name.trim();
    const cleanPhoneDigits = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      nextErrors.name = 'Informe seu nome para continuarmos.';
    }
    if (cleanPhoneDigits.length < 10) {
      nextErrors.phone = 'Informe um número de WhatsApp com DDD.';
    }
    if (!service) {
      nextErrors.service = 'Escolha o tipo de bordado desejado.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});
    const detailsPart = notes.trim() ? ` Detalhes: ${notes.trim()}` : '';
    const message = `Olá! Meu nome é ${cleanName} (${phone.trim()}). Gostaria de um orçamento para ${service} no Belo Ponto Bordados.${detailsPart}`;
    const url = buildWhatsappUrl(message);

    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contato"
      className="border-t border-hairline bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Direct Address, Phone, Primary WhatsApp CTA */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between lg:col-span-5"
        >
          <div>
            <p className="text-sm font-medium text-accent">
              Contato e encomendas
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink">
              Encomende seu bordado pelo WhatsApp.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              Conte qual peça, nome ou tema você gostaria de personalizar para receber seu orçamento.
            </p>

            <div className="mt-8">
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-on-accent transition-colors duration-200 hover:bg-accent-hover"
              >
                <span>Conversar no WhatsApp</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <dl className="mt-12 divide-y divide-hairline border-t border-b border-hairline">
            <div className="flex items-start gap-3.5 py-5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <dt className="text-xs font-medium text-subtle">Endereço</dt>
                <dd className="mt-1 text-base font-medium text-ink">
                  {BUSINESS_INFO.address}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5 py-5">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <dt className="text-xs font-medium text-subtle">Telefone e WhatsApp</dt>
                <dd className="mt-1 text-base font-medium text-ink tabular-nums">
                  <a
                    href={`tel:+${BUSINESS_INFO.whatsappNumber}`}
                    className="transition-colors duration-200 hover:text-accent"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </motion.div>

        {/* Right Column: Validated Lead Form -> WhatsApp */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-10">
            <h3 className="font-display text-xl font-bold tracking-tight text-ink">
              Solicitar orçamento de bordado
            </h3>
            <p className="mt-2 text-sm text-muted">
              Preencha os campos abaixo para iniciar a conversa já com os detalhes da sua encomenda.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
                    Nome completo
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Seu nome"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-2 block w-full min-h-[44px] rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-subtle transition-colors duration-200 focus:border-accent focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-ink">
                    WhatsApp com DDD
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="(44) 99999-9999"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    className="mt-2 block w-full min-h-[44px] rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-subtle tabular-nums transition-colors duration-200 focus:border-accent focus:outline-none"
                  />
                  {errors.phone && (
                    <p id="contact-phone-error" className="mt-1.5 text-xs font-medium text-error">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-service" className="block text-sm font-medium text-ink">
                  Tipo de bordado
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                  aria-invalid={Boolean(errors.service)}
                  className="mt-2 block w-full min-h-[44px] rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink transition-colors duration-200 focus:border-accent focus:outline-none"
                >
                  {FORM_SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="mt-1.5 text-xs font-medium text-error">
                    {errors.service}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-notes" className="block text-sm font-medium text-ink">
                  Qual nome, tema ou peça você deseja bordar?
                </label>
                <textarea
                  id="contact-notes"
                  name="notes"
                  rows={3}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Ex.: Kit com toalha de capuz e 2 fraldas bordadas com nome e tema de ursinho."
                  className="mt-2 block w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-subtle transition-colors duration-200 focus:border-accent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent transition-colors duration-200 hover:bg-accent-hover cursor-pointer"
              >
                <span>Enviar para o WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {submittedUrl && (
                <div
                  role="status"
                  className="flex flex-col gap-3 rounded-xl border border-hairline bg-accent-soft p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                    <span>Mensagem preparada com sucesso para o WhatsApp do ateliê.</span>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent whitespace-nowrap shrink-0 underline underline-offset-4 hover:text-accent-hover"
                  >
                    <span>Abrir WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
