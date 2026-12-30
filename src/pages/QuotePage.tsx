import {motion} from 'framer-motion';
import {CheckCircle2, MessageCircle, Send} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import {
  COMPANY,
  QUOTE_CATEGORIES,
  QUOTE_FINISHES,
} from '../data/covidro';
import {GlassButton, GlassLinkButton} from '../components/ui/GlassButton';
import {GlassCard} from '../components/ui/GlassCard';

interface QuotePageProps {
  initialTopic?: string;
}

interface QuoteFormState {
  clientType: 'Particular' | 'Empresa / Obra';
  category: string;
  finish: string;
  widthCm: string;
  heightCm: string;
  needsInstall: boolean;
  name: string;
  phone: string;
  email: string;
  location: string;
  notes: string;
}

export function QuotePage({initialTopic}: QuotePageProps) {
  const [form, setForm] = useState<QuoteFormState>({
    clientType: 'Particular',
    category:
      initialTopic && QUOTE_CATEGORIES.includes(initialTopic)
        ? initialTopic
        : QUOTE_CATEGORIES[0],
    finish: QUOTE_FINISHES[0],
    widthCm: '',
    heightCm: '',
    needsInstall: true,
    name: '',
    phone: '',
    email: '',
    location: 'Covilhã / Tortosendo',
    notes:
      initialTopic && !QUOTE_CATEGORIES.includes(initialTopic)
        ? `Referência: ${initialTopic}`
        : '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const areaSqm = (() => {
    const w = parseFloat(form.widthCm.replace(',', '.'));
    const h = parseFloat(form.heightCm.replace(',', '.'));
    if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
      return null;
    }
    return ((w * h) / 10000).toFixed(2);
  })();

  const whatsappSummary = encodeURIComponent(
    [
      'Olá COVIDRO, gostaria de pedir um orçamento:',
      `Tipo: ${form.clientType}`,
      `Solução: ${form.category}`,
      `Acabamento: ${form.finish}`,
      areaSqm
        ? `Medidas aprox.: ${form.widthCm} x ${form.heightCm} cm (${areaSqm} m²)`
        : 'Medidas: a confirmar',
      `Colocação em obra: ${form.needsInstall ? 'Sim' : 'Não (apenas fornecimento)'}`,
      `Localidade: ${form.location || 'A indicar'}`,
      form.name ? `Nome: ${form.name}` : '',
      form.phone ? `Contacto: ${form.phone}` : '',
      form.notes ? `Notas: ${form.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Indique o seu nome.';
    }
    if (form.phone.replace(/\D/g, '').length < 9) {
      nextErrors.phone =
        'Indique um telefone ou telemóvel válido (mín. 9 dígitos).';
    }
    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = 'Verifique o formato do email.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-10">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GlassCard subtle standoffs className="p-7 sm:p-10 mb-8 max-w-4xl">
          <div>
            <p className="text-xs font-medium text-white/78 mb-3">Orçamento</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
              Configure o seu pedido de orçamento
            </h1>
            <p className="mt-4 text-base text-white/84 leading-relaxed">
              Preencha os dados essenciais da solução que pretende. Se não souber
              as medidas exatas, pode indicar valores aproximados — confirmamos
              tecnicamente antes da produção.
            </p>
          </div>
        </GlassCard>

        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Interactive Form */}
          <GlassCard standoffs className="lg:col-span-8 p-6 sm:p-8">
            {submitted ? (
              <motion.div
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                className="py-8 text-center sm:text-left"
              >
                <CheckCircle2 className="h-11 w-11 text-white mx-auto sm:mx-0 mb-4" />
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  Pedido registado com sucesso
                </h2>
                <p className="mt-3 text-sm sm:text-base text-white/84 max-w-xl leading-relaxed">
                  Obrigado, {form.name}. Preparámos o resumo técnico do seu
                  pedido para <strong className="text-white">{form.category}</strong>. Para resposta
                  imediata, pode também enviá-lo diretamente por WhatsApp ou
                  ligar para{' '}
                  <a
                    href={COMPANY.phoneHref}
                    className="font-mono text-white underline underline-offset-4 hover:text-white/80"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                  .
                </p>

                <div className="mt-7 flex flex-wrap gap-3 justify-center sm:justify-start">
                  <GlassLinkButton
                    variant="primary"
                    href={`https://wa.me/351275332556?text=${whatsappSummary}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enviar resumo por WhatsApp
                  </GlassLinkButton>
                  <GlassButton
                    variant="secondary"
                    onClick={() => {
                      setSubmitted(false);
                      setErrors({});
                    }}
                  >
                    Fazer novo pedido
                  </GlassButton>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                <div>
                  <label className="block text-xs font-medium text-white/82 mb-2.5">
                    Perfil do pedido
                  </label>
                  <div className="inline-flex rounded-xl border border-white/30 bg-white/10 p-1">
                    {(['Particular', 'Empresa / Obra'] as const).map((type) => {
                      const active = form.clientType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({...prev, clientType: type}))
                          }
                          className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                            active
                              ? 'bg-white/28 text-white shadow-sm'
                              : 'text-white/75 hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-category"
                      className="block text-xs font-medium text-white/82 mb-2"
                    >
                      Tipo de solução
                    </label>
                    <select
                      id="quote-category"
                      value={form.category}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, category: e.target.value}))
                      }
                      className="glass-input rounded-xl px-4 py-3 text-sm"
                    >
                      {QUOTE_CATEGORIES.map((item) => (
                        <option
                          key={item}
                          value={item}
                          className="bg-[#233344] text-white"
                        >
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-finish"
                      className="block text-xs font-medium text-white/82 mb-2"
                    >
                      Acabamento pretendido
                    </label>
                    <select
                      id="quote-finish"
                      value={form.finish}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, finish: e.target.value}))
                      }
                      className="glass-input rounded-xl px-4 py-3 text-sm"
                    >
                      {QUOTE_FINISHES.map((item) => (
                        <option
                          key={item}
                          value={item}
                          className="bg-[#233344] text-white"
                        >
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="quote-width"
                      className="block text-xs font-medium text-white/82 mb-2"
                    >
                      Largura aprox. (cm)
                    </label>
                    <input
                      id="quote-width"
                      type="text"
                      inputMode="decimal"
                      placeholder="Ex.: 120"
                      value={form.widthCm}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, widthCm: e.target.value}))
                      }
                      className="glass-input rounded-xl px-4 py-3 text-sm font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-height"
                      className="block text-xs font-medium text-white/82 mb-2"
                    >
                      Altura aprox. (cm)
                    </label>
                    <input
                      id="quote-height"
                      type="text"
                      inputMode="decimal"
                      placeholder="Ex.: 200"
                      value={form.heightCm}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, heightCm: e.target.value}))
                      }
                      className="glass-input rounded-xl px-4 py-3 text-sm font-mono tabular-nums"
                    />
                  </div>
                  <div className="flex items-end">
                    <label className="flex h-[46px] w-full items-center gap-3 rounded-xl border border-white/36 bg-white/12 px-4 text-sm text-white cursor-pointer hover:bg-white/18 transition-colors">
                      <input
                        type="checkbox"
                        checked={form.needsInstall}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            needsInstall: e.target.checked,
                          }))
                        }
                        className="h-4 w-4 accent-white"
                      />
                      <span>Incluir colocação</span>
                    </label>
                  </div>
                </div>

                <div className="border-t border-white/20 pt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-medium text-white/82 mb-2"
                    >
                      Nome *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      placeholder="Nome ou empresa"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, name: e.target.value}))
                      }
                      className="glass-input rounded-xl px-4 py-3 text-sm"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-amber-100">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-medium text-white/82 mb-2"
                    >
                      Telefone / Telemóvel *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      placeholder="Ex.: 910 000 000"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, phone: e.target.value}))
                      }
                      className="glass-input rounded-xl px-4 py-3 text-sm font-mono tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-amber-100">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-xs font-medium text-white/82 mb-2"
                    >
                      Email (opcional)
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      placeholder="exemplo@dominio.pt"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, email: e.target.value}))
                      }
                      className="glass-input rounded-xl px-4 py-3 text-sm"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-amber-100">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-location"
                      className="block text-xs font-medium text-white/82 mb-2"
                    >
                      Localidade da obra / entrega
                    </label>
                    <input
                      id="quote-location"
                      type="text"
                      placeholder="Ex.: Tortosendo, Covilhã, Fundão"
                      value={form.location}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, location: e.target.value}))
                      }
                      className="glass-input rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-xs font-medium text-white/82 mb-2"
                  >
                    Notas ou detalhes adicionais
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={4}
                    placeholder="Indique ferragens pretendidas (ex.: preto mate, inox escovado), furos, acesso ao local ou prazo desejado."
                    value={form.notes}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, notes: e.target.value}))
                    }
                    className="glass-input rounded-xl px-4 py-3 text-sm resize-y"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <GlassButton type="submit" size="lg" variant="primary">
                    <Send className="h-4 w-4" />
                    Enviar Pedido de Orçamento
                  </GlassButton>
                  <GlassLinkButton
                    size="lg"
                    variant="secondary"
                    href={`https://wa.me/351275332556?text=${whatsappSummary}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enviar via WhatsApp
                  </GlassLinkButton>
                </div>
              </form>
            )}
          </GlassCard>

          {/* Live Summary Panel */}
          <GlassCard subtle standoffs className="lg:col-span-4 p-6 sm:p-7 lg:sticky lg:top-24">
            <div className="space-y-5">
              <h2 className="font-display text-lg font-semibold text-white">
                Resumo Técnico do Pedido
              </h2>
              <dl className="divide-y divide-white/18 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-white/70">Perfil</dt>
                  <dd className="text-white text-right font-medium">
                    {form.clientType}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-white/70">Solução</dt>
                  <dd className="text-white text-right font-medium">
                    {form.category}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-white/70">Acabamento</dt>
                  <dd className="text-white text-right">{form.finish}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-white/70">Área estimada</dt>
                  <dd className="font-mono text-white font-semibold tabular-nums text-right">
                    {areaSqm ? `${areaSqm} m²` : 'Por definir'}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-white/70">Colocação</dt>
                  <dd className="text-white text-right">
                    {form.needsInstall ? 'Sim, em obra' : 'Apenas fornecimento'}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-white/70">Localidade</dt>
                  <dd className="text-white text-right">
                    {form.location || 'Por indicar'}
                  </dd>
                </div>
              </dl>

              <div className="border-t border-white/18 pt-4 text-xs text-white/72 leading-relaxed">
                O orçamento final depende de espessura de segurança, ferragens,
                maquinações e deslocação para medição técnica.
              </div>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
