import React, { Component, Suspense, lazy, useEffect, useState, type ErrorInfo, type ReactNode } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { SmoothScrollProvider, useSmoothScroll } from './components/SmoothScrollProvider';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { GoldScrollRail } from './components/MotionPrimitives';
import { IntroSplash } from './components/IntroSplash';
import { PageSeo } from './components/PageSeo';

// Retry wrapper for dynamic imports so stale tabs after a Vercel deploy seamlessly reload once instead of blank-screening
function lazyWithRetry<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    try {
      return await factory();
    } catch (err) {
      const key = 'rise-chunk-reload-ts';
      try {
        const last = Number(sessionStorage.getItem(key) || '0');
        if (Date.now() - last > 10_000) {
          sessionStorage.setItem(key, String(Date.now()));
          window.location.reload();
          return await new Promise<{ default: T }>(() => {});
        }
      } catch {
        // ignore storage errors
      }
      throw err;
    }
  });
}

class RouteErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error handled gracefully with reload UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-6 py-16 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#EE3A21]">
            Page Updated
          </p>
          <h2 className="mt-2 text-[22px] font-bold text-[#0B1D3A]">
            A newer version of this page is available
          </h2>
          <p className="mt-2 max-w-md text-[14px] text-[#5D6675]">
            Please tap below to refresh and load the latest version cleanly.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 cursor-pointer rounded-lg bg-[#0B1D3A] px-6 py-3 text-[13.5px] font-bold text-white hover:bg-[#142C52]"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Code-split every route for snappy initial load (auto-recovers on deploy chunk updates)
const HomePage = lazyWithRetry(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const AboutPage = lazyWithRetry(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazyWithRetry(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const TrackRecordPage = lazyWithRetry(() => import('./pages/TrackRecordPage').then((m) => ({ default: m.TrackRecordPage })));
const VerificationPage = lazyWithRetry(() => import('./pages/VerificationPage').then((m) => ({ default: m.VerificationPage })));
const ApplyPage = lazyWithRetry(() => import('./pages/ApplyPage').then((m) => ({ default: m.ApplyPage })));
const MediaPage = lazyWithRetry(() => import('./pages/MediaPage').then((m) => ({ default: m.MediaPage })));
const TeamPage = lazyWithRetry(() => import('./pages/TeamPage').then((m) => ({ default: m.TeamPage })));
const ContactPage = lazyWithRetry(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const FaqPage = lazyWithRetry(() => import('./pages/FaqPage').then((m) => ({ default: m.FaqPage })));
const LegalPage = lazyWithRetry(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));

const RouteScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  const { scrollToTopInstant, scrollToElement } = useSmoothScroll();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => scrollToElement(id), 120);
      return () => clearTimeout(timer);
    }
    scrollToTopInstant();
  }, [pathname, hash]);

  return null;
};

const PageFallback: React.FC = () => (
  <div className="flex min-h-[50vh] items-center justify-center bg-white">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#E2E5EC] border-t-[#0B1D3A]" />
  </div>
);

