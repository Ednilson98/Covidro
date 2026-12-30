import {ArrowUpRight, MapPin, Phone} from 'lucide-react';
import {COMPANY, type PageId} from '../../data/covidro';
import {BrandMark} from '../ui/BrandMark';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="glass-footer mt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label={`${COMPANY.brand} — Ir para o início`}
              className="cursor-pointer transition-opacity duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <BrandMark size="lg" showTagline />
            </button>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {COMPANY.legalName}
            </p>
            <div className="space-y-2 text-sm text-white/80 pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-white/65 mt-0.5 shrink-0" />
                <span>
                  {COMPANY.street}
                  <br />
                  {COMPANY.postal}, {COMPANY.city}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-white/65 shrink-0" />
                <a
                  href={COMPANY.phoneHref}
                  className="font-mono tabular-nums text-white hover:text-white/80 transition-colors"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Empresa</h3>
            <ul className="space-y-2.5 text-sm text-white/74">
              {(
                [
                  ['home', 'Início'],
                  ['sobre', 'Quem Somos'],
                  ['solucoes', 'Soluções'],
                  ['portfolio', 'Portfólio'],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Atendimento</h3>
            <ul className="space-y-2.5 text-sm text-white/74">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('orcamento')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Pedir Orçamento
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contactos')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contactos
                </button>
              </li>
              <li>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.coordinates.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Direções
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Horário</h3>
            <ul className="space-y-2 text-sm text-white/74">
              {COMPANY.hours.map((entry) => (
                <li key={entry.days} className="flex flex-col">
                  <span className="text-white/92">{entry.days}</span>
                  <span className="font-mono text-xs tabular-nums text-white/65">
                    {entry.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/18 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/62">
          <span>
            © {year} {COMPANY.brand} · {COMPANY.legalName}
          </span>
          <span>Tortosendo, Covilhã · Chamada para a rede fixa nacional</span>
        </div>
      </div>
    </footer>
  );
}
