import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { SmoothScrollProvider, useSmoothScroll } from './components/SmoothScrollProvider';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { WorkPage } from './pages/WorkPage';
import { ResearchPage } from './pages/ResearchPage';
import { NewsroomPage } from './pages/NewsroomPage';
import { MediaPage } from './pages/MediaPage';
import { RegionsPage } from './pages/RegionsPage';
import { ContactPage } from './pages/ContactPage';
import { GetInvolvedPage } from './pages/GetInvolvedPage';
import { FaqPage } from './pages/FaqPage';
import { LegalPage } from './pages/LegalPage';

const ScrollToTop: React.FC = () => {
  const { pathname, search, hash } = useLocation();
  const { scrollToTopInstant, scrollToElement } = useSmoothScroll();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      window.setTimeout(() => scrollToElement(id), 40);
      return;
    }
    scrollToTopInstant();
  }, [pathname, search, hash, scrollToTopInstant, scrollToElement]);

  return null;
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <AccessibilityProvider>
        <LanguageProvider>
          <SmoothScrollProvider>
            <BrowserRouter>
              <ScrollToTop />
              <div className="flex min-h-screen flex-col bg-white text-[#141214]">
                <Header />
                <main className="flex-1">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/work" element={<WorkPage />} />
                    <Route path="/research" element={<ResearchPage />} />
                    <Route path="/newsroom" element={<NewsroomPage />} />
                    <Route path="/media" element={<MediaPage />} />
                    <Route path="/regions" element={<RegionsPage />} />
                    <Route path="/get-involved" element={<GetInvolvedPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/faq" element={<FaqPage />} />
                    <Route path="/privacy" element={<LegalPage kind="privacy" />} />
                    <Route path="/terms" element={<LegalPage kind="terms" />} />
                    <Route path="/accessibility" element={<LegalPage kind="accessibility" />} />
                    <Route path="*" element={<HomePage />} />
                  </Routes>
                </main>
                <Footer />
                <ScrollToTopButton />
              </div>
            </BrowserRouter>
          </SmoothScrollProvider>
        </LanguageProvider>
      </AccessibilityProvider>
    </MotionConfig>
  );
};

export default App;