const MobileBriefingBar: React.FC = () => {
  const { t, localePath } = useLanguage();
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  if (/\/(contact|fellowship|careers)$/.test(pathname)) return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-[#FF6A00]/35 bg-[#0C0F14]/96 px-4 py-2.5 backdrop-blur-md transition-all duration-300 lg:hidden ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-full opacity-0'
      }`}
    >
      <Link
        to={localePath('/contact')}
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#FF6A00] to-[#F36B13] px-4 py-2.5 text-[13.5px] font-bold text-white shadow-md"
      >
        <span>{t.nav.requestBriefingFull}</span>
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </div>
  );
};

const LocaleRouteTree: React.FC = () => (
  <Routes>
    <Route index element={<HomePage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="founder" element={<Navigate to="../about#founder" replace />} />
    <Route path="services" element={<ServicesPage />} />
    <Route path="process" element={<Navigate to="../services" replace />} />
    <Route path="track-record" element={<TrackRecordPage />} />
    <Route path="case-studies" element={<Navigate to="../track-record#case-studies" replace />} />
    <Route path="verification" element={<VerificationPage />} />
    <Route path="insights" element={<Navigate to="../services#insights" replace />} />
    <Route path="why-rise" element={<Navigate to="../about" replace />} />
    <Route path="media" element={<MediaPage />} />
    <Route path="team" element={<TeamPage />} />
    <Route path="fellowship" element={<ApplyPage key="fellowship" kind="fellowship" />} />
    <Route path="careers" element={<ApplyPage key="careers" kind="careers" />} />
    <Route path="contact" element={<ContactPage />} />
    <Route path="faq" element={<FaqPage />} />
    <Route path="privacy" element={<LegalPage kind="privacy" />} />
    <Route path="disclaimer" element={<LegalPage kind="disclaimer" />} />
    <Route path="terms" element={<LegalPage kind="terms" />} />
    <Route path="accessibility" element={<LegalPage kind="accessibility" />} />
    <Route path="*" element={<Navigate to="." replace />} />
  </Routes>
);

const AppShell: React.FC = () => (
  <div className="flex min-h-screen flex-col bg-white pb-14 text-[#121821] lg:pb-0">
    <Header />
    <main className="flex-1">
      <RouteErrorBoundary>
        <Suspense fallback={<PageFallback />}>
          <Routes>
          <Route path="/" element={<Navigate to="/en" replace />} />
          <Route path="/en/*" element={<LocaleRouteTree />} />
          <Route path="/te/*" element={<LocaleRouteTree />} />

          {/* Legacy route redirects from earlier website structure */}
          <Route path="/about" element={<Navigate to="/en/about" replace />} />
          <Route path="/founder" element={<Navigate to="/en/about#founder" replace />} />
          <Route path="/work" element={<Navigate to="/en/services" replace />} />
          <Route path="/services" element={<Navigate to="/en/services" replace />} />
          <Route path="/process" element={<Navigate to="/en/services" replace />} />
          <Route path="/research" element={<Navigate to="/en/services#insights" replace />} />
          <Route path="/insights" element={<Navigate to="/en/services#insights" replace />} />
          <Route path="/track-record" element={<Navigate to="/en/track-record" replace />} />
          <Route path="/case-studies" element={<Navigate to="/en/track-record#case-studies" replace />} />
          <Route path="/verification" element={<Navigate to="/en/verification" replace />} />
          <Route path="/why-rise" element={<Navigate to="/en/about" replace />} />
          <Route path="/newsroom" element={<Navigate to="/en/media" replace />} />
          <Route path="/media" element={<Navigate to="/en/media" replace />} />
          <Route path="/regions" element={<Navigate to="/en/track-record" replace />} />
          <Route path="/get-involved" element={<Navigate to="/en/contact" replace />} />
          <Route path="/contact" element={<Navigate to="/en/contact" replace />} />
          <Route path="/team" element={<Navigate to="/en/team" replace />} />
          <Route path="/fellowship" element={<Navigate to="/en/fellowship" replace />} />
          <Route path="/careers" element={<Navigate to="/en/careers" replace />} />
          <Route path="/faq" element={<Navigate to="/en/faq" replace />} />
          <Route path="/privacy" element={<Navigate to="/en/privacy" replace />} />
          <Route path="/disclaimer" element={<Navigate to="/en/disclaimer" replace />} />
          <Route path="/accessibility" element={<Navigate to="/en/accessibility" replace />} />
          <Route path="*" element={<Navigate to="/en" replace />} />
          </Routes>
        </Suspense>
      </RouteErrorBoundary>
    </main>
    <Footer />
    <GoldScrollRail />
    <ScrollToTopButton />
    <FloatingWhatsAppButton />
    <MobileBriefingBar />
  </div>
);

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AccessibilityProvider>
        <SmoothScrollProvider>
          <BrowserRouter>
            <LanguageProvider>
              <PageSeo />
              <RouteScrollManager />
              <IntroSplash />
              <AppShell />
            </LanguageProvider>
          </BrowserRouter>
        </SmoothScrollProvider>
      </AccessibilityProvider>
    </MotionConfig>
  );
}

export default App;
