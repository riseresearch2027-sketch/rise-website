import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SITE_CONFIG } from '../config/siteFlags';
import { useLanguage } from '../context/LanguageContext';

export type LegalKind = 'privacy' | 'disclaimer' | 'terms' | 'accessibility';

export const LegalPage: React.FC<{ kind: LegalKind }> = ({ kind }) => {
  const { lang } = useLanguage();

  const content = {
    privacy: {
      title: lang === 'te' ? 'గోప్యతా విధానం' : 'Privacy Policy',
      eyebrow: lang === 'te' ? 'డేటా రక్షణ & గోప్యత' : 'Data Protection',
      desc:
        lang === 'te'
          ? 'గోప్యమైన బ్రీఫింగ్ అభ్యర్థనలు మరియు సందర్శకుల సమాచారాన్ని RISE ఎలా రక్షిస్తుందో వివరాలు.'
          : 'How RISE handles confidential briefing submissions, consent, and client research materials.',
      sections: [
        {
          h: lang === 'te' ? '1. సేకరించే సమాచారం' : '1. Information Collected',
          p:
            lang === 'te'
              ? 'గోప్యమైన బ్రీఫింగ్ ఫారమ్ ద్వారా మీరు స్వచ్ఛందంగా అందించిన పేరు, హోదా, నియోజకవర్గం/రాష్ట్రం, సేవా పరిధి మరియు సందేశం మాత్రమే సేకరించబడతాయి. ఫెలోషిప్, ఉద్యోగాల ఫారమ్‌ల ద్వారా మీ పేరు, ఫోన్, ఇమెయిల్, ప్రాంతం, నేపథ్యం, మీరు ఇచ్చిన ప్రొఫైల్ లేదా రెజ్యూమె లింక్ మరియు సందేశం మీ దరఖాస్తును పరిశీలించడానికి సేకరించబడతాయి.'
              : 'We collect only the information you explicitly provide via our Confidential Briefing Request form: full name, designation/role, constituency/state, scope of interest, and briefing message, alongside your explicit consent confirmation. The Fellowship and Careers forms collect your name, phone number, email, location, background, any profile or résumé link you add, and your message, so that RISE can consider your application.',
        },
        {
          h: lang === 'te' ? '2. వినియోగం & గోప్యత' : '2. Use & Confidentiality',
          p:
            lang === 'te'
              ? 'అన్ని నియోజకవర్గ పరిశోధనలు, ఓటర్ డేటా, అభ్యర్థి మూల్యాంకనాలు మరియు వ్యూహాత్మక మెమోలు క్లయింట్ సొంతం మరియు కఠిన గోప్యతా నియమాల కింద రక్షించబడతాయి. మేము సమాచారాన్ని మూడవ పక్షాలకు విక్రయించము.'
              : 'All constituency research, voter data, candidate assessments, and strategic memos belong to the commissioning client and are safeguarded under strict confidentiality protocols. Submitted inquiries are never sold or shared with unauthorised third parties.',
        },
        {
          h: lang === 'te' ? '3. గోప్యత & సమాచార భద్రత' : '3. Confidentiality & Data Safety',
          p:
            lang === 'te'
              ? 'మీరు పంపిన సంప్రదింపు వివరాలు మరియు క్లయింట్ నివేదికలు పూర్తిగా ప్రైవేట్‌గా మరియు గోప్యంగా ఉంచబడతాయి. మేము సమాచారాన్ని ఎవరికీ విక్రయించము లేదా అనధికార వ్యక్తులతో పంచుకోము.'
              : 'Submitted contact details and client reports are kept strictly private and confidential. We never sell or share your information with outside parties, and research outputs are shared only as summary findings with the client.',
        },
        {
          h: lang === 'te' ? '4. డేటా భద్రత & నియంత్రణ' : '4. Retention & Access Requests',
          p:
            lang === 'te'
              ? 'మీ వివరాలను సవరించడానికి లేదా తొలగించడానికి RISE అధికారిక గోప్యతా డెస్క్‌ను సంప్రదించవచ్చు.'
              : 'Commissioning parties may request correction or deletion of submitted briefing inquiries via the official RISE contact channel once finalised.',
        },
      ],
    },
    disclaimer: {
      title: lang === 'te' ? 'డిస్‌క్లెయిమర్' : 'Disclaimer',
      eyebrow: lang === 'te' ? 'పక్షపాతరహిత ప్రకటన' : 'Non-Partisan Notice',
      desc: SITE_CONFIG.disclaimer[lang],
      sections: [
        {
          h: lang === 'te' ? 'స్వతంత్ర సలహా సంస్థ' : 'Independent Advisory Mandate',
          p: SITE_CONFIG.disclaimer[lang],
        },
        {
          h: lang === 'te' ? 'ఎన్నికల గణాంకాల గమనిక' : 'Statistical & Research Notes',
          p:
            lang === 'te'
              ? 'ప్రచురించిన ఎన్నికల ఫలితాలు అధికారిక ECI గణాంకాలతో సరిపోల్చబడినవి; క్లయింట్ ఆధారిత సర్వే వివరాలు నాన్-డిస్‌క్లోజర్ ఒప్పందం కింద గోప్యంగా మాత్రమే అందుబాటులో ఉంటాయి.'
              : 'Public election margin figures reference official Election Commission of India (ECI) statistical reports, while proprietary survey reports are shared privately under a Non-Disclosure Agreement.',
        },
        {
          h: lang === 'te' ? 'నమూనా డ్యాష్‌బోర్డ్ ప్రివ్యూలు' : 'Illustrative Interface Previews',
          p:
            lang === 'te'
              ? 'వెబ్‌సైట్‌లో చూపిన GIS మరియు నివేదిక డ్యాష్‌బోర్డ్ చిత్రాలు పూర్తిగా ప్రదర్శన నమూనాలు మాత్రమే; వాటిలో వాస్తవ ఓటర్ లేదా క్లయింట్ డేటా లేదు.'
              : 'Dashboard mockups, heat-map grids, and decision-product schematics displayed on this website contain purely illustrative placeholder visuals and do not represent live voter or client datasets.',
        },
      ],
    },
    terms: {
      title: lang === 'te' ? 'వినియోగ నిబంధనలు' : 'Terms of Use',
      eyebrow: lang === 'te' ? 'చట్టపరమైన నోటీసు' : 'Legal Terms',
      desc:
        lang === 'te'
          ? 'RISE వెబ్‌సైట్ మరియు ప్రచురిత సమాచార వినియోగ నిబంధనలు.'
          : 'Terms governing access to RISE advisory materials and web resources.',
      sections: [
        {
          h: lang === 'te' ? 'సమాచార ఉద్దేశ్యం' : 'Informational Scope',
          p:
            lang === 'te'
              ? 'ఈ వెబ్‌సైట్ RISE సేవలు మరియు పద్ధతులను పరిచయం చేయడానికి మాత్రమే ఉద్దేశించబడింది. తుది సేవా నిబంధనలు ప్రత్యేక క్లయింట్ ఒప్పందం ద్వారా నిర్ధారించబడతాయి.'
              : 'Content on this site is provided for executive informational purposes only. Formal advisory scopes, deliverables, and confidentiality covenants are governed exclusively by executed client engagement agreements.',
        },
      ],
    },
    accessibility: {
      title: lang === 'te' ? 'యాక్సెసిబిలిటీ ప్రకటన' : 'Accessibility Statement',
      eyebrow: lang === 'te' ? 'అందరికీ అందుబాటులో' : 'Inclusive Design',
      desc:
        lang === 'te'
          ? 'అందరు పాఠకులకు స్పష్టమైన మరియు సులభమైన డిజిటల్ అనుభవాన్ని అందించడంలో RISE కట్టుబడి ఉంది.'
          : 'RISE is committed to WCAG-aligned contrast, readable typography, keyboard navigation, and bilingual clarity.',
      sections: [
        {
          h: lang === 'te' ? 'అంతర్నిర్మిత సౌకర్యాలు' : 'Built-in Controls',
          p:
            lang === 'te'
              ? 'హెడర్‌లోని A− / A / A+ ఫాంట్ స్కేలింగ్, హై-కాంట్రాస్ట్ మోడ్, కీబోర్డ్ నావిగేషన్, స్పష్టమైన తెలుగు & ఇంగ్లీష్ ఫాంట్లు మరియు మోషన్ తగ్గింపు మద్దతు అందుబాటులో ఉన్నాయి.'
              : 'Every page supports live font scaling (A− / A / A+), high-contrast mode, keyboard-navigable menus and modals, semantic headings, prefers-reduced-motion compliance, and full English / Telugu script legibility.',
        },
      ],
    },
  }[kind];

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.desc}
        breadcrumb={content.title}
      />

      <section className="py-16 lg:py-24">
        <div className="rise-container max-w-4xl space-y-6">
          <div className="flex items-start gap-3 rounded-xl border border-[#DFD0B2] bg-[#F5EFE3]/70 p-5 text-[14px] font-medium text-[#0B1D3A]">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#B8924A]" />
            <span>{SITE_CONFIG.disclaimer[lang]}</span>
          </div>

          {content.sections.map((sec) => (
            <div
              key={sec.h}
              className="rounded-2xl border border-[#DCE1EA] bg-white p-7 rise-card-shadow"
            >
              <h2 className="text-[19px] font-bold text-[#0B1D3A]">{sec.h}</h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-[#3C434F]">{sec.p}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
