import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Compass,
  Map as MapIcon,
  MessageSquareText,
  Radio,
  UserCheck,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ScrollScaleFrame, SpotlightCard } from '../components/MotionPrimitives';
import { SERVICE_MODULES, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

const ICONS = [MapIcon, BarChart3, UserCheck, Compass, MessageSquareText, Radio];

export const ServicesPage: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const location = useLocation();
  const [selectedId, setSelectedId] = useState<string>('all');

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setSelectedId('all');
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    }
  }, [location.hash]);

  const visibleModules =
    selectedId === 'all'
      ? SERVICE_MODULES
      : SERVICE_MODULES.filter((m) => m.id === selectedId);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'సమగ్ర సేవా మాడ్యూళ్లు' : 'Advisory Services'}
        title={
          lang === 'te'
            ? 'ఆరు ఇంటిగ్రేటెడ్ రాజకీయ నిఘా సేవలు'
            : 'Six Integrated Service Modules'
        }
        description={
          lang === 'te'
            ? 'బేస్‌లైన్ GIS మ్యాపింగ్ నుండి రోజువారీ ఎన్నికల కమాండ్ సెంటర్ వరకు ప్రతి మాడ్యూల్ ప్రత్యేక డెలివరబుల్స్‌తో రూపొందించబడింది.'
            : 'Each advisory module combines empirical research, spatial analysis, and concrete client deliverables—deployable standalone or as a unified election-cycle engagement.'
        }
        breadcrumb={lang === 'te' ? 'సేవలు' : 'Services'}
        ctaLabel={lang === 'te' ? 'ప్రత్యేక బ్రీఫింగ్ కోరండి' : 'Request Scope Briefing'}
        ctaTo="/contact"
      />

      {/* Filter Bar */}
      <section className="sticky top-[104px] z-20 border-b border-[#E2E5EC] bg-white/95 py-4 backdrop-blur-md">
        <div className="rise-container">
          <div className="flex flex-wrap items-center gap-2" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === 'all'}
              onClick={() => setSelectedId('all')}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-[12.5px] font-semibold transition-colors ${
                selectedId === 'all'
                  ? 'border-[#0B1D3A] bg-[#0B1D3A] text-white'
                  : 'border-[#DCE1EA] bg-[#F7F6F3] text-[#3C434F] hover:border-[#B8924A]'
              }`}
            >
              {lang === 'te' ? 'అన్ని సేవలు (06)' : 'All Modules (06)'}
            </button>
            {SERVICE_MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={selectedId === mod.id}
                onClick={() => setSelectedId(mod.id)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                  selectedId === mod.id
                    ? 'border-[#0B1D3A] bg-[#0B1D3A] text-white'
                    : 'border-[#DCE1EA] bg-white text-[#3C434F] hover:border-[#B8924A]'
                }`}
              >
                <span className="mr-1.5 font-mono text-[11px] text-[#B8924A]">{mod.code}</span>
                {pick(mod.title, lang).split('&')[0].trim()}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stacked Module Details */}
      <section className="py-14 lg:py-20">
        <div className="rise-container space-y-8">
          {visibleModules.map((mod) => {
            const origIdx = SERVICE_MODULES.findIndex((x) => x.id === mod.id);
            const Icon = ICONS[origIdx] ?? MapIcon;

            return (
              <ScrollScaleFrame key={mod.id}>
                <SpotlightCard className="rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow">
                  <article
                    id={mod.id}
                    className="scroll-mt-44 overflow-hidden"
                  >
                  <div className="grid lg:grid-cols-12">
                    {/* Navy Header Column */}
                    <div className="rise-navy-grid flex flex-col justify-between bg-[#0B1D3A] p-7 text-white lg:col-span-4 lg:p-8">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#CFA962]/40 bg-[#CFA962]/15 text-[#E5CB92]">
                            <Icon className="h-6 w-6" />
                          </span>
                          <span className="font-mono text-[14px] font-bold text-[#CFA962]">
                            MODULE {mod.code}
                          </span>
                        </div>
                        <h2 className="mt-5 text-[23px] font-bold leading-snug text-white">
                          {pick(mod.title, lang)}
                        </h2>
                        <p className="mt-3 text-[14px] leading-relaxed text-white/75">
                          {pick(mod.shortDesc, lang)}
                        </p>
                      </div>

                      <div className="mt-8">
                        <Link
                          to={localePath(`/contact?scope=${mod.id}`)}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-[8px] bg-[#B8924A] px-5 py-3 text-[13.5px] font-bold text-[#081428] transition-colors hover:bg-[#CFA962]"
                        >
                          <span>
                            {lang === 'te'
                              ? 'ఈ మాడ్యూల్‌పై బ్రీఫింగ్ కోరండి'
                              : 'Request Briefing on This Module'}
                          </span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>

                    {/* Right Detailed Specs Column */}
                    <div className="grid gap-6 p-7 sm:grid-cols-2 lg:col-span-8 lg:p-9">
                      <div className="sm:col-span-2">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                          {lang === 'te' ? 'ఇది ఏమిటి' : 'What It Is'}
                        </p>
                        <p className="mt-2 text-[15.5px] leading-[1.72] text-[#3C434F]">
                          {pick(mod.whatItIs, lang)}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#E2E5EC] bg-[#F7F6F3] p-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                          {lang === 'te' ? 'ఎవరి కోసం' : 'Who It Is For'}
                        </p>
                        <p className="mt-2 text-[14.5px] leading-[1.68] text-[#1C1F24]">
                          {pick(mod.whoItIsFor, lang)}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#DFD0B2] bg-[#F5EFE3]/55 p-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B1D3A]">
                          {lang === 'te' ? 'క్లయింట్ డెలివరబుల్స్' : 'Key Deliverables'}
                        </p>
                        <ul className="mt-3 space-y-2">
                          {mod.deliverables.map((del) => (
                            <li
                              key={del.en}
                              className="flex items-start gap-2 text-[13.5px] font-medium text-[#1C1F24]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8924A]" />
                              <span>{pick(del, lang)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  </article>
                </SpotlightCard>
              </ScrollScaleFrame>
            );
          })}
        </div>
      </section>
    </div>
  );
};
