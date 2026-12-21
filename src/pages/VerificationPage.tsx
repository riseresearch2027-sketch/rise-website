import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck2,
  MapPin,
  Newspaper,
  ShieldCheck,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { TierBadge } from '../components/VerificationPill';
import {
  MaskReveal,
  ScrollRuleDraw,
  ScrollScaleFrame,
  SectionRule,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import {
  AWARDS_GALLERY,
  SRIKAKULAM_INITIATIVES,
  VERIFICATION_LEDGER,
  pick,
  type LedgerRecord,
} from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

type FilterGroup = 'all' | LedgerRecord['group'];

export const VerificationPage: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const [group, setGroup] = useState<FilterGroup>('all');

  const officialCount = VERIFICATION_LEDGER.filter((r) => r.tier === 'official').length;
  const pressCount = VERIFICATION_LEDGER.filter((r) => r.tier === 'press').length;
  const srikakulamCount = SRIKAKULAM_INITIATIVES.length;
  const awardsCount = AWARDS_GALLERY.length;

  const filtered =
    group === 'all'
      ? VERIFICATION_LEDGER
      : VERIFICATION_LEDGER.filter((r) => r.group === group);

  const filters: { id: FilterGroup; labelEn: string; labelTe: string }[] = [
    { id: 'all', labelEn: `All Records (${VERIFICATION_LEDGER.length})`, labelTe: `అన్ని రికార్డులు (${VERIFICATION_LEDGER.length})` },
    { id: 'official', labelEn: 'Official & MCA', labelTe: 'అధికారిక & MCA' },
    { id: 'srikakulam', labelEn: 'Srikakulam & Group', labelTe: 'శ్రీకాకుళం & గ్రూప్' },
    { id: 'press', labelEn: 'Independent Press', labelTe: 'మీడియా కవరేజ్' },
    { id: 'syndicated', labelEn: 'Syndicated PR', labelTe: 'ప్రెస్ రిలీజ్‌లు' },
  ];

  const statusPill = (status: LedgerRecord['status']) => {
    if (status === 'verified') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-bold text-emerald-800 ring-1 ring-emerald-200">
          <CheckCircle2 className="h-3 w-3" />
          {lang === 'te' ? 'ధృవీకరించబడింది' : 'Publicly Verified'}
        </span>
      );
    }
    if (status === 'partial') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[10.5px] font-bold text-amber-800 ring-1 ring-amber-200">
          <Clock className="h-3 w-3" />
          {lang === 'te' ? 'పాక్షికం / నిర్ధారణ పెండింగ్' : 'Pending Reconciliation'}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10.5px] font-bold text-slate-700 ring-1 ring-slate-200">
        {lang === 'te' ? 'సందర్భ ఆధారం' : 'Context Source'}
      </span>
    );
  };

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'పారదర్శకత & ఆధారాలు' : 'Transparency & Provenance'}
        title={
          lang === 'te'
            ? 'పబ్లిక్ ధృవీకరణ & అధికారిక మూలాల కేంద్రం'
            : 'Public Verification Ledger'
        }
        description={
          lang === 'te'
            ? 'ECI అధికారిక ఎన్నికల గణాంకాలు, MCA కార్పొరేట్ రికార్డులు, శ్రీకాకుళం ప్రజా కార్యక్రమాలు మరియు మీడియా కథనాల స్పష్టమైన మూలాల జాబితా.'
            : 'Every publicly verifiable record supporting RISE’s track record—honestly classified across statutory government filings, independent journalism, and syndicated press releases.'
        }
        breadcrumb={lang === 'te' ? 'ధృవీకరణ & ఆధారాలు' : 'Verification & Sources'}
        ctaLabel={lang === 'te' ? 'ఆధారాల ప్యాక్ కోరండి' : 'Request NDA Evidence Pack'}
        ctaTo="/contact?scope=evidence-pack"
      />

      {/* Summary Strip */}
      <section className="border-b border-[#E2E5EC] bg-[#F7F6F3] py-10">
        <div className="rise-container">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { val: String(officialCount), en: 'Official / MCA Records', te: 'అధికారిక / MCA రికార్డులు', icon: ShieldCheck },
              { val: String(pressCount), en: 'Independent Press Links', te: 'మీడియా కవరేజ్ లింకులు', icon: Newspaper },
              { val: String(srikakulamCount), en: 'Srikakulam Public Milestones', te: 'శ్రీకాకుళం ప్రజా కార్యక్రమాలు', icon: MapPin },
              { val: String(awardsCount), en: 'Ceremony Archive Photos', te: 'పురస్కార వేడుకల ఫోటోలు', icon: FileCheck2 },
            ].map((stat) => (
              <div
                key={stat.en}
                className="flex items-center gap-4 rounded-xl border border-[#DCE1EA] bg-white p-5 rise-card-shadow"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1D3A] text-[#CFA962]">
                  <stat.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[26px] font-bold leading-none text-[#0B1D3A]">{stat.val}</p>
                  <p className="mt-1 text-[12px] font-medium text-[#5D6675]">
                    {lang === 'te' ? stat.te : stat.en}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 3-Tier Provenance Key */}
          <div className="mt-6 flex flex-wrap items-center gap-4 rounded-xl border border-[#DFD0B2] bg-[#FAF7F0] px-5 py-3.5 text-[12.5px] text-[#3C434F]">
            <span className="font-bold text-[#0B1D3A]">
              {lang === 'te' ? 'మూలాల వర్గీకరణ:' : 'Source Tier Key:'}
            </span>
            <span className="inline-flex items-center gap-2">
              <TierBadge tier="official" />
              <span>{lang === 'te' ? 'ECI / MCA చట్టబద్ధ రికార్డులు' : 'Statutory govt. filings'}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <TierBadge tier="press" />
              <span>{lang === 'te' ? 'స్వతంత్ర వార్తా సంస్థలు' : 'Independent news & reference'}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <TierBadge tier="syndicated" />
              <span>{lang === 'te' ? 'ప్రెస్ రిలీజ్ డిస్‌క్లెయిమర్ ఉన్నవి' : 'Published with PR disclaimer'}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Dedicated Srikakulam District Public Presence Spotlight */}
      <section className="border-b border-[#E2E5EC] py-14 lg:py-20">
        <div className="rise-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'ఉత్తరాంధ్ర · శ్రీకాకుళం' : 'North Andhra · Srikakulam Focus'}
                </span>
              </div>
              <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A] sm:text-[34px]">
                <MaskReveal>
                  {lang === 'te'
                    ? 'శ్రీకాకుళం జిల్లాలో ధృవీకరించిన ప్రజా ఉనికి'
                    : 'Verified Public Presence in Srikakulam District'}
                </MaskReveal>
              </h2>
            </div>
            <Link
              to={localePath('/case-studies')}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
            >
              <span>{lang === 'te' ? 'శ్రీకాకుళం పైలట్ కేస్ స్టడీ' : 'View Srikakulam Pilot Study'}</span>
              <ArrowUpRight className="h-4 w-4 text-[#B8924A]" />
            </Link>
          </div>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {SRIKAKULAM_INITIATIVES.map((item) => (
              <ScrollScaleFrame key={item.id}>
                <SpotlightCard className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow rise-card-shadow-hover">
                  {item.image && (
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E2E5EC] bg-white">
                      <img
                        src={item.image}
                        alt={pick(item.title, lang)}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-[#B8924A]">
                          <MapPin className="h-3.5 w-3.5" />
                          {pick(item.location, lang)}
                        </span>
                        <span className="font-mono text-[11.5px] text-[#5D6675]">{item.date}</span>
                      </div>
                      <h3 className="mt-3 text-[19px] font-bold leading-snug text-[#0B1D3A]">
                        {pick(item.title, lang)}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#3C434F]">
                        {pick(item.summary, lang)}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E2E5EC] pt-4">
                      <TierBadge tier="press" />
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
                      >
                        <span>{item.sourceLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#B8924A]" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollScaleFrame>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Master Verification Ledger */}
      <section className="bg-[#F7F6F3] py-16 lg:py-20">
        <div className="rise-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'సంపూర్ణ ఆధారాల జాబితా' : 'Master Evidence Index'}
                </span>
              </div>
              <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A]">
                {lang === 'te' ? 'అన్ని మూలాలు & రిఫరెన్స్ లింకులు' : 'Every Verified Source Link'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={group === f.id}
                  onClick={() => setGroup(f.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                    group === f.id
                      ? 'border-[#0B1D3A] bg-[#0B1D3A] text-white'
                      : 'border-[#DCE1EA] bg-white text-[#3C434F] hover:border-[#B8924A]'
                  }`}
                >
                  {lang === 'te' ? f.labelTe : f.labelEn}
                </button>
              ))}
            </div>
          </div>

          <StaggerGroup key={group} className="mt-8 space-y-3.5" stagger={0.045}>
            {filtered.map((rec) => (
              <StaggerItem key={rec.id} y={14}>
                <SpotlightCard className="rounded-2xl border border-[#DCE1EA] bg-white p-5 sm:p-6 rise-card-shadow rise-card-shadow-hover">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <TierBadge tier={rec.tier} />
                        {statusPill(rec.status)}
                        <span className="font-mono text-[11px] text-[#5D6675]">{rec.date}</span>
                      </div>
                      <h3 className="mt-2.5 text-[16.5px] font-bold text-[#0B1D3A]">
                        {pick(rec.title, lang)}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5D6675]">
                        {pick(rec.claimNote, lang)}
                      </p>
                    </div>

                    <a
                      href={rec.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#0B1D3A] bg-[#0B1D3A] px-4 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:border-[#B8924A] hover:bg-[#142C52]"
                    >
                      <span>{rec.sourceName}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#CFA962]" />
                    </a>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Honest Pending Items Box */}
          <div className="mt-12 rise-navy-grid rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-7 text-white sm:p-9">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#CFA962]">
                  {lang === 'te' ? 'పారదర్శక ధృవీకరణ ప్రకటన' : 'Pre-Launch Verification Note'}
                </p>
                <h3 className="mt-2 text-[21px] font-bold">
                  {lang === 'te'
                    ? 'కొన్ని అంతర్గత వివరాలు క్లయింట్ తుది నిర్ధారణలో ఉన్నాయి'
                    : 'Items awaiting final written client sign-off'}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/75">
                  {lang === 'te'
                    ? 'ET అవార్డ్ సంవత్సరం (2023 vs 2025), 62/8 vs 49/6 గణాంకం, 90% AP & 100% తెలంగాణ సర్వే పద్ధతి, RISE Eco Village మరియు అదనపు ప్రెస్ స్కాన్‌లు తుది నిర్ధారణ అందిన వెంటనే అప్‌డేట్ చేయబడతాయి.'
                    : 'We distinguish publicly proven filings from client-supplied dossier metrics. ET Award year (2023 vs. 2025), MLA/MP cohort reconciliation (49/6 vs. 62/8), survey accuracy methodology (90% AP / 100% TS), RISE Eco Village documentation, and unverified masthead clippings remain flagged (†) until official records are confirmed.'}
                </p>
              </div>
              <Link
                to={localePath('/contact?scope=evidence-pack')}
                className="inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-[#B8924A] px-6 py-3.5 text-[13.5px] font-bold text-[#081428] hover:bg-[#CFA962]"
              >
                <span>{lang === 'te' ? 'గోప్య ఆధారాల ప్యాక్ కోరండి' : 'Request NDA Evidence Pack'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
