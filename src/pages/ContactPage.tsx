import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';

export const ContactPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [region, setRegion] = useState('Coastal Andhra');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notified, setNotified] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'సంప్రదించండి' : 'CONTACT RISE'}
        breadcrumb={t.nav.contact}
        title={t.nav.getInTouch}
        description={
          lang === 'te'
            ? 'పరిశోధన సహకారం, క్షేత్రస్థాయి కార్యక్రమాలు లేదా మీడియా విచారణల కోసం మా బృందాన్ని సంప్రదించండి.'
            : 'Reach out for research collaborations, community engagement inquiries, briefings, or press requests across Andhra Pradesh.'
        }
      />

      <section className="rise-container py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact Details */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-[#EDE3D6] bg-[#F7F1EA] p-6 sm:p-7">
              <h2 className="text-[20px] font-extrabold text-[#111111]">
                {t.footer.contactUs}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#4C4744]">
                {lang === 'te'
                  ? 'మా సమన్వయ బృందం రెండు పని దినాలలోపు మీ సందేశానికి స్పందిస్తుంది.'
                  : 'Our regional coordination desk responds to all inquiries within two working days.'}
              </p>

              <ul className="mt-6 space-y-4 text-[14px] text-[#2B2724]">
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#E85404] shadow-2xs">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-bold">
                      {lang === 'te' ? 'కార్యాలయం' : 'Registered Office (Vijayawada)'}
                    </div>
                    <div className="text-[#5C5550]">
                      54-19-20/12C, First Floor, Road No 1, Patamatalanka, Vijayawada, Andhra Pradesh 520008
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#E85404] shadow-2xs">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-bold">
                      {lang === 'te' ? 'ఈమెయిల్' : 'Email'}
                    </div>
                    <a
                      href="mailto:info@rise.org"
                      className="text-[#5C5550] hover:text-[#E85404]"
                    >
                      {t.footer.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#E85404] shadow-2xs">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-bold">
                      {lang === 'te' ? 'ఫోన్' : 'Phone'}
                    </div>
                    <a
                      href="tel:+910000000000"
                      className="text-[#5C5550] hover:text-[#E85404]"
                    >
                      {t.footer.phone}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Updates Notification Signup (#notify) */}
            <div
              id="notify"
              className="rounded-2xl border border-[#E6E2DC] bg-white p-6 rise-card-shadow"
            >
              <h3 className="text-[17px] font-extrabold text-[#111111]">
                {lang === 'te' ? 'తాజా అప్‌డేట్‌లు పొందండి' : 'Get RISE updates'}
              </h3>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[#554F4A]">
                {lang === 'te'
                  ? 'కొత్త సర్వేలు, నివేదికలు మరియు ప్రజా కార్యక్రమాల సమాచారం కోసం ఈమెయిల్ నమోదు చేసుకోండి.'
                  : 'Receive notifications when new surveys, briefings, and community camps are announced.'}
              </p>
              {notified ? (
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#FDF0E6] px-3.5 py-2.5 text-[13px] font-semibold text-[#C84500]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    {lang === 'te'
                      ? `${notifyEmail} నమోదైంది.`
                      : `Subscribed ${notifyEmail} for RISE updates.`}
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (notifyEmail.trim()) setNotified(true);
                  }}
                  className="mt-4 flex gap-2"
                >
                  <input
                    type="email"
                    required
                    value={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="min-w-0 flex-1 rounded-lg border border-[#DCD6CE] px-3 py-2 text-[13.5px] focus:border-[#E85404] focus:outline-none focus:ring-2 focus:ring-[#E85404]/15"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer rounded-lg bg-[#E85404] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#CF4700] whitespace-nowrap"
                  >
                    {lang === 'te' ? 'చేరండి' : 'Subscribe'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-[#E6E2DC] bg-white p-6 rise-card-shadow sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-[#E85404]" />
                <h3 className="mt-4 text-[22px] font-bold text-[#141214]">
                  {lang === 'te'
                    ? 'మీ సందేశం విజయవంతంగా పంపబడింది'
                    : 'Thank you for reaching out'}
                </h3>
                <p className="mt-2 max-w-md text-[14.5px] text-[#4C4744]">
                  {lang === 'te'
                    ? `ధన్యవాదాలు ${name}. మా ${region} బృందం త్వరలో మిమ్మల్ని సంప్రదిస్తుంది.`
                    : `Thank you, ${name}. Our ${region} desk has noted your message and will respond to ${email} shortly.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-6 cursor-pointer rounded-lg border border-[#E85404] px-5 py-2 text-[13.5px] font-semibold text-[#E85404] hover:bg-[#E85404] hover:text-white"
                >
                  {lang === 'te' ? 'మరో సందేశం పంపండి' : 'Send another message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#23201E]">
                      {lang === 'te' ? 'పూర్తి పేరు' : 'Full name'}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'te' ? 'మీ పేరు' : 'Your full name'}
                      className="w-full rounded-lg border border-[#DCD6CE] px-3.5 py-2.5 text-[14px] focus:border-[#E85404] focus:outline-none focus:ring-2 focus:ring-[#E85404]/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#23201E]">
                      {lang === 'te' ? 'ఈమెయిల్' : 'Email address'}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-[#DCD6CE] px-3.5 py-2.5 text-[14px] focus:border-[#E85404] focus:outline-none focus:ring-2 focus:ring-[#E85404]/15"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold text-[#23201E]">
                    {lang === 'te' ? 'ప్రాంతం' : 'Region of interest'}
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full rounded-lg border border-[#DCD6CE] bg-white px-3.5 py-2.5 text-[14px] focus:border-[#E85404] focus:outline-none focus:ring-2 focus:ring-[#E85404]/15"
                  >
                    <option value="North Andhra">{t.regions.northAndhra.name}</option>
                    <option value="Coastal Andhra">{t.regions.coastalAndhra.name}</option>
                    <option value="Rayalaseema">{t.regions.rayalaseema.name}</option>
                    <option value="Statewide">{lang === 'te' ? 'రాష్ట్రవ్యాప్తంగా' : 'Statewide / General'}</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold text-[#23201E]">
                    {lang === 'te' ? 'సందేశం' : 'Message'}
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === 'te'
                        ? 'మీ వివరాలను ఇక్కడ రాయండి…'
                        : 'Tell us how we can collaborate or support your inquiry…'
                    }
                    className="w-full resize-y rounded-lg border border-[#DCD6CE] px-3.5 py-2.5 text-[14px] focus:border-[#E85404] focus:outline-none focus:ring-2 focus:ring-[#E85404]/15"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-[7px] bg-[#E85404] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#CF4700]"
                >
                  <Send className="h-4 w-4" />
                  {t.common.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
