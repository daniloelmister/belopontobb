import { BUSINESS_INFO, buildWhatsappUrl } from '../data/atelierData';

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-base font-bold text-ink">
            {BUSINESS_INFO.name}
          </p>
          <p className="mt-1 text-xs text-muted">
            {BUSINESS_INFO.address} ·{' '}
            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="tabular-nums underline-offset-4 hover:text-accent hover:underline"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-6 text-xs font-medium text-muted">
          <a href="#inicio" className="transition-colors duration-200 hover:text-ink">
            Início
          </a>
          <a href="#servicos" className="transition-colors duration-200 hover:text-ink">
            Serviços
          </a>
          <a href="#sobre" className="transition-colors duration-200 hover:text-ink">
            Sobre
          </a>
          <a href="#contato" className="transition-colors duration-200 hover:text-ink">
            Contato
          </a>
          <span className="text-subtle">
            © {new Date().getFullYear()} {BUSINESS_INFO.name}
          </span>
        </nav>
      </div>
    </footer>
  );
}
