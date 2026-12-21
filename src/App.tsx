import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { SmoothScrollProvider, useSmoothScroll } from './components/SmoothScrollProvider';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { GoldScrollRail } from './components/MotionPrimitives';
import { IntroSplash } from './components/IntroSplash';

// Code-split every route for snappy initial load
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const FounderPage = lazy(() => import('./pages/FounderPage').then((m) => ({ default: m.FounderPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const ProcessPage = lazy(() => import('./pages/ProcessPage').then((m) => ({ default: m.ProcessPage })));
const TrackRecordPage = lazy(() => import('./pages/TrackRecordPage').then((m) => ({ default: m.TrackRecordPage })));
const CaseStudiesPage = lazy(() => import('./pages/CaseStudiesPage').then((m) => ({ default: m.CaseStudiesPage })));
const VerificationPage = lazy(() => import('./pages/VerificationPage').then((m) => ({ default: m.VerificationPage })));
const InsightsPage = lazy(() => import('./pages/InsightsPage').then((m) => ({ default: m.InsightsPage })));
const WhyRisePage = lazy(() => import('./pages/WhyRisePage').then((m) => ({ default: m.WhyRisePage })));
const MediaPage = lazy(() => import('./pages/MediaPage').then((m) => ({ default: m.MediaPage })));
const TeamPage = lazy(() => import('./pages/TeamPage').then((m) => ({ default: m.TeamPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const FaqPage = lazy(() => import('./pages/FaqPage').then((m) => ({ default: m.FaqPage })));
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));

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
  if (pathname.endsWith('/contact')) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#CFA962]/40 bg-[#0B1D3A]/96 px-4 py-2.5 backdrop-blur-md lg:hidden">
      <Link
        to={localePath('/contact')}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#B8924A] px-4 py-2.5 text-[13.5px] font-bold text-[#081428]"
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
    <Route path="founder" element={<FounderPage />} />
    <Route path="services" element={<ServicesPage />} />
    <Route path="process" element={<ProcessPage />} />
    <Route path="track-record" element={<TrackRecordPage />} />
    <Route path="case-studies" element={<CaseStudiesPage />} />
    <Route path="verification" element={<VerificationPage />} />
    <Route path="insights" element={<InsightsPage />} />
    <Route path="why-rise" element={<WhyRisePage />} />
    <Route path="media" element={<MediaPage />} />
    <Route path="team" element={<TeamPage />} />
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
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<Navigate to="/en" replace />} />
          <Route path="/en/*" element={<LocaleRouteTree />} />
          <Route path="/te/*" element={<LocaleRouteTree />} />

          {/* Legacy route redirects from earlier website structure */}
          <Route path="/about" element={<Navigate to="/en/about" replace />} />
          <Route path="/founder" element={<Navigate to="/en/founder" replace />} />
          <Route path="/work" element={<Navigate to="/en/services" replace />} />
          <Route path="/services" element={<Navigate to="/en/services" replace />} />
          <Route path="/process" element={<Navigate to="/en/process" replace />} />
          <Route path="/research" element={<Navigate to="/en/insights" replace />} />
          <Route path="/insights" element={<Navigate to="/en/insights" replace />} />
          <Route path="/track-record" element={<Navigate to="/en/track-record" replace />} />
          <Route path="/case-studies" element={<Navigate to="/en/case-studies" replace />} />
          <Route path="/verification" element={<Navigate to="/en/verification" replace />} />
          <Route path="/why-rise" element={<Navigate to="/en/why-rise" replace />} />
          <Route path="/newsroom" element={<Navigate to="/en/media" replace />} />
          <Route path="/media" element={<Navigate to="/en/media" replace />} />
          <Route path="/regions" element={<Navigate to="/en/track-record" replace />} />
          <Route path="/get-involved" element={<Navigate to="/en/contact" replace />} />
          <Route path="/contact" element={<Navigate to="/en/contact" replace />} />
          <Route path="/faq" element={<Navigate to="/en/faq" replace />} />
          <Route path="/privacy" element={<Navigate to="/en/privacy" replace />} />
          <Route path="/disclaimer" element={<Navigate to="/en/disclaimer" replace />} />
          <Route path="/accessibility" element={<Navigate to="/en/accessibility" replace />} />
          <Route path="*" element={<Navigate to="/en" replace />} />
        </Routes>
      </Suspense>
    </main>
    <Footer />
    <GoldScrollRail />
    <ScrollToTopButton />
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
