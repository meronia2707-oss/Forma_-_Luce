import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileBar from './components/MobileBar';
import IntroAnimation from './components/IntroAnimation';
import { useLenis } from './hooks/useLenis';
import Home from './pages/Home';
import Servizi from './pages/Servizi';
import Contatti from './pages/Contatti';
import Preventivo from './pages/Preventivo';
import Privacy from './pages/Privacy';
import Termini from './pages/Termini';
import CookiePolicy from './pages/CookiePolicy';
import NotFound from './pages/NotFound';
import CookieBanner from './components/CookieBanner';
import { 
  coverPanel, 
  revealPanel, 
  initTitles, 
  initBeforeAfter, 
  initButtons, 
  initPreloader 
} from './effects/effects';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function App() {
  useLenis();

  const [currentPath, setCurrentPath] = useState(() => {
    return window.location.pathname || '/';
  });

  // Aggiornamento SEO (Title & Description) al cambio rotta
  useEffect(() => {
    const metaTitles = {
      '/': 'Forma & Luce | Cartongesso d\'Arredo, Gole LED & Impianti Elettrici',
      '/lavori': 'Lavori Realizzati | Forma & Luce - Cartongesso e Impianti Elettrici',
      '/servizi': 'Servizi e Opere | Cartongesso d\'Arredo & Impianti Elettrici - Forma & Luce',
      '/contatti': 'Contatti & Preventivi | Forma & Luce - Monza, Brianza e Milano',
      '/preventivo': 'Richiesta Preventivo | Forma & Luce - Cartongesso e Impianti Elettrici',
      '/privacy': 'Informativa sulla Privacy | Forma & Luce',
      '/cookie': 'Cookie Policy | Gestione Consenso & Trasparenza - Forma & Luce',
      '/termini': 'Termini e Condizioni di Utilizzo | Forma & Luce',
    };

    const metaDescriptions = {
      '/': 'Cartongesso d\'arredo, velette, gole LED a scomparsa e impianti elettrici civili certificati tra Monza, Brianza e Milano. Unico referente per struttura e luce.',
      '/lavori': 'Fotografie di cantieri reali realizzati tra Monza, Brianza e Milano: pareti in pietra naturale, sottotetti sagomati, gole LED e tagli di luce.',
      '/servizi': 'Controsoffitti, velette, gole luminose e impianti elettrici a norma. Un unico artigiano per cartongesso e allacciamenti certificati.',
      '/contatti': 'Richiedi un sopralluogo tecnico o preventivo gratuito a Monza, Lesmo, Vimercate e Milano. Contatto diretto telefonico e WhatsApp.',
      '/preventivo': 'Compila la richiesta di preventivo guidata per opere in cartongesso, velette LED e impianti elettrici certificati tra Monza, Brianza e Milano.',
      '/privacy': 'Informativa sul trattamento dei dati personali del sito web Forma & Luce ai sensi del Regolamento UE 2016/679 (GDPR).',
      '/cookie': 'Informativa estesa sui cookie e strumenti di archiviazione tecnica ai sensi delle Linee Guida del Garante Privacy del 10 giugno 2021.',
      '/termini': 'Termini e condizioni generali di navigazione, consultazione preventivi e tutela del copyright per il sito Forma & Luce.',
    };

    const title = metaTitles[currentPath] || 'Forma & Luce | Cartongesso d\'Arredo';
    const description = metaDescriptions[currentPath] || metaDescriptions['/'];

    document.title = title;

    let metaDescEl = document.querySelector('meta[name="description"]');
    if (metaDescEl) {
      metaDescEl.setAttribute('content', description);
    }
  }, [currentPath]);

  // Gestione avvio preloader e inizializzazione effetti iniziali
  useEffect(() => {
    initButtons();
    initPreloader().then(() => {
      initTitles();
      initBeforeAfter();
      ScrollTrigger.refresh();
    });
  }, []);

  // Re-inizializzazione effetti dopo cambio pagina
  useEffect(() => {
    // Esegui dopo il rendering DOM
    const timer = setTimeout(() => {
      initButtons();
      initTitles();
      initBeforeAfter();
      ScrollTrigger.refresh();
    }, 50);

    return () => clearTimeout(timer);
  }, [currentPath]);

  // Gestione navigazione con transizione a pannello (Effetto 13)
  useEffect(() => {
    const handleNavigate = async (event) => {
      const { to, label } = event.detail;
      if (to === currentPath) return;

      // 1. Chiudi il pannello verso l'alto con il testo della pagina
      await coverPanel(label || 'Caricamento');

      // 2. Cambia rotta e aggiorna cronologia browser
      window.history.pushState({}, '', to);
      setCurrentPath(to);
      window.scrollTo({ top: 0, behavior: 'instant' });

      // 3. Scopri la nuova pagina
      await revealPanel();
    };

    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('app:navigate', handleNavigate);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('app:navigate', handleNavigate);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [currentPath]);

  // Selezione della pagina attiva
  const renderPage = () => {
    switch (currentPath) {
      case '/':
      case '/index.html':
      case '/lavori':
        return <Home />;
      case '/servizi':
        return <Servizi />;
      case '/contatti':
        return <Contatti />;
      case '/preventivo':
        return <Preventivo />;
      case '/privacy':
        return <Privacy />;
      case '/cookie':
        return <CookiePolicy />;
      case '/termini':
        return <Termini />;
      default:
        return <NotFound />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f3f0] text-[#141414]">
      <IntroAnimation onComplete={() => { initTitles(); ScrollTrigger.refresh(); }} />
      <Header currentPath={currentPath} />
      
      <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
        {renderPage()}
      </main>

      <Footer />
      <MobileBar />
      <CookieBanner />
    </div>
  );
}
