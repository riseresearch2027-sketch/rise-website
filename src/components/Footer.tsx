import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { RiseLogo } from './RiseLogo';
import { LanguageToggle } from './LanguageToggle';
import { FacebookIcon, InstagramIcon, WhatsAppIcon, XSocialIcon, YouTubeIcon } from './BrandIcons';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG, SITE_FLAGS } from '../config/siteFlags';

export const Footer: React.FC = () => {
  const { lang, t, localePath } = useLanguage();

  return (
    <footer className="border-t-2 border-[#B8924A] bg-[#0B1D3A] text-white">
      <div className="rise-container py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to={localePath('/')} className="inline-block">
              <RiseLogo size="md" tone="light" />
            </Link>
            <p className="mt-4 max-w-sm text-[13.5px] leading-[1.7] text-white/75">
              {t.footer.bio}
            </p>
            <div className="mt-5 inline-flex items-start gap-2 rounded-lg border border-[#CFA962]/30 bg-[#071326]/70 px-3.5 py-2.5 text-[12px] leading-snug text-[#E5CB92]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#CFA962]" />
              <span>{SITE_CONFIG.disclaimer[lang]}</span>
            </div>
          </div>

          {/* Firm Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#CFA962]">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/80">
              <li>
                <Link to={localePath('/about')} className="hover:text-[#E5CB92]">
                  {t.nav.aboutUs}
                </Link>
              </li>
              <li>
                <Link to={localePath('/founder')} className="hover:text-[#E5CB92]">
                  {t.nav.founder}
                </Link>
              </li>
              <li>
                <Link to={localePath('/why-rise')} className="hover:text-[#E5CB92]">
                  {t.nav.whyRise}
                </Link>
              </li>
              {SITE_FLAGS.showTeam && (
                <li>
                  <Link to={localePath('/team')} className="hover:text-[#E5CB92]">
                    {t.nav.team}
                  </Link>
                </li>
              )}
              <li>
                <Link to={localePath('/media')} className="hover:text-[#E5CB92]">
                  {t.nav.media}
                </Link>
              </li>
              <li>
                <Link to={localePath('/faq')} className="hover:text-[#E5CB92]">
                  {t.footer.faq}
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#CFA962]/45 bg-[#CFA962]/12 px-3.5 py-2 text-[12.5px] font-bold text-[#E5CB92] transition-colors hover:border-[#CFA962] hover:bg-[#B8924A] hover:text-[#081428]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{lang === 'te' ? 'WhatsApp లో సంప్రదించండి' : 'Chat on WhatsApp'}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Advisory Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#CFA962]">
              {t.footer.advisory}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/80">
              <li>
                <Link to={localePath('/services')} className="hover:text-[#E5CB92]">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to={localePath('/process')} className="hover:text-[#E5CB92]">
                  {t.nav.process}
                </Link>
              </li>
              <li>
                <Link to={localePath('/track-record')} className="hover:text-[#E5CB92]">
                  {t.nav.trackRecord}
                </Link>
              </li>
              <li>
                <Link to={localePath('/case-studies')} className="hover:text-[#E5CB92]">
                  {t.nav.caseStudies}
                </Link>
              </li>
              <li>
                <Link to={localePath('/verification')} className="hover:text-[#E5CB92]">
                  {t.nav.verification}
                </Link>
              </li>
              <li>
                <Link to={localePath('/insights')} className="hover:text-[#E5CB92]">
                  {t.nav.insights}
                </Link>
              </li>
              <li>
                <Link to={localePath('/contact')} className="hover:text-[#E5CB92]">
                  {t.nav.requestBriefing}
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#CFA962]/45 bg-[#CFA962]/12 px-3.5 py-2 text-[12.5px] font-bold text-[#E5CB92] transition-colors hover:border-[#CFA962] hover:bg-[#B8924A] hover:text-[#081428]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{lang === 'te' ? 'WhatsApp లో సంప్రదించండి' : 'Chat on WhatsApp'}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Language */}
          <div className="lg:col-span-4">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#CFA962]">
              {t.footer.contactUs}
            </h3>
            <ul className="mt-4 space-y-3 text-[13px] text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#CFA962]" />
                <div>
                  <span className="block">{SITE_CONFIG.contact.officeAddress[lang]}</span>
                  <a
                    href={SITE_CONFIG.contact.officeMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-[11.5px] font-semibold text-[#CFA962] underline decoration-[#CFA962]/50 underline-offset-2 hover:text-white"
                  >
                    {lang === 'te' ? 'గూగుల్ మ్యాప్స్‌లో చూడండి →' : 'Get Directions →'}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#CFA962]" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="transition-colors hover:text-[#E5CB92]"
                >
                  {SITE_CONFIG.contact.emailDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#CFA962]" />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  {SITE_CONFIG.contact.phones.map((phone, idx) => (
                    <React.Fragment key={phone.href}>
                      <a
                        href={phone.href}
                        className="transition-colors hover:text-[#E5CB92]"
                      >
                        {phone.display}
                      </a>
                      {idx < SITE_CONFIG.contact.phones.length - 1 && (
                        <span className="text-white/40">/</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </li>
              <li className="pt-1">
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#CFA962]/45 bg-[#CFA962]/12 px-3.5 py-2 text-[12.5px] font-bold text-[#E5CB92] transition-colors hover:border-[#CFA962] hover:bg-[#B8924A] hover:text-[#081428]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{lang === 'te' ? 'WhatsApp లో సంప్రదించండి' : 'Chat on WhatsApp'}</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/60">
                  {t.footer.connect}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={SITE_CONFIG.contact.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook profile"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-[#CFA962] hover:text-[#CFA962]"
                  >
                    <FacebookIcon className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={SITE_CONFIG.contact.socials.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X profile"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-[#CFA962] hover:text-[#CFA962]"
                  >
                    <XSocialIcon className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={SITE_CONFIG.contact.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram profile"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-[#CFA962] hover:text-[#CFA962]"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={SITE_CONFIG.contact.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-[#CFA962] hover:text-[#CFA962]"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={SITE_CONFIG.contact.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube channel"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-[#CFA962] hover:text-[#CFA962]"
                  >
                    <YouTubeIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/60">
                  {t.footer.language}
                </p>
                <LanguageToggle tone="dark" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#071326]">
        <div className="rise-container flex flex-col items-center justify-between gap-3 py-4 text-[12px] text-white/65 sm:flex-row">
          <p>{SITE_CONFIG.copyright[lang]}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to={localePath('/privacy')} className="hover:text-[#E5CB92]">
              {t.footer.privacy}
            </Link>
            <Link to={localePath('/disclaimer')} className="hover:text-[#E5CB92]">
              {t.footer.disclaimerLabel}
            </Link>
            <Link to={localePath('/accessibility')} className="hover:text-[#E5CB92]">
              {t.footer.accessibility}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
