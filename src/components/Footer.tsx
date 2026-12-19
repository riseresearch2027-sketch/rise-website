import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { RiseLogo } from './RiseLogo';
import { LanguageToggle } from './LanguageToggle';
import {
  FacebookIcon,
  InstagramIcon,
  XSocialIcon,
  YouTubeIcon,
} from './BrandIcons';
import { useLanguage } from '../context/LanguageContext';
import { SOCIAL_LINKS } from '../data/content';

export const Footer: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-[#EAE5DE] bg-white">
      <div className="rise-container py-9">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.05fr_1.3fr_1.15fr_1.2fr_0.9fr_0.85fr] lg:items-start lg:gap-0">
          {/* Col 1: Logo */}
          <div className="lg:pr-6">
            <Link to="/" className="inline-flex focus:outline-none">
              <RiseLogo size="md" />
            </Link>
          </div>

          {/* Col 2: Bio */}
          <div className="lg:border-l lg:border-[#E9E4DD] lg:px-6">
            <p className="max-w-[230px] text-[12.5px] leading-[1.6] text-[#3F3A37]">
              {t.footer.bio}
            </p>
          </div>

          {/* Col 3: Quick Links */}
          <div className="lg:border-l lg:border-[#E9E4DD] lg:px-6">
            <h3 className="mb-2.5 text-[12.5px] font-bold text-[#141214]">
              {t.footer.quickLinks}
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[12px] text-[#45403D]">
              <Link to="/" className="hover:text-[#E85404]">
                {t.footer.links.home}
              </Link>
              <Link to="/newsroom" className="hover:text-[#E85404]">
                {t.footer.links.newsroom}
              </Link>
              <Link to="/about" className="hover:text-[#E85404]">
                {t.footer.links.about}
              </Link>
              <Link to="/media" className="hover:text-[#E85404]">
                {t.footer.links.media}
              </Link>
              <Link to="/work" className="hover:text-[#E85404]">
                {t.footer.links.work}
              </Link>
              <Link to="/get-involved" className="hover:text-[#E85404] whitespace-nowrap">
                {t.footer.links.getInvolved}
              </Link>
              <Link to="/research" className="hover:text-[#E85404]">
                {t.footer.links.research}
              </Link>
              <Link to="/contact" className="hover:text-[#E85404]">
                {t.footer.links.contact}
              </Link>
            </div>
          </div>

          {/* Col 4: Contact Us */}
          <div className="lg:border-l lg:border-[#E9E4DD] lg:px-6">
            <h3 className="mb-2.5 text-[12.5px] font-bold text-[#141214]">
              {t.footer.contactUs}
            </h3>
            <ul className="space-y-1.5 text-[12px] text-[#45403D]">
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#5C5652]" strokeWidth={1.7} />
                <span>{t.footer.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#5C5652]" strokeWidth={1.7} />
                <a href="mailto:info@rise.org" className="hover:text-[#E85404]">
                  {t.footer.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#5C5652]" strokeWidth={1.7} />
                <a href="tel:+910000000000" className="hover:text-[#E85404]">
                  {t.footer.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Follow Us (brand colored icons matching mockup!) */}
          <div className="lg:border-l lg:border-[#E9E4DD] lg:px-5">
            <h3 className="mb-3 text-[12.5px] font-bold text-[#141214]">
              {t.footer.followUs}
            </h3>
            <div className="flex items-center gap-2.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="transition-transform hover:scale-110"
              >
                <InstagramIcon colored className="h-[19px] w-[19px]" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="transition-transform hover:scale-110"
              >
                <FacebookIcon colored className="h-[19px] w-[19px]" />
              </a>
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noreferrer"
                aria-label="Dr. Praveen Pullata / RISE on X"
                className="text-[#181615] transition-transform hover:scale-110"
              >
                <XSocialIcon className="h-[16px] w-[16px]" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="transition-transform hover:scale-110"
              >
                <YouTubeIcon colored className="h-[20px] w-[20px]" />
              </a>
            </div>
          </div>

          {/* Col 6: Language */}
          <div className="lg:border-l lg:border-[#E9E4DD] lg:pl-5">
            <h3 className="mb-3 text-[12.5px] font-bold text-[#141214]">
              {t.footer.language}
            </h3>
            <LanguageToggle compact />
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#ECE7E0] bg-[#FAF8F5]">
        <div className="rise-container flex flex-col items-center justify-between gap-2 py-3 text-[11.5px] text-[#5B5550] sm:flex-row">
          <p>{t.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/faq" className="hover:text-[#E85404]">
              FAQ
            </Link>
            <span className="text-[#CFC9C1]">|</span>
            <Link to="/about#records" className="hover:text-[#E85404]">
              {lang === 'te' ? 'సంస్థాగత రికార్డులు' : 'Corporate Records'}
            </Link>
            <span className="text-[#CFC9C1]">|</span>
            <Link to="/privacy" className="hover:text-[#E85404]">
              {t.footer.privacy}
            </Link>
            <span className="text-[#CFC9C1]">|</span>
            <Link to="/terms" className="hover:text-[#E85404]">
              {t.footer.terms}
            </Link>
            <span className="text-[#CFC9C1]">|</span>
            <Link to="/accessibility" className="hover:text-[#E85404]">
              {t.footer.accessibility}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
