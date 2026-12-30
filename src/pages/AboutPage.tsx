import {motion} from 'framer-motion';
import {ArrowRight, Building2, Ruler, ShieldCheck, Truck} from 'lucide-react';
import {ASSETS, COMPANY, VALUES, type PageId} from '../data/covidro';
import {GlassButton} from '../components/ui/GlassButton';
import {GlassCard} from '../components/ui/GlassCard';
import {MediaFrame} from '../components/ui/MediaFrame';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const CAPABILITIES = [
  {
    icon: Ruler,
    title: 'Corte e Acabamento de Precisão',
    text: 'Corte reto e moldado, furos técnicos, entalhes para ferragens, aresta polida e biselagem periférica em diferentes espessuras.',
  },
  {
    icon: ShieldCheck,
    title: 'Vidros de Segurança',
    text: 'Fornecimento de vidro temperado, laminado de segurança e vidro duplo com isolamento térmico e controlo solar.',
  },
  {
    icon: Building2,
    title: 'Apoio a Obras e Arquitetura',
    text: 'Levantamento técnico e acompanhamento dedicado para construtoras, gabinetes de arquitetura, hotelaria e comércio.',
  },
  {
    icon: Truck,
    title: 'Transporte e Colocação Própria',
    text: 'Cavaletes de transporte seguro e equipa técnica experiente para instalação limpa na Covilhã e região envolvente.',
  },
];

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div className="pt-28 pb-10">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 14}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="grid gap-6 lg:grid-cols-12 items-stretch"
        >
          <GlassCard standoffs className="lg:col-span-6 p-7 sm:p-10">
            <div>
              <p className="text-xs font-medium text-white/78 mb-3">
                Quem Somos{' '}
                <span aria-hidden="true" className="mx-2 text-white/40">
                  ·
                </span>{' '}
                {COMPANY.legalName}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
                Mais de duas décadas a transformar vidro no Tortosendo
              </h1>
              <p className="mt-6 text-base leading-relaxed text-white/86">
                A <strong className="font-semibold text-white">COVIDRO</strong> ({COMPANY.legalName}) construiu a sua
                reputação na região da Covilhã através de trabalho técnico
                rigoroso, aconselhamento honesto e cumprimento de prazos.
              </p>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                Sediada na Zona Industrial do Tortosendo, a nossa unidade serve
                tanto clientes particulares que renovam uma casa de banho ou
                colocam um espelho por medida, como empreiteiros e empresas que
                necessitam de fornecimento regular de vidro plano, acrílicos e
                colocação em obra.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-white/22 pt-7">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                  20+
                </div>
                <div className="mt-1 text-xs text-white/72">
                  Anos de atividade contínua
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  B2C &amp; B2B
                </div>
                <div className="mt-1 text-xs text-white/72">
                  Particulares e construção
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  Beira Interior
                </div>
                <div className="mt-1 text-xs text-white/72">
                  Cobertura regional
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard standoffs className="lg:col-span-6 p-3 flex flex-col">
            <MediaFrame
              src={ASSETS.workshopCraft}
              alt="Instalações de corte e transformação de vidro COVIDRO"
              fallbackLabel="COVIDRO — Tortosendo, Covilhã"
              className="flex-1 min-h-[300px] rounded-xl border border-white/30"
            />
          </GlassCard>
        </motion.div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-white/78 mb-2">
            Os Nossos Valores
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight drop-shadow-[0_2px_12px_rgba(6,16,28,0.28)]">
            Transparência no material e no relacionamento
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((val) => (
            <GlassCard key={val.index} interactive standoffs className="p-6">
              <div>
                <div className="font-mono text-xs text-white/72 tabular-nums mb-4">
                  {val.index}.
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/82">
                  {val.body}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Production Capacity */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          <GlassCard subtle standoffs className="lg:col-span-5 p-7 sm:p-9">
            <div>
              <p className="text-xs font-medium text-white/78 mb-2.5">
                Capacidade Produtiva
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                Estrutura preparada para peças únicas e lotes de obra
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/84">
                Combinamos stock permanente de chapas de vidro, espelho e acrílico
                com transformação técnica e equipa de montagem.
              </p>
            </div>
            <div className="mt-8">
              <GlassButton
                variant="primary"
                onClick={() => onNavigate('orcamento')}
              >
                Falar sobre o meu projeto
                <ArrowRight className="h-4 w-4" />
              </GlassButton>
            </div>
          </GlassCard>

          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <GlassCard key={cap.title} interactive standoffs className="p-6">
                  <div>
                    <Icon
                      className="h-5 w-5 text-white mb-4"
                      strokeWidth={1.6}
                    />
                    <h3 className="font-display text-base font-semibold text-white">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                      {cap.text}
                    </p>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
