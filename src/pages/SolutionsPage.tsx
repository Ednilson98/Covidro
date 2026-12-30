import {AnimatePresence, motion} from 'framer-motion';
import {ArrowRight, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {SERVICES, type PageId, type ServiceItem} from '../data/covidro';
import {GlassButton} from '../components/ui/GlassButton';
import {GlassCard} from '../components/ui/GlassCard';
import {MediaFrame} from '../components/ui/MediaFrame';

interface SolutionsPageProps {
  initialServiceId?: string;
  onNavigate: (page: PageId, context?: string) => void;
}

const CATEGORIES = [
  {id: 'all', label: 'Todas'},
  {id: 'vidros', label: 'Vidro Plano'},
  {id: 'banho', label: 'Casa de Banho'},
  {id: 'espelhos', label: 'Espelhos'},
  {id: 'obras', label: 'Colocação'},
  {id: 'acrilicos', label: 'Acrílicos'},
  {id: 'acessorios', label: 'Acessórios'},
] as const;

export function SolutionsPage({
  initialServiceId,
  onNavigate,
}: SolutionsPageProps) {
  const [filter, setFilter] = useState<string>('all');
  const [selected, setSelected] = useState<ServiceItem | null>(() => {
    if (!initialServiceId) return null;
    return SERVICES.find((s) => s.id === initialServiceId) ?? null;
  });

  useEffect(() => {
    if (initialServiceId) {
      const match = SERVICES.find((s) => s.id === initialServiceId);
      if (match) setSelected(match);
    }
  }, [initialServiceId]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const filtered =
    filter === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.category === filter);

  return (
    <div className="pt-28 pb-10">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GlassCard subtle standoffs className="p-7 sm:p-10 mb-8 max-w-4xl">
          <div>
            <p className="text-xs font-medium text-white/78 mb-3">
              Soluções e Serviços
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
              Transformação completa de vidro, espelho e acrílico
            </h1>
            <p className="mt-4 text-base text-white/84 leading-relaxed">
              Explore as nossas principais áreas de atuação e consulte as
              especificações técnicas de cada solução. Todos os trabalhos são
              executados por medida.
            </p>
          </div>
        </GlassCard>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar soluções por categoria"
          className="mb-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(cat.id)}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-md transition-all duration-150 ${
                  active
                    ? 'bg-white/30 text-white border border-white/85 shadow-[0_0_12px_-4px_rgba(255,255,255,0.5)]'
                    : 'bg-white/12 text-white/80 border border-white/30 hover:bg-white/22 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Solutions Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <GlassCard
              key={service.id}
              interactive
              standoffs
              onClick={() => setSelected(service)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(service);
                }
              }}
              className="group p-6 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-white/70 mb-4">
                  <span className="font-mono tabular-nums">{service.index}</span>
                  <span>{service.categoryLabel}</span>
                </div>

                {service.imageUrl && (
                  <MediaFrame
                    src={service.imageUrl}
                    alt={service.title}
                    fallbackLabel={service.title}
                    className="mb-5 aspect-[16/10] rounded-xl border border-white/30"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                )}

                <h2 className="font-display text-xl font-semibold text-white">
                  {service.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-white/82">
                  {service.shortDescription}
                </p>

                <ul className="mt-5 space-y-1.5 border-t border-white/18 pt-4 text-xs text-white/78">
                  {service.specs.map((spec) => (
                    <li key={spec}>· {spec}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs pt-4 border-t border-white/18">
                <span className="font-mono text-white/72 tabular-nums">
                  {service.leadTime}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-white group-hover:translate-x-0.5 transition-transform">
                  Ver detalhes
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Service Technical Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-sm p-4 sm:p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={{opacity: 0, scale: 0.97, y: 10}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.97, y: 10}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="glass-modal relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 sm:p-8"
            >
              <button
                type="button"
                aria-label="Fechar detalhes"
                onClick={() => setSelected(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/35 bg-white/12 text-white hover:bg-white/22 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-medium text-white/75 mb-2">
                {selected.index} <span aria-hidden="true">·</span> {selected.categoryLabel}
              </p>
              <h3
                id="service-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-white pr-10"
              >
                {selected.title}
              </h3>

              {selected.imageUrl && (
                <MediaFrame
                  src={selected.imageUrl}
                  alt={selected.title}
                  fallbackLabel={selected.title}
                  className="mt-5 aspect-[16/9] rounded-xl border border-white/30"
                />
              )}

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/86">
                {selected.description}
              </p>

              <div className="mt-6 grid gap-6 sm:grid-cols-2 border-t border-white/20 pt-5">
                <div>
                  <h4 className="text-xs font-semibold text-white mb-2.5">
                    Especificações técnicas
                  </h4>
                  <ul className="space-y-1.5 text-sm text-white/80">
                    {selected.specs.map((spec) => (
                      <li key={spec}>· {spec}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white mb-2.5">
                    Aplicações frequentes
                  </h4>
                  <ul className="space-y-1.5 text-sm text-white/80">
                    {selected.applications.map((app) => (
                      <li key={app}>· {app}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5">
                <span className="text-xs text-white/72">
                  Prazo estimado:{' '}
                  <strong className="font-mono text-white font-medium tabular-nums">
                    {selected.leadTime}
                  </strong>
                </span>
                <GlassButton
                  variant="primary"
                  onClick={() => {
                    const title = selected.title;
                    setSelected(null);
                    onNavigate('orcamento', title);
                  }}
                >
                  Pedir orçamento desta solução
                  <ArrowRight className="h-4 w-4" />
                </GlassButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
