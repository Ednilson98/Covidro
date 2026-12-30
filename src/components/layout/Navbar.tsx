import {AnimatePresence, motion} from 'framer-motion';
import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {COMPANY, type PageId} from '../../data/covidro';
import {BrandMark} from '../ui/BrandMark';
import {GlassButton} from '../ui/GlassButton';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: {id: PageId; label: string}[] = [
  {id: 'home', label: 'Início'},
  {id: 'solucoes', label: 'Soluções'},
  {id: 'portfolio', label: 'Portfólio'},
  {id: 'sobre', label: 'Sobre Nós'},
  {id: 'contactos', label: 'Contactos'},
];

export function Navbar({activePage, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelect = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3.5 pointer-events-none">
      <div
        className={`pointer-events-auto glass-glint mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 rounded-2xl px-5 sm:px-6 transition-all duration-200 ${
          scrolled ? 'glass-nav-scrolled' : 'glass-nav-float'
        }`}
      >
        {/* Zone 1: Official logo emblem + ExtraBold wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          aria-label={`${COMPANY.brand} — Ir para o início`}
          className="relative z-10 inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <BrandMark size="sm" />
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="relative z-10 hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSelect(link.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  isActive
                    ? 'text-white'
                    : 'text-white/78 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="covidro-nav-underline"
                    transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
                    className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-white shadow-[0_0_10px_rgba(88,170,246,0.9)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="relative z-10 flex items-center gap-3 shrink-0">
          <GlassButton
            size="sm"
            variant="primary"
            onClick={() => handleSelect('orcamento')}
            className="hidden sm:inline-flex"
          >
            Pedir Orçamento
          </GlassButton>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/40 bg-white/15 text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="pointer-events-auto glass-modal mx-auto mt-2 max-w-7xl md:hidden rounded-2xl px-4 pb-5 pt-3"
          >
            <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleSelect(link.id)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="mt-3 pt-3 border-t border-white/20">
              <GlassButton
                size="md"
                variant="primary"
                onClick={() => handleSelect('orcamento')}
                className="w-full"
              >
                Pedir Orçamento
              </GlassButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
