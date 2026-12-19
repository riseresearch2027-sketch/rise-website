import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { RiseWatermark } from './RiseLogo';
import { MaskReveal, ScrollReveal } from './MotionPrimitives';
import { useLanguage } from '../context/LanguageContext';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  breadcrumb,
}) => {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden border-b border-[#EAE5DE] bg-[#FDF8F6]">
      <RiseWatermark
        stroke="#E87328"
        className="pointer-events-none absolute -right-10 -top-8 h-64 w-64 opacity-[0.12]"
      />
      <div className="rise-container relative py-12 sm:py-14">
        <ScrollReveal onMount y={12}>
          <div className="mb-3 flex items-center gap-1.5 text-[12px] font-medium text-[#6B6560]">
            <Link to="/" className="hover:text-[#E85404]">
              {t.nav.home}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#A8A099]" />
            <span className="text-[#141214]">{breadcrumb}</span>
          </div>
          <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#E85404]">
            {eyebrow}
          </p>
        </ScrollReveal>
        <h1 className="mt-2.5 max-w-4xl text-[32px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#111111] sm:text-[42px]">
          <MaskReveal onMount delay={0.08}>
            {title}
          </MaskReveal>
        </h1>
        <ScrollReveal onMount delay={0.18} y={16}>
          <p className="mt-3.5 max-w-3xl text-[15px] leading-[1.65] text-[#4A4542]">
            {description}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
};
