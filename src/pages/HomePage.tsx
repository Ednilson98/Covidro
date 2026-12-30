import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {ArrowRight, ClipboardList, Phone} from 'lucide-react';
import {useRef, useState, type MouseEvent} from 'react';
import {
  ASSETS,
  COMPANY,
  PORTFOLIO_PROJECTS,
  PROCESS_STEPS,
  SERVICES,
  type PageId,
} from '../data/covidro';
import {GlassButton, GlassLinkButton} from '../components/ui/GlassButton';
import {GlassCard} from '../components/ui/GlassCard';
import {GlassServiceIcon} from '../components/ui/GlassServiceIcon';
import {MediaFrame} from '../components/ui/MediaFrame';

interface HomePageProps {
  onNavigate: (page: PageId, context?: string) => void;
}

interface HeroTileItem {
  id: 'facade' | 'stairs' | 'mirror';
  label: string;
  imageUrl: string;
  imageAlt: string;
  captionTitle: string;
  captionMeta: string;
  serviceId: string;
}

const HERO_TILES: HeroTileItem[] = [
  {
    id: 'facade',
    label: 'Fachadas e Cortinas de Vidro',
    imageUrl: ASSETS.facadeGlass,
    imageAlt: 'Fachada arquitetónica em vidro de controlo solar',
    captionTitle: 'Envidraçado Comercial',
    captionMeta: 'Vidro duplo controlo solar · Covilhã',
    serviceId: 'colocacao-obras',
  },
  {
    id: 'stairs',
    label: 'Guardas e Escadas',
    imageUrl: ASSETS.staircaseRailing,
    imageAlt: 'Escada flutuante com guarda em vidro laminado',
    captionTitle: 'Guarda Estrutural',
    captionMeta: 'Vidro laminado temperado · 88.4 mm',
    serviceId: 'vidro-plano',
  },
  {
    id: 'mirror',
    label: 'Espelhos LED & Divisórias',
    imageUrl: ASSETS.ledMirror,
    imageAlt: 'Espelho biselado retroiluminado em casa de banho moderna',
    captionTitle: 'Espelho Biselado LED',
    captionMeta: 'Prata sem cobre · 5 mm por medida',
    serviceId: 'espelhos',
  },
];

