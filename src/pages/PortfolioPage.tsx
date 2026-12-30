import {AnimatePresence, motion} from 'framer-motion';
import {ArrowRight, ChevronLeft, ChevronRight, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {PORTFOLIO_PROJECTS, type PageId} from '../data/covidro';
import {GlassButton} from '../components/ui/GlassButton';
import {GlassCard} from '../components/ui/GlassCard';
import {MediaFrame} from '../components/ui/MediaFrame';

interface PortfolioPageProps {
  initialProjectId?: string;
  onNavigate: (page: PageId, context?: string) => void;
}

const FILTERS = ['Todos', 'Banho', 'Residencial', 'Espelhos', 'Comercial', 'Indústria'] as const;

export function PortfolioPage({
  initialProjectId,
  onNavigate,
}: PortfolioPageProps) {
  const [filter, setFilter] = useState<string>('Todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(() => {
    if (!initialProjectId) return null;
    const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === initialProjectId);
    return idx >= 0 ? idx : null;
  });

  const visibleProjects =
    filter === 'Todos'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleProjects.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleProjects.length) % visibleProjects.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, visibleProjects.length]);

  const activeProject =
    lightboxIndex !== null ? visibleProjects[lightboxIndex] ?? null : null;

  return (
    <div className="pt-28 pb-10">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GlassCard subtle standoffs className="p-7 sm:p-10 mb-8 max-w-4xl">
          <div>
            <p className="text-xs font-medium text-white/78 mb-3">Portfólio</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
              Vidro aplicado em espaços reais
            </h1>
            <p className="mt-4 text-base text-white/84 leading-relaxed">
              Seleção de instalações residenciais, comerciais e trabalhos de
              transformação realizados pela COVIDRO na Covilhã, Tortosendo e
              região.
            </p>
          </div>
        </GlassCard>

        {/* Interactive Filter Controls */}
        <div
          role="tablist"
          aria-label="Filtrar projetos por tipologia"
          className="mb-8 flex flex-wrap gap-2"
        >
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setFilter(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-md transition-all duration-150 ${
                  active
                    ? 'bg-white/30 text-white border border-white/85 shadow-[0_0_12px_-4px_rgba(255,255,255,0.5)]'
                    : 'bg-white/12 text-white/80 border border-white/30 hover:bg-white/22 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-6 md:grid-cols-12">
          {visibleProjects.map((project, idx) => {
            const isWide = filter === 'Todos' && project.aspect === 'wide';
            return (
              <motion.div
                key={project.id}
                layout
                initial={{opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                className={isWide ? 'md:col-span-6' : 'md:col-span-4'}
              >
                <GlassCard
                  interactive
                  standoffs
                  onClick={() => setLightboxIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIndex(idx);
                    }
                  }}
                  className="group p-3 h-full cursor-pointer"
                >
                  <MediaFrame
                    src={project.imageUrl}
                    alt={project.title}
                    fallbackLabel={project.title}
                    className={
                      isWide
                        ? 'aspect-[16/10] rounded-xl border border-white/30'
                        : 'aspect-[4/3] rounded-xl border border-white/30'
                    }
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-white/70 mb-2">
                        {project.category} <span aria-hidden="true">·</span>{' '}
                        {project.location} <span aria-hidden="true">·</span>{' '}
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>
                      <h2 className="font-display text-lg font-semibold text-white">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm text-white/80 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/18 flex items-center justify-between text-xs text-white/74">
                      <span>{project.material}</span>
                      <span className="font-mono tabular-nums text-white font-medium">
                        {project.thickness}
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <GlassCard subtle standoffs className="mt-14 p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                Pretende uma solução semelhante no seu espaço?
              </h2>
              <p className="mt-1.5 text-sm text-white/80">
                Indique a referência do projeto no pedido de orçamento.
              </p>
            </div>
            <GlassButton
              variant="primary"
              onClick={() => onNavigate('orcamento')}
            >
              Pedir Orçamento
              <ArrowRight className="h-4 w-4" />
            </GlassButton>
          </div>
        </GlassCard>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeProject && lightboxIndex !== null && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeProject.title}
              initial={{opacity: 0, scale: 0.97}}
              animate={{opacity: 1, scale: 1}}
              exit={{opacity: 0, scale: 0.97}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="glass-modal relative w-full max-w-4xl rounded-2xl overflow-hidden"
            >
              <button
                type="button"
                aria-label="Fechar imagem"
                onClick={() => setLightboxIndex(null)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-white/40 bg-slate-900/55 text-white hover:bg-slate-900/75 cursor-pointer backdrop-blur-md"
              >
                <X className="h-5 w-5" />
              </button>

              {visibleProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Projeto anterior"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleProjects.length) %
                          visibleProjects.length,
                      )
                    }
                    className="absolute left-4 top-[36%] z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-white/40 bg-slate-900/55 text-white hover:bg-slate-900/75 cursor-pointer backdrop-blur-md"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Projeto seguinte"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % visibleProjects.length,
                      )
                    }
                    className="absolute right-4 top-[36%] z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-white/40 bg-slate-900/55 text-white hover:bg-slate-900/75 cursor-pointer backdrop-blur-md"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <MediaFrame
                src={activeProject.imageUrl}
                alt={activeProject.title}
                fallbackLabel={activeProject.title}
                priority
                className="aspect-[16/10] w-full"
              />

              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="max-w-xl">
                  <p className="text-xs font-medium text-white/75 mb-1.5">
                    {activeProject.category} <span aria-hidden="true">·</span>{' '}
                    {activeProject.location} <span aria-hidden="true">·</span>{' '}
                    {activeProject.material} ({activeProject.thickness})
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/82 leading-relaxed">
                    {activeProject.summary}
                  </p>
                </div>
                <GlassButton
                  variant="primary"
                  onClick={() => {
                    setLightboxIndex(null);
                    onNavigate('orcamento', activeProject.title);
                  }}
                >
                  Pedir projeto idêntico
                </GlassButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
