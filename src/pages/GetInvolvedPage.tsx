import React, { useState } from 'react';
import { CheckCircle2, HeartHandshake, Microscope, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';

export const GetInvolvedPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [role, setRole] = useState('Field Volunteer');
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const tracks = [
    {
      icon: <Users className="h-5 w-5 text-[#E85404]" />,
      title: lang === 'te' ? 'క్షేత్రస్థాయి వాలంటీర్' : 'Field Volunteer',
      desc:
        lang === 'te'
          ? 'ప్రజా సంభాషణలు, ఆరోగ్య శిబిరాలు మరియు గ్రామ స్థాయి కార్యక్రమాలలో భాగస్వామ్యం.'
          : 'Support listening circles, health camps, and greening drives in your home district.',
    },
    {
      icon: <Microscope className="h-5 w-5 text-[#E85404]" />,
      title: lang === 'te' ? 'పరిశోధనా ఫెలో' : 'Research Fellow',
      desc:
        lang === 'te'
          ? 'సర్వే రూపకల్పన, డేటా విశ్లేషణ మరియు విధాన సంక్షిప్తాల తయారీలో అనుభవం.'
          : 'Collaborate on constituency baseline studies, policy briefs, and field evaluations.',
    },
    {
      icon: <HeartHandshake className="h-5 w-5 text-[#E85404]" />,
      title: lang === 'te' ? 'సంస్థాగత భాగస్వామి' : 'Civic Partner',
      desc:
        lang === 'te'
          ? 'స్థానిక సంస్థలు, విద్యావేత్తలు మరియు స్వచ్ఛంద సంస్థలతో కలసి పనిచేయడం.'
          : 'Partner with RISE across North Andhra, Coastal Andhra, and Rayalaseema programmes.',
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'భాగస్వాములు అవ్వండి' : 'GET INVOLVED'}
        breadcrumb={t.footer.links.getInvolved}
        title={
          lang === 'te'
            ? 'ఆంధ్రప్రదేశ్ భవిష్యత్తు కోసం మాతో కలిసి పనిచేయండి'
            : 'Contribute to evidence-led public action'
        }
        description={
          lang === 'te'
            ? 'విద్యార్థులు, పరిశోధకులు, వాలంటీర్లు మరియు సమాజ శ్రేయోభిలాషులను మేము ఆహ్వానిస్తున్నాము.'
            : 'Join our network of field researchers, volunteers, educators, and civic partners across Andhra Pradesh.'
        }
      />

      <section className="rise-container py-12">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tracks.map((tr) => (
            <div
              key={tr.title}
              className="rounded-xl border border-[#E6E2DC] bg-white p-6 rise-card-shadow"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF0E6]">
                {tr.icon}
              </div>
              <h3 className="mt-4 text-[18px] font-bold text-[#141214]">{tr.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#4C4744]">{tr.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-[#EDE3D6] bg-[#F7F1EA] p-6 sm:p-8">
          {joined ? (
            <div className="flex items-center gap-3 text-[#141214]">
              <CheckCircle2 className="h-7 w-7 text-[#E85404]" />
              <div>
                <div className="text-[17px] font-bold">
                  {lang === 'te' ? 'ధన్యవాదాలు! మీ ఆసక్తి నమోదైంది.' : 'Interest registered!'}
                </div>
                <p className="text-[13.5px] text-[#4C4744]">
                  {email} · {role}
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setJoined(true);
              }}
              className="flex flex-col gap-4 md:flex-row md:items-end"
            >
              <div className="flex-1">
                <label className="mb-1.5 block text-[13px] font-semibold text-[#23201E]">
                  {lang === 'te' ? 'పాత్రను ఎంచుకోండి' : 'Select pathway'}
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-lg border border-[#D8CBB9] bg-white px-3.5 py-2.5 text-[14px]"
                >
                  <option>Field Volunteer</option>
                  <option>Research Fellow</option>
                  <option>Civic Partner</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="mb-1.5 block text-[13px] font-semibold text-[#23201E]">
                  {lang === 'te' ? 'మీ ఈమెయిల్' : 'Email address'}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-lg border border-[#D8CBB9] bg-white px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <button
                type="submit"
                className="cursor-pointer rounded-[7px] bg-[#E85404] px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-[#CF4700] whitespace-nowrap"
              >
                {lang === 'te' ? 'నమోదు చేసుకోండి' : 'Register interest'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