export function HomePage({onNavigate}: HomePageProps) {
  const [activeTileId, setActiveTileId] = useState<'facade' | 'stairs' | 'mirror'>('stairs');
  const activeTile =
    HERO_TILES.find((t) => t.id === activeTileId) ?? HERO_TILES[1];

  const featuredServices = SERVICES.slice(0, 4);
  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 3);

  const frameRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, {stiffness: 180, damping: 24});
  const springY = useSpring(mouseY, {stiffness: 180, damping: 24});
  const rotateY = useTransform(springX, [-0.5, 0.5], [-3.2, 3.2]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [2.6, -2.6]);

  const handleFrameMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleFrameLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="relative">
      {/* =================================================================
          HERO — Exact Mockup 1 Composition over continuous glass backdrop
         ================================================================= */}
      <section className="relative pt-24 pb-16 sm:pt-28 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
            {/* LEFT COLUMN: Large Floating Glass Panel + 3 Service Glass Tiles */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-7">
              <motion.div
                initial={{opacity: 0, y: 16}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
                className="glass-hero-panel glass-glint rounded-2xl p-7 sm:p-10 lg:p-11 flex flex-col justify-between flex-1"
              >
                <span aria-hidden="true" className="glass-standoff top-3 left-3" />
                <span aria-hidden="true" className="glass-standoff top-3 right-3" />
                <span aria-hidden="true" className="glass-standoff bottom-3 left-3" />
                <span aria-hidden="true" className="glass-standoff bottom-3 right-3" />
                <span aria-hidden="true" className="glass-bottom-spark" />

                <div className="relative z-10">
                  <p className="text-xs font-medium text-white/80 mb-4">
                    M.M.&amp; P. <span aria-hidden="true" className="mx-1.5 text-white/45">·</span> Tortosendo, Covilhã
                  </p>
                  <h1 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold uppercase tracking-[0.01em] leading-[1.08] text-white max-w-xl drop-shadow-[0_2px_16px_rgba(6,16,28,0.28)]">
                    Transparência que eleva a arquitetura
                  </h1>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/88 max-w-lg">
                    Soluções de vidro à medida para projetos residenciais e
                    comerciais de alta qualidade. Transformação, colocação e
                    acompanhamento técnico próximo.
                  </p>
                </div>

                <div className="relative z-10 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <GlassButton
                      size="md"
                      variant="primary"
                      onClick={() => onNavigate('solucoes')}
                    >
                      Explorar Soluções
                    </GlassButton>
                    <button
                      type="button"
                      onClick={() => onNavigate('portfolio')}
                      className="px-3 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Ver Portfólio
                    </button>
                  </div>

                  <div className="glass-stat-tray rounded-xl px-4 py-2.5 inline-flex items-center gap-5 self-start sm:self-auto">
                    <div>
                      <div className="font-display text-lg sm:text-xl font-bold text-white leading-tight tabular-nums">
                        20+
                      </div>
                      <div className="text-[11px] text-white/80 whitespace-nowrap">
                        Anos de Experiência
                      </div>
                    </div>
                    <span aria-hidden="true" className="h-8 w-px bg-white/30" />
                    <div>
                      <div className="font-display text-lg sm:text-xl font-bold text-white leading-tight tabular-nums">
                        +1500
                      </div>
                      <div className="text-[11px] text-white/80 whitespace-nowrap">
                        Projetos Concluídos
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* 3 Glass Service Cards directly beneath left panel */}
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
                {HERO_TILES.map((tile, i) => {
                  const isActive = tile.id === activeTileId;
                  return (
                    <motion.button
                      key={tile.id}
                      type="button"
                      initial={{opacity: 0, y: 14}}
                      animate={{opacity: 1, y: 0}}
                      transition={{
                        duration: 0.45,
                        delay: 0.1 + i * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onClick={() => setActiveTileId(tile.id)}
                      onDoubleClick={() => onNavigate('solucoes', tile.serviceId)}
                      className={`glass-hero-tile glass-glint rounded-2xl px-4 py-5 flex flex-col items-center justify-center text-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        isActive ? 'glass-hero-tile-active' : ''
                      }`}
                    >
                      <span aria-hidden="true" className="glass-standoff top-2.5 left-2.5" />
                      <span aria-hidden="true" className="glass-standoff top-2.5 right-2.5" />
                      <span aria-hidden="true" className="glass-standoff bottom-2.5 left-2.5" />
                      <span aria-hidden="true" className="glass-standoff bottom-2.5 right-2.5" />
                      <span aria-hidden="true" className="glass-bottom-spark" />

                      <span className="relative z-10 flex flex-col items-center gap-3">
                        <GlassServiceIcon kind={tile.id} className="h-12 w-14" />
                        <span className="font-display text-xs sm:text-[13px] font-semibold leading-snug text-white max-w-[155px]">
                          {tile.label}
                        </span>
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Framed Glass Project Photograph with subtle 3D tilt */}
            <motion.div
              ref={frameRef}
              onMouseMove={handleFrameMove}
              onMouseLeave={handleFrameLeave}
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
              style={{perspective: 1200}}
              className="relative lg:col-span-5 flex flex-col"
            >
              <motion.div
                style={{rotateX, rotateY, transformStyle: 'preserve-3d'}}
                className="glass-photo-frame glass-glint rounded-2xl p-2.5 sm:p-3 flex-1 min-h-[360px] sm:min-h-[420px] lg:min-h-0 flex flex-col"
              >
                <span aria-hidden="true" className="glass-standoff top-3 left-3" />
                <span aria-hidden="true" className="glass-standoff top-3 right-3" />
                <span aria-hidden="true" className="glass-standoff bottom-3 left-3" />
                <span aria-hidden="true" className="glass-standoff bottom-3 right-3" />
                <span aria-hidden="true" className="glass-bottom-spark" />

                <div className="relative z-10 flex-1 overflow-hidden rounded-xl bg-slate-800/30 border border-white/30">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeTile.id}
                      src={activeTile.imageUrl}
                      alt={activeTile.imageAlt}
                      referrerPolicy="no-referrer"
                      initial={{opacity: 0, scale: 1.03}}
                      animate={{opacity: 1, scale: 1}}
                      exit={{opacity: 0}}
                      transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                      className="h-full w-full object-cover object-center"
                    />
                  </AnimatePresence>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/70 via-slate-950/24 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                    <div className="text-white">
                      <div className="font-display text-sm font-semibold">
                        {activeTile.captionTitle}
                      </div>
                      <div className="text-[11px] text-white/85">
                        {activeTile.captionMeta}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('solucoes', activeTile.serviceId)}
                      className="rounded-lg border border-white/60 bg-white/24 backdrop-blur-md px-2.5 py-1.5 text-[11px] font-medium text-white hover:bg-white/35 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Ver detalhes
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Floating Quick-Quote Glass Callout */}
              <button
                type="button"
                onClick={() => onNavigate('orcamento')}
                className="glass-callout hidden sm:flex items-center gap-3 rounded-xl px-4 py-3 text-left absolute top-8 -right-2 lg:-right-4 z-20 cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 text-white border border-white/35 shrink-0">
                  <ClipboardList className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div className="leading-tight">
                  <div className="text-xs font-semibold text-white whitespace-nowrap">
                    Orçamento Rápido
                  </div>
                  <div className="text-[11px] text-white/82 whitespace-nowrap">
                    Fale Connosco
                  </div>
                </div>
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          Featured Solutions — Full Glass Cards over continuous backdrop
         ================================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-white/80 mb-2">
              Especialidades COVIDRO
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white max-w-xl drop-shadow-[0_2px_12px_rgba(6,16,28,0.28)]">
              Soluções em vidro para habitação, comércio e indústria
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('solucoes')}
            className="inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ver todas as soluções
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-12">
          {featuredServices.map((service, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <motion.div
                key={service.id}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={isWide ? 'md:col-span-7' : 'md:col-span-5'}
              >
                <GlassCard
                  interactive
                  standoffs
                  onClick={() => onNavigate('solucoes', service.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onNavigate('solucoes', service.id);
                    }
                  }}
                  className="group flex h-full flex-col justify-between p-6 sm:p-7 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs text-white/74 mb-4">
                      <span className="font-mono tabular-nums">{service.index}</span>
                      <span>{service.categoryLabel}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/84 max-w-xl">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-5">
                    {service.imageUrl && (
                      <div className="overflow-hidden rounded-xl border border-white/32">
                        <MediaFrame
                          src={service.imageUrl}
                          alt={service.title}
                          fallbackLabel={service.title}
                          className="h-52 sm:h-60"
                          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-3 text-xs text-white/80">
                      <span className="font-mono tabular-nums truncate">
                        Prazo médio: {service.leadTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium text-white shrink-0 whitespace-nowrap group-hover:translate-x-0.5 transition-transform">
                        Especificações
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          Process & Heritage — Floating Glass Container
         ================================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <GlassCard subtle standoffs className="p-7 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-white/78 mb-2.5">
                Metodologia de Trabalho
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Da medição à colocação sem surpresas
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/84">
                Na nossa unidade industrial no Tortosendo acompanhamos todas as
                etapas da peça — desde a escolha da espessura e ferragens até ao
                acabamento de aresta e instalação final em obra.
              </p>
              <div className="mt-8 overflow-hidden rounded-xl border border-white/35">
                <MediaFrame
                  src={ASSETS.workshopCraft}
                  alt="Unidade de transformação de vidro plano COVIDRO"
                  fallbackLabel="Unidade Industrial — Tortosendo"
                  className="aspect-[16/10]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/20">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="grid gap-4 py-7 first:pt-2 sm:grid-cols-12 sm:items-baseline"
                >
                  <div className="sm:col-span-2 font-mono text-sm text-white/75 tabular-nums">
                    {item.step}.
                  </div>
                  <div className="sm:col-span-4 font-display text-lg font-semibold text-white">
                    {item.title}
                  </div>
                  <div className="sm:col-span-6 text-sm leading-relaxed text-white/82">
                    {item.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </section>

      {/* =================================================================
          Portfolio Preview — Glass Cards Grid
         ================================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-white/80 mb-2">Portfólio</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(6,16,28,0.28)]">
              Projetos recentes na Beira Interior
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Abrir galeria completa
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <GlassCard
              key={project.id}
              interactive
              standoffs
              onClick={() => onNavigate('portfolio', project.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate('portfolio', project.id);
                }
              }}
              className="group p-3 flex flex-col cursor-pointer"
            >
              <MediaFrame
                src={project.imageUrl}
                alt={project.title}
                fallbackLabel={project.title}
                className="aspect-[4/3] rounded-xl border border-white/30"
                imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-white/72 mb-2">
                    {project.category} <span aria-hidden="true">·</span>{' '}
                    {project.location} <span aria-hidden="true">·</span>{' '}
                    <span className="font-mono tabular-nums">
                      {project.thickness}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-white/80 line-clamp-2">
                  {project.summary}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Conversion Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-6">
        <GlassCard subtle standoffs className="p-8 sm:p-12 lg:p-14">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-white/78 mb-3">
                Orçamentos sem compromisso
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                Tem um projeto em vidro ou precisa de substituição em obra?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/84 leading-relaxed">
                Envie-nos as dimensões aproximadas e o acabamento pretendido.
                Respondemos rapidamente com proposta técnica adequada ao seu
                espaço.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <GlassButton
                size="lg"
                variant="primary"
                onClick={() => onNavigate('orcamento')}
              >
                Pedir Orçamento
                <ArrowRight className="h-4 w-4" />
              </GlassButton>
              <GlassLinkButton
                size="lg"
                variant="secondary"
                href={COMPANY.phoneHref}
              >
                <Phone className="h-4 w-4" />
                <span className="font-mono tabular-nums">
                  {COMPANY.phoneDisplay}
                </span>
              </GlassLinkButton>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
