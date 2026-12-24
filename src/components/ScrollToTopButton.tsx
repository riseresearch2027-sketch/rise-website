import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

export const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();
  const isHideBarRoute = /\/(contact|fellowship|careers)$/.test(pathname);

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
      className={`fixed right-3 z-30 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#DFD0B2] bg-white/95 text-[#0B1D3A] shadow-md backdrop-blur-sm transition-all duration-150 hover:border-[#0B1D3A] hover:bg-[#0B1D3A] hover:text-[#CFA962] sm:right-5 lg:bottom-6 ${
        isHideBarRoute ? 'bottom-5' : 'bottom-[74px]'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
};
