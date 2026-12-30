import {motion} from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import {COMPANY} from '../data/covidro';
import {GlassButton, GlassLinkButton} from '../components/ui/GlassButton';
import {GlassCard} from '../components/ui/GlassCard';

export function ContactsPage() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError('Preencha o nome, contacto e mensagem para enviar.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="pt-28 pb-10">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GlassCard subtle standoffs className="p-7 sm:p-10 mb-8 max-w-4xl">
          <div>
            <p className="text-xs font-medium text-white/78 mb-3">Contactos</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
              Visite-nos no Tortosendo ou fale diretamente connosco
            </h1>
            <p className="mt-4 text-base text-white/84 leading-relaxed">
              {COMPANY.legalName} — atendimento técnico para particulares, obras e
              empresas na Covilhã e Beira Interior.
            </p>
          </div>
        </GlassCard>

        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <GlassCard standoffs className="p-6 sm:p-7">
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-white mt-0.5 shrink-0" />
                  <div>
                    <h2 className="text-sm font-semibold text-white">Morada</h2>
                    <p className="mt-1 text-sm text-white/82 leading-relaxed">
                      {COMPANY.street}
                      <br />
                      {COMPANY.postal}, {COMPANY.city}
                    </p>
                    <a
                      href={COMPANY.coordinates.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-white underline underline-offset-4 hover:text-white/80 transition-colors"
                    >
                      Abrir direções no mapa
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-white/20 pt-5">
                  <Phone className="h-5 w-5 text-white mt-0.5 shrink-0" />
                  <div>
                    <h2 className="text-sm font-semibold text-white">Telefone</h2>
                    <a
                      href={COMPANY.phoneHref}
                      className="mt-1 block font-mono text-lg text-white hover:text-white/80 transition-colors tabular-nums"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                    <p className="text-xs text-white/68 mt-0.5">
                      Chamada para a rede fixa nacional
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-white/20 pt-5">
                  <Clock className="h-5 w-5 text-white mt-0.5 shrink-0" />
                  <div className="w-full">
                    <h2 className="text-sm font-semibold text-white mb-2">
                      Horário de funcionamento
                    </h2>
                    <ul className="space-y-1.5 text-sm">
                      {COMPANY.hours.map((entry) => (
                        <li
                          key={entry.days}
                          className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4"
                        >
                          <span className="text-white/84">{entry.days}</span>
                          <span className="font-mono text-xs text-white/75 tabular-nums">
                            {entry.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2">
                  <GlassLinkButton
                    variant="primary"
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enviar mensagem no WhatsApp
                  </GlassLinkButton>
                </div>
              </div>
            </GlassCard>

            {/* Translucent Architectural Glass Map Card */}
            <GlassCard standoffs className="p-0 flex-1 min-h-[210px]">
              <svg
                viewBox="0 0 600 280"
                className="h-full w-full block"
                role="img"
                aria-label="Localização esquemática da COVIDRO na Zona Industrial do Tortosendo"
              >
                <defs>
                  <pattern
                    id="mapGlassGrid"
                    width="36"
                    height="36"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 36 0 L 0 0 0 36"
                      fill="none"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="600" height="280" fill="rgba(24,38,54,0.28)" />
                <rect width="600" height="280" fill="url(#mapGlassGrid)" />
                <path
                  d="M -20 190 Q 150 155 290 140 T 620 95"
                  fill="none"
                  stroke="rgba(255,255,255,0.34)"
                  strokeWidth="6"
                />
                <path
                  d="M 140 -10 L 180 120 L 235 290"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="3"
                />
                <path
                  d="M 360 -10 L 330 140 L 385 290"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="3"
                />
                <path
                  d="M 225 148 L 345 140"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="3.5"
                />
                <circle
                  cx="300"
                  cy="142"
                  r="32"
                  fill="rgba(255,255,255,0.16)"
                />
                <circle
                  cx="300"
                  cy="142"
                  r="13"
                  fill="rgba(255,255,255,0.28)"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <circle cx="300" cy="142" r="4.5" fill="#ffffff" />
                <text
                  x="300"
                  y="196"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="13"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="600"
                >
                  COVIDRO · Lote 121
                </text>
                <text
                  x="300"
                  y="216"
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.75)"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  40.2367° N · 7.5236° W
                </text>
              </svg>
            </GlassCard>
          </div>

          {/* Direct Message Form */}
          <GlassCard standoffs className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            {sent ? (
              <motion.div
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                className="py-10"
              >
                <CheckCircle2 className="h-10 w-10 text-white mb-4" />
                <h2 className="font-display text-2xl font-semibold text-white">
                  Mensagem preparada
                </h2>
                <p className="mt-3 text-sm sm:text-base text-white/84 leading-relaxed max-w-lg">
                  Obrigado, {name}. Para contacto imediato com a nossa equipa
                  no Tortosendo, pode ligar para{' '}
                  <span className="font-mono text-white">
                    {COMPANY.phoneDisplay}
                  </span>{' '}
                  ou seguir diretamente para o WhatsApp.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <GlassLinkButton
                    variant="primary"
                    href={`https://wa.me/351275332556?text=${encodeURIComponent(`Olá COVIDRO, o meu nome é ${name} (${contact}).\n\n${message}`)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Continuar no WhatsApp
                  </GlassLinkButton>
                  <GlassButton
                    variant="secondary"
                    onClick={() => {
                      setSent(false);
                      setMessage('');
                    }}
                  >
                    Escrever outra mensagem
                  </GlassButton>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-white">
                    Envie-nos uma mensagem
                  </h2>
                  <p className="mt-1.5 text-sm text-white/78">
                    Dúvidas sobre stock, medidas, prazos ou substituições.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 pt-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-white/82 mb-2"
                    >
                      Nome *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="O seu nome"
                      className="glass-input rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-info"
                      className="block text-xs font-medium text-white/82 mb-2"
                    >
                      Telefone ou Email *
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="910 000 000 ou email"
                      className="glass-input rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block text-xs font-medium text-white/82 mb-2"
                  >
                    Mensagem *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Em que podemos ajudar?"
                    className="glass-input rounded-xl px-4 py-3 text-sm resize-y"
                  />
                </div>

                {error && <p className="text-xs text-amber-100">{error}</p>}

                <div className="pt-1">
                  <GlassButton type="submit" size="lg" variant="primary">
                    <Send className="h-4 w-4" />
                    Enviar Mensagem
                  </GlassButton>
                </div>
              </form>
            )}
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
