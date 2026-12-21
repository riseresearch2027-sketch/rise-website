import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { MaskReveal, ScrollReveal } from './MotionPrimitives';
import { useLanguage } from '../context/LanguageContext';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  ctaLabel?: string;
  ctaTo?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  breadcrumb,
  ctaLabel,
  ctaTo,
}) => {
  const { t, localePath } = useLanguage();

  return (
    <section className="rise-navy-grid relative overflow-hidden border-b border-[#1F3B68] bg-[#0B1D3A] py-14 text-white lg:py-20">
      {/* Subtle diagonal gold hairline accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-full w-96 -skew-x-12 bg-gradient-to-b from-[#CFA962]/10 to-transparent"
      />

      <div className="rise-container relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center gap-1.5 text-[12px] font-medium text-white/65"
            >
              <Link to={localePath('/')} className="hover:text-[#E5CB92]">
                {t.nav.home}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#CFA962]" />
              <span className="text-[#E5CB92]">{breadcrumb}</span>
            </nav>

            <ScrollReveal onMount y={10}>
              <p className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#CFA962]">
                <span className="h-[2px] w-6 bg-[#CFA962]" />
                {eyebrow}
              </p>
            </ScrollReveal>

            <h1 className="mt-3 text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[44px] lg:text-[50px]">
              <MaskReveal onMount delay={0.05}>
                {title}
              </MaskReveal>
            </h1>

            <ScrollReveal onMount delay={0.14} y={14}>
              <p className="mt-4 max-w-2xl text-[16px] leading-[1.68] text-white/80 sm:text-[17px]">
                {description}
              </p>
            </ScrollReveal>
          </div>

          {ctaLabel && ctaTo && (
            <ScrollReveal onMount delay={0.18} y={12} className="shrink-0">
              <Link
                to={localePath(ctaTo)}
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#B8924A] px-5 py-3 text-[13.5px] font-bold text-[#081428] shadow-md transition-colors hover:bg-[#CFA962]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  );
};
