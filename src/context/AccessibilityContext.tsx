import React, { createContext, useContext, useEffect, useState } from 'react';

interface AccessibilityContextValue {
  fontScale: number;
  highContrast: boolean;
  decreaseFont: () => void;
  resetFont: () => void;
  increaseFont: () => void;
  toggleContrast: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(undefined);

const SCALE_KEY = 'rise_font_scale';
const CONTRAST_KEY = 'rise_high_contrast';
const MIN_SCALE = 90;
const MAX_SCALE = 120;
const STEP = 10;

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fontScale, setFontScale] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(SCALE_KEY));
      if (saved >= MIN_SCALE && saved <= MAX_SCALE) return saved;
    } catch {
      // ignore storage errors
    }
    return 100;
  });

  const [highContrast, setHighContrast] = useState<boolean>(() => {
    try {
      return localStorage.getItem(CONTRAST_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontScale}%`;
    try {
      localStorage.setItem(SCALE_KEY, String(fontScale));
    } catch {
      // ignore
    }
  }, [fontScale]);

  useEffect(() => {
    document.documentElement.classList.toggle('rise-high-contrast', highContrast);
    try {
      localStorage.setItem(CONTRAST_KEY, highContrast ? '1' : '0');
    } catch {
      // ignore
    }
  }, [highContrast]);

  return (
    <AccessibilityContext.Provider
      value={{
        fontScale,
        highContrast,
        decreaseFont: () => setFontScale((s) => Math.max(MIN_SCALE, s - STEP)),
        resetFont: () => setFontScale(100),
        increaseFont: () => setFontScale((s) => Math.min(MAX_SCALE, s + STEP)),
        toggleContrast: () => setHighContrast((c) => !c),
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export function useAccessibility(): AccessibilityContextValue {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error('useAccessibility must be used within AccessibilityProvider');
  return ctx;
}
