import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaYoutube,
  FaLinkedinIn,
} from 'react-icons/fa';

export default function Footer() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  const isActivePath = (to) => pathname === to;

  const linkClass = (to) =>
    isActivePath(to)
      ? 'text-[#6200ee] font-semibold underline transition break-words'
      : 'hover:text-[#6200ee] no-underline text-slate-600 transition break-words';

  const bankAboutLinks = [
    { to: '/hy/about', label: 'Մեր մասին' },
    { to: '/hy/about/management', label: 'Ղեկավարություն' },
    { to: '/hy/about/shareholders', label: 'Բաժնետերեր' },
    { to: '/hy/about/reports', label: 'Հաշվետվություններ' },
    { to: '/hy/about/regulations', label: 'Իրավական ակտեր' },
    { to: '/hy/about/tariffs', label: 'Սակագներ' },
    { to: '/hy/about/property', label: 'Օտարվող գույք' },
    { to: '/hy/about/developers', label: 'Կառուցապատողներ' },
    { to: '/hy/about/partner-salons', label: 'Գործընկեր ավտոսրահներ' },
    { to: '/hy/about/tariffs/archive', label: 'Սակագների արխիվ' },
  ];

  const usefulLinks = [
    {
      to: '/hy/customer-rights',
      label: 'Հաճախորդի իրավունքները (Բողոքների...)',
    },
    {
      to: '/hy/residency-criteria',
      label: 'Հաճախորդի ռեզիդենտության չափանիշներ',
    },
    { to: '/hy/regulation', label: 'Կարգավորում' },
    { to: '/hy/privacy-policy', label: 'Գաղտնիության քաղաքականություն' },
    { to: '/hy/financial-ombudsman', label: 'Ֆին. հաշտարար' },
    {
      to: '/hy/financial-cooperations',
      label: 'Ֆինանսական համագործակցությունների...',
    },
    {
      to: '/hy/cardholder-links',
      label: 'Հղումներ Բանկի քարտապանների համար',
    },
  ];

  const otherLinks = [
    { to: '/hy/evocaonline', label: 'EvocaONLINE' },
    { to: '/hy/safe-boxes', label: 'Պահատուփեր' },
    { to: '/help', label: 'Հաճախ տրվող հարցեր' },
    { to: '/hy/about/announcements', label: 'Հայտարարություններ' },
    { to: '/hy/dibrary', label: 'Dibrary' },
    { to: '/hy/bulletins', label: 'Բուլետեններ' },
    { to: '/hy/contact', label: 'Հետադարձ կապ' },
    { to: '/hy/sitemap', label: 'Կայքի քարտեզ' },
  ];

  const currentPageLabel =
    [...bankAboutLinks, ...usefulLinks, ...otherLinks].find(
      (item) => item.to === pathname
    )?.label ||
    (pathname === '/hy/branches' ? 'Բանկի հասցեները և աշխատաժամերը' : '');

  return (
    <footer className="w-full max-w-[100vw] overflow-x-hidden bg-white text-slate-700 py-8 sm:py-12 border-t border-slate-200 font-sans">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 min-w-0">
        {currentPageLabel && (
          <div className="mb-6 sm:mb-8 pb-3 border-b border-purple-100 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600">
            <span className="inline-block w-2 h-2 rounded-full bg-[#6200ee] shrink-0"></span>
            <span>{t('Ընթացիկ էջ՝')}</span>
            <strong className="text-[#6200ee] font-bold break-words">
              {t(currentPageLabel)}
            </strong>
          </div>
        )}

        {/* Top Section: Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 mb-8 sm:mb-12 min-w-0">
          {/* Column 1: Logo & Address */}
          <div className="md:col-span-1 space-y-3 sm:space-y-4 min-w-0">
            <Link
              to="/"
              className="text-xl sm:text-2xl font-black tracking-wider text-purple-900 no-underline block"
            >
              evocabank
            </Link>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed break-words">
              {t('ք. Երևան, 0010,')}
              <br />
              {t('Հանրապետության 44/2')}
            </p>
            <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed break-words">
              {t('Evocabank-ը վերահսկվում է')}{' '}
              <strong className="text-slate-700">
                {t('Հայաստանի Հանրապետության Կենտրոնական բանկի կողմից')}
              </strong>
            </p>
            <p className="text-[10px] sm:text-[11px] text-slate-400 break-words">
              {t('1990 - 2026, © ԲՈԼՈՐ ՍԻՐՎԱԾ ԻՐԱՎՈՒՆՔՆԵՐԸ ՊԱՇՏՊԱՆՎԱԾ ԵՆ')}
            </p>
          </div>

          {/* Column 2: Բանկի մասին */}
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900 mb-3 sm:mb-4 text-xs sm:text-sm">
              {t('Բանկի մասին')}
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-slate-600">
              {bankAboutLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass(item.to)}>
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Օգտակար հղումներ */}
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900 mb-3 sm:mb-4 text-xs sm:text-sm">
              {t('Օգտակար հղումներ')}
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-slate-600">
              {usefulLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass(item.to)}>
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Այլ հղումներ */}
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900 mb-3 sm:mb-4 text-xs sm:text-sm">
              {t('Այլ հղումներ')}
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-slate-600">
              {otherLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass(item.to)}>
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Socials & Contacts */}
          <div className="space-y-4 sm:space-y-6 min-w-0">
            <div className="flex flex-wrap gap-2 sm:gap-3 text-slate-600">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-purple-700 hover:text-white transition shrink-0"
              >
                <FaFacebookF size={14} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-purple-700 hover:text-white transition shrink-0"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-purple-700 hover:text-white transition shrink-0"
              >
                <FaPinterestP size={14} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-purple-700 hover:text-white transition shrink-0"
              >
                <FaYoutube size={14} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-purple-700 hover:text-white transition shrink-0"
              >
                <FaLinkedinIn size={14} />
              </a>
            </div>

            {/* App Badges */}
            <div className="flex flex-row sm:flex-col flex-wrap gap-2">
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="App Store"
                className="w-28 sm:w-32 h-auto cursor-pointer"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="w-28 sm:w-32 h-auto cursor-pointer"
              />
            </div>

            <div className="space-y-1 text-xs sm:text-sm font-medium break-words">
              <Link
                to="/hy/branches"
                className={
                  isActivePath('/hy/branches')
                    ? 'block text-[#6200ee] font-bold underline'
                    : 'block text-purple-700 hover:underline no-underline'
                }
              >
                {t('Բանկի հասցեները և աշխատաժամերը')}
              </Link>
              <Link
                to="/hy/contact"
                className={
                  isActivePath('/hy/contact')
                    ? 'block text-[#6200ee] font-bold underline'
                    : 'block text-purple-700 hover:underline no-underline'
                }
              >
                {t('Կապ մեզ հետ')}
              </Link>
              <p className="text-slate-800 pt-2 font-bold">+374 10 605555</p>
              <p className="text-slate-800 font-bold">8444</p>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer Banner */}
        <div className="border-t border-slate-200 pt-5 sm:pt-6 text-[10px] sm:text-[11px] text-slate-500 leading-relaxed flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 min-w-0">
          <p className="max-w-5xl break-words">
            {t(
              'Հարգելի\' այցելու, կայքի որևէ տեղեկատվության վերաբերյալ տարբեր լեզուներում անհամապատասխանության, ինչպես նաև ռուսերեն և անգլերեն լեզուներում ոչ ամբողջական նույնը տեսնելու դեպքում խնդրում ենք առաջնորդվել հայերեն տարբերակով։ «Էվոկաբանկ» ԲԲԸ-ն պատասխանատվություն չի կրում ինտերնետային կայքում հղված այլ անձանց ինտերնետային կայքերի բովանդակության ստուգման և արժանահավատության, այնտեղ տեղադրված գովազդների, ինչպես նաև երրորդ անձանց կողմից այդ կայքերում տեղադրված տեղեկատվության օգտագործման հնարավոր հետևանքների համար։'
            )}
          </p>
          <div className="flex items-center space-x-4 opacity-70 shrink-0">
            <span className="text-xs font-semibold text-slate-600">arca</span>
            <span className="text-xs font-semibold text-slate-600">fininfo</span>
          </div>
        </div>
      </div>
    </footer>
  );
}