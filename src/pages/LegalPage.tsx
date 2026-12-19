import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';

export const LegalPage: React.FC<{ kind: 'privacy' | 'terms' | 'accessibility' }> = ({
  kind,
}) => {
  const { lang, t } = useLanguage();

  const meta = {
    privacy: {
      title: t.footer.privacy,
      sections: [
        {
          heading: lang === 'te' ? 'సమాచార సేకరణ' : 'Information We Collect',
          body:
            lang === 'te'
              ? 'సంప్రదింపు ఫారమ్ ద్వారా మీరు స్వచ్ఛందంగా అందించిన పేరు, ఈమెయిల్ మరియు సందేశ వివరాలను మాత్రమే మేము స్వీకరిస్తాము.'
              : 'We collect only the contact details you voluntarily share when reaching out through our inquiry or volunteer registration forms.',
        },
        {
          heading: lang === 'te' ? 'పరిశోధన డేటా గోప్యత' : 'Research Anonymization',
          body:
            lang === 'te'
              ? 'ప్రజా నివేదికలలో ఎప్పుడూ వ్యక్తిగత గుర్తింపు వివరాలు ప్రచురించబడవు; అన్ని సర్వే ప్రతిస్పందనలు అనామకంగా సంక్షిప్తీకరించబడతాయి.'
              : 'All field surveys follow informed-consent protocols. Individual responses are strictly anonymized before analysis and publication.',
        },
      ],
    },
    terms: {
      title: t.footer.terms,
      sections: [
        {
          heading: lang === 'te' ? 'విషయ వినియోగం' : 'Use of Content',
          body:
            lang === 'te'
              ? 'RISE ప్రచురించిన సంక్షిప్త నివేదికలను మూలాన్ని సూచించి విద్యా మరియు పౌర అవగాహన కోసం వినియోగించవచ్చు.'
              : 'Published briefings and public summaries may be cited for educational and civic discussion with clear attribution to RISE.',
        },
      ],
    },
    accessibility: {
      title: t.footer.accessibility,
      sections: [
        {
          heading: lang === 'te' ? 'అందరికీ అందుబాటులో' : 'Inclusive Digital Access',
          body:
            lang === 'te'
              ? 'తెలుగు మరియు ఆంగ్ల భాషలలో స్పష్టమైన ఫాంట్లు, కీబోర్డ్ నావిగేషన్ మరియు తగిన రంగు వ్యత్యాసంతో ఈ వెబ్‌సైట్ రూపొందించబడింది.'
              : 'This site provides full English and Telugu bilingual support, keyboard-accessible controls, semantic landmarks, and high-contrast typography.',
        },
      ],
    },
  }[kind];

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="RISE POLICIES"
        breadcrumb={meta.title}
        title={meta.title}
        description={t.footer.copyright}
      />
      <section className="rise-container max-w-3xl py-12 space-y-6">
        {meta.sections.map((s) => (
          <div key={s.heading} className="rounded-xl border border-[#E6E2DC] bg-white p-6">
            <h2 className="text-[19px] font-bold text-[#141214]">{s.heading}</h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#4C4744]">{s.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
};
