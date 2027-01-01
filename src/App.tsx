import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AudioProvider } from './context/AudioContext';
import { demoContent } from './data/demoContent';
import { loadSiteContent } from './lib/sanity';
import { getQueryParam, parsePathname, ParsedRoute } from './lib/router';
import { updateDocumentSeo } from './lib/seo';
import { getUiCopy } from './data/uiCopy';
import { SiteContent } from './types/content';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingAudioDock } from './components/FloatingAudioDock';
import { HomePage } from './pages/HomePage';
import { StudioPage } from './pages/StudioPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { WorkDetailPage } from './pages/WorkDetailPage';
import { ArtistsPage } from './pages/ArtistsPage';
import { ArtistDetailPage } from './pages/ArtistDetailPage';
import { JournalPage } from './pages/JournalPage';
import { JournalDetailPage } from './pages/JournalDetailPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { NotFoundPage } from './pages/NotFoundPage';

const SanityStudioPage = lazy(() => import('./pages/SanityStudioPage'));

function readCurrentRoute(): ParsedRoute {
  return parsePathname(
    window.location.pathname,
    window.location.search,
    window.location.hash,
  );
}

export default function App() {
  const [content, setContent] = useState<SiteContent>(demoContent);
  const [routeState, setRouteState] = useState<ParsedRoute>(() => readCurrentRoute());
  const [heroComplete, setHeroComplete] = useState<boolean>(false);

  // Fetch published Sanity content when Cloudflare VITE_SANITY_* env vars are configured.
  useEffect(() => {
    let active = true;
    loadSiteContent().then((loaded) => {
      if (active) setContent(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  // Listen for browser back/forward navigation.
  useEffect(() => {
    const onPopState = () => {
      setRouteState(readCurrentRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update <html lang>, <title>, meta description, OG, canonical, hreflang, and JSON-LD.
  useEffect(() => {
    updateDocumentSeo(routeState, content);
  }, [routeState, content]);

  const handleHeroCompleteChange = useCallback((isComplete: boolean) => {
    setHeroComplete(isComplete);
  }, []);

  const navigate = useCallback((to: string) => {
    const [pathWithSearch, hashPart] = to.split('#');
    const [pathname, searchPart] = (pathWithSearch || '/').split('?');
    const search = searchPart ? `?${searchPart}` : '';
    const hash = hashPart ? `#${hashPart}` : '';
    const targetUrl = `${pathname || '/'}${search}${hash}`;

    if (window.location.pathname + window.location.search + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }

    setRouteState(parsePathname(pathname || '/', search, hash));

    if (hashPart) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0 });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const initialServiceSlug = getQueryParam(routeState.search, 'service');

  const renderPage = () => {
    switch (routeState.route) {
      case 'home':
        return (
          <HomePage
            content={content}
            locale={routeState.locale}
            onNavigate={navigate}
            onHeroCompleteChange={handleHeroCompleteChange}
          />
        );
      case 'studio':
        return (
          <StudioPage content={content} locale={routeState.locale} onNavigate={navigate} />
        );
      case 'services':
        return (
          <ServicesPage content={content} locale={routeState.locale} onNavigate={navigate} />
        );
      case 'work':
        return (
          <WorkPage content={content} locale={routeState.locale} onNavigate={navigate} />
        );
      case 'work-detail':
        return (
          <WorkDetailPage
            content={content}
            locale={routeState.locale}
            slug={routeState.slug || ''}
            onNavigate={navigate}
          />
        );
      case 'artists':
        return (
          <ArtistsPage content={content} locale={routeState.locale} onNavigate={navigate} />
        );
      case 'artist-detail':
        return (
          <ArtistDetailPage
            content={content}
            locale={routeState.locale}
            slug={routeState.slug || ''}
            onNavigate={navigate}
          />
        );
      case 'journal':
        return (
          <JournalPage content={content} locale={routeState.locale} onNavigate={navigate} />
        );
      case 'journal-detail':
        return (
          <JournalDetailPage
            content={content}
            locale={routeState.locale}
            slug={routeState.slug || ''}
            onNavigate={navigate}
          />
        );
      case 'contact':
        return (
          <ContactPage
            content={content}
            locale={routeState.locale}
            initialServiceSlug={initialServiceSlug}
            onNavigate={navigate}
          />
        );
      case 'privacy':
        return (
          <PrivacyPage content={content} locale={routeState.locale} onNavigate={navigate} />
        );
      default:
        return <NotFoundPage locale={routeState.locale} onNavigate={navigate} />;
    }
  };

  const ui = getUiCopy(routeState.locale);

  if (routeState.route === 'cms-studio') {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#07080b] text-[#f3f1ed] flex items-center justify-center text-sm text-[#a4a8b6]">
            {ui.loadingCms}
          </div>
        }
      >
        <SanityStudioPage onNavigate={navigate} />
      </Suspense>
    );
  }

  return (
    <AudioProvider>
      <div className="min-h-screen flex flex-col bg-[#07080b] text-[#f3f1ed]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#e89d3c] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#07080b]"
        >
          {ui.skipToContent}
        </a>

        <Header
          content={content}
          locale={routeState.locale}
          activeRoute={routeState.route}
          currentBasePath={routeState.basePath}
          transparent={routeState.route === 'home' && !heroComplete}
          onNavigate={navigate}
        />

        <main id="main-content" className="flex-1">
          {renderPage()}
        </main>

        <Footer content={content} locale={routeState.locale} onNavigate={navigate} />
        <FloatingAudioDock locale={routeState.locale} />
      </div>
    </AudioProvider>
  );
}
