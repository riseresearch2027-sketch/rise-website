import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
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
      className="fixed bottom-14 right-5 z-30 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5D3C4] bg-white/95 text-[#E85404] shadow-md backdrop-blur-sm transition-all duration-150 hover:border-[#E85404] hover:bg-[#E85404] hover:text-white"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
};
