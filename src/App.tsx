import {AnimatePresence, motion, MotionConfig} from 'framer-motion';
import {useEffect, useState} from 'react';
import {Footer} from './components/layout/Footer';
import {Navbar} from './components/layout/Navbar';
import type {PageId} from './data/covidro';
import {AboutPage} from './pages/AboutPage';
import {ContactsPage} from './pages/ContactsPage';
import {HomePage} from './pages/HomePage';
import {PortfolioPage} from './pages/PortfolioPage';
import {QuotePage} from './pages/QuotePage';
import {SolutionsPage} from './pages/SolutionsPage';

const VALID_PAGES: PageId[] = [
  'home',
  'sobre',
  'solucoes',
  'portfolio',
  'orcamento',
  'contactos',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '').trim() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [routeContext, setRouteContext] = useState<string | undefined>(
    undefined,
  );

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '').trim() as PageId;
      if (VALID_PAGES.includes(hash)) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, context?: string) => {
    setRouteContext(context);
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.replaceState(null, '', page === 'home' ? '#' : `#${page}`);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate flex min-h-screen flex-col text-white">
        {/* Continuous full-viewport architectural background (z-0 above html/body background) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div
            className="absolute inset-0 scale-[1.06]"
            style={{
              backgroundImage:
                'url("/assets/aistudio/642c9d09678a44279934bdca7b537ff1_50e163b3.jpg")',
              backgroundSize: 'cover',
              backgroundPosition: 'center 58%',
              backgroundRepeat: 'no-repeat',
              filter: 'saturate(0.76) contrast(1.06) brightness(0.82) blur(4px)',
            }}
          />
          {/* Deep cobalt-slate darkening veil matching the COVIDRO brand blue while keeping white text crisp */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(155deg, rgba(10, 26, 48, 0.56) 0%, rgba(16, 42, 74, 0.36) 48%, rgba(8, 22, 42, 0.62) 100%)',
            }}
          />
        </div>

        <Navbar activePage={activePage} onNavigate={handleNavigate} />

        <main className="relative z-10 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            >
              {activePage === 'home' && (
                <HomePage onNavigate={handleNavigate} />
              )}
              {activePage === 'sobre' && (
                <AboutPage onNavigate={handleNavigate} />
              )}
              {activePage === 'solucoes' && (
                <SolutionsPage
                  initialServiceId={routeContext}
                  onNavigate={handleNavigate}
                />
              )}
              {activePage === 'portfolio' && (
                <PortfolioPage
                  initialProjectId={routeContext}
                  onNavigate={handleNavigate}
                />
              )}
              {activePage === 'orcamento' && (
                <QuotePage initialTopic={routeContext} />
              )}
              {activePage === 'contactos' && <ContactsPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <div className="relative z-10">
          <Footer onNavigate={handleNavigate} />
        </div>
      </div>
    </MotionConfig>
  );
}
