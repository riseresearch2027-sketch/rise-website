import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

export const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();
  const isContact = pathname.endsWith('/contact');

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className={`fixed right-3 z-30 h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DFD0B2] bg-white/95 text-[#0B1D3A] shadow-md backdrop-blur-sm transition-all duration-150 hover:border-[#0B1D3A] hover:bg-[#0B1D3A] hover:text-[#CFA962] sm:right-5 sm:h-10 sm:w-10 lg:bottom-[86px] ${
        isContact ? 'bottom-[130px] hidden sm:inline-flex' : 'bottom-[130px] inline-flex'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
};
