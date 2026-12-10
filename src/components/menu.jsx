import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Compass } from 'lucide-react';

export default function EvocaMenuDrawer({ onClose }) {
  const { t } = useTranslation();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('individual');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      if (onClose) {
        onClose();
      } else {
        window.history.back();
      }
    }, 300);
  };

  const menuData = {
    individual: [
      {
        title: t('Վարկեր'),
        links: [
          { name: t('Վարկեր'), path: '/hy/loans' },
          { name: t('Վարկային պատմություն և սքոր'), path: '/loans/credit-history' },
          { name: t('Կարևոր տեղեկատվություն'), path: '/loans/important-info' },
        ],
      },
      {
        title: t('Քարտեր'),
        links: [
          { name: t('Քարտեր'), path: '/cards' },
          { name: t('Քարտերի տրամադրում և սպասարկում'), path: '/hy/cards-provision-and-service' },
          { name: t('Սոցիալական ապահովության վճարային քարտեր'), path: '/hy/pension-cards' },
        ],
      },
      {
        title: t('Ավանդներ'),
        links: [
          { name: t('Ավանդներ'), path: '/deposits' },
          { name: t('Կարևոր տեղեկատվություն'), path: '/hy/deposits-important-information' },
        ],
      },
      {
        title: t('Հաշիվներ'),
        links: [
          { name: t('Evoca խնայողական հաշիվ'), path: '/accounts' },
          { name: t('Հաշիվների բացում և սպասարկում'), path: '/hy/account-opening-service' },
          { name: t('Առարկայազուրկ մետաղական հաշիվներ'), path: '/hy/unallocated-metal-accounts' },
          { name: t('Ոչ ռեզիդենտ հաճախորդների հեռավար սպասարկում'), path: '/hy/remote-service-for-non-resident-clients' },
        ],
      },
      {
        title: t('Փոխանցումներ'),
        links: [
          { name: t('Դրամական փոխանցումներ'), path: '/transfers' },
          { name: t('Վճարային համակարգեր'), path: '/hy/payment-systems' },
        ],
      },
      {
        title: t('Արժեթղթեր'),
        links: [
          { name: t('Ներդրումային ծառայություններ'), path: '/securities' },
          { name: t('Պարտատոմսեր'), path: '/hy/bonds' },
          { name: t('ՀԿՊ ծառայություններ'), path: '/hy/repo-services' },
          { name: t('Ռեպո/Հակադարձ Ռեպո գործարքներ'), path: '/hy/repo-reverse-repo' },
          { name: t('EvocaINVEST'), path: '/hy/evocalnvest' },
        ],
      },
    ],
    business: [
      {
        title: t('Վարկեր'),
        links: [{ name: t('Բիզնես վարկեր'), path: '/hy/business' }],
      },
      {
        title: t('Լիզինգ'),
        links: [
          { name: t('Evoca Leasing'), path: '/hy/leasing-evoca' },
          { name: t('Հատուկ առաջարկ'), path: '/hy/special-offer' },
        ],
      },
      {
        title: 'Հաշիվներ',
        links: [
          { name: t('Հաշիվների բացում և սպասարկում'), path: '/hy/business-account-opening-and-services' },
          { name: t('Առարկայազուրկ մետաղական հաշիվներ'), path: '/hy/business-unallocated-metal-accounts' },
        ],
      },
      {
        title: t('Ավանդներ'),
        links: [{ name: t('Դասական ավանդ'), path: '/hy/business-classical-deposit' }],
      },
      {
        title: t('Արժեթղթերի շուկա'),
        links: [
          { name: t('Ներդրումային ծառայություններ'), path: '/hy/business-investment-services' },
          { name: t('Պարտատոմսեր'), path: '/hy/business-bonds' },
          { name: t('ՀԿՊ ծառայություններ'), path: '/hy/business-repo-services' },
          { name: t('Ռեպո/Հակադարձ Ռեպո գործարքներ'), path: '/hy/business-repo-reverse' },
          { name: t('EvocaINVEST'), path: '/hy/business-evocainvest' },
        ],
      },
      {
        title: t('Առևտրի ֆինանսավորում'),
        links: [
          { name: t('Երաշխիք'), path: '/hy/guarantee' },
          { name: t('Ֆակտորինգային ֆինանսավորում'), path: '/hy/factoring-finance' },
          { name: t('Ակրեդիտիվ'), path: '/hy/letter-of-credit' },
          { name: t('Ինկասո'), path: '/hy/documentary-collection' },
        ],
      },
      {
        title: t('Դիջիթալ'),
        links: [
          { name: t('V-POS Տերմինալ'), path: '/hy/v-pos-terminal' },
          { name: t('POS Տերմինալ'), path: '/hy/pos-terminal' },
          { name: t('Սակագներ'), path: '/hy/tariffs' },
          { name: t('Տերմինալի տեղադրման հայտ'), path: '/hy/terminal-application' },
          { name: t('Evocabank Mobile POS` mPOS'), path: '/hy/evoca-mobile-pos' },
        ],
      },
      {
        title: t('Այլ'),
        links: [
          { name: t('Պահատուփեր'), path: '/hy/individual-safe-deposit-boxes' },
          { name: t('Փոխանցումներ'), path: '/hy/transfers' },
        ],
      },
    ],
    about: [
      {
        title: t('Evoca-ի մասին'),
        links: [
          { name: t('Ընդհանուր'), path: '/hy/about' },
          { name: t('Կառուցվածք'), path: '/hy/about/structure' },
          { name: t('Բաժնետերեր'), path: '/hy/about/shareholders' },
          { name: t('Ղեկավարություն'), path: '/hy/about/management' },
          { name: t('Գործընկերներ'), path: '/hy/about/partners' },
          { name: t('Մրցանակներ'), path: '/hy/about/awards' },
          { name: t('CSR'), path: '/hy/about/csr' },
          { name: t('Էվոկա ֆինանսական խումբ'), path: '/hy/about/group' },
        ],
      },
      {
        title: t('Սակագներ'),
        links: [
          { name: t('Վարկեր ֆիզիկական անձանց'), path: '/hy/about/tariffs' },
          { name: t('Վարկեր իրավաբանական անձանց'), path: '/hy/about/tariffs/corporate-loans' },
          { name: t('Միջնորդավճարների սակագները'), path: '/hy/about/tariffs/commissions' },
          { name: t('Ավանդների սակագներ'), path: '/hy/about/tariffs/deposits' },
          { name: t('Արխիվ'), path: '/hy/about/tariffs/archive' },
        ],
      },
      {
        title: t('Հաշվետվություններ'),
        links: [
          { name: t('Աուդիտորական եզրակացություն'), path: '/hy/about/reports' },
          { name: t('Ֆինանսական հաշվետվություններ'), path: '/hy/about/reports/financial' },
          { name: t('Ներդրողների համար'), path: '/hy/about/reports/investors' },
          { name: t('Կիսամյակային հաշվետվություն'), path: '/hy/about/reports/semiannual' },
          { name: t('Տարեկան հաշվետվություն'), path: '/hy/about/reports/annual' },
        ],
      },
      {
        title: t('Հայտարարություններ'),
        links: [
          { name: t('Հայտարարություններ'), path: '/hy/about/announcements' },
        ],
      },
    ],
    career: [
      {
        title: t('Evoca Լայֆ'),
        links: [
          { name: t('Մշակույթ'), path: '/hy/career' },
          { name: t('Առավելություններ'), path: '/hy/career-benefits' },
          { name: t('Հաճախ տրվող հարցեր'), path: '/hy/career-faq' },
          { name: t('Ինչպես ընդունվել աշխատանքի Evocabank-ում'), path: '/hy/how-we-hire' },
        ],
      },
      {
        title: t('Աշխատանք և պրակտիկա'),
        links: [
          { name: t('Աշխատանք Evoca-ում'), path: '/hy/work-at-evoca' },
          { name: t('Ուսումնական պրակտիկա'), path: '/hy/career/internship' },
          { name: t('EvocaBRIDGE'), path: '/hy/career/evocabridge' },
        ],
      },
    ],
  };

  const navItems = [
    { id: 'individual', label: t('Անհատ'), hasSubmenu: true },
    { id: 'business', label: t('Բիզնես'), hasSubmenu: true },
    { id: 'instant', label: t('Ակնթարթային վճարումներ'), hasSubmenu: false, path: '/hy/akntartayinvcharumner' },
    { id: 'about', label: t('Մեր մասին'), hasSubmenu: true },
    { id: 'news', label: t('Նորություններ'), hasSubmenu: false, path: '/all-news' },
    { id: 'blog', label: t('Բլոգ'), hasSubmenu: false, path: '/hy/blog' },
    { id: 'career', label: t('Կարիերա'), hasSubmenu: true },
  ];

  const activeNavLabel = navItems.find((n) => n.id === activeTab)?.label || '';

  return (
    <div
      className={`fixed inset-0 w-full max-w-full h-full bg-[#3d0075] text-white flex flex-col md:flex-row overflow-y-auto md:overflow-hidden overflow-x-clip z-50 transition-transform duration-500 ease-out ${
        isVisible ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {/* ՁԱԽ ՄԱՍ՝ Արձանի նկարը և հիմնական մենյուն */}
      <div className="w-full md:w-[32%] shrink-0 relative flex flex-col justify-between p-5 sm:p-8 md:p-12 overflow-hidden bg-[#18181b] min-w-0">
        {/* Ֆոնային նկար */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://www.evoca.am/img/left-photo.jpg"
            alt={t('Evoca ֆոնային նկար')}
            className="w-full h-full object-cover object-[center_35%] opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-[#18181b]/90" />
        </div>

        {/* Վերևի շերտ՝ լոգո և ընթացիկ էջի ցուցիչ */}
        <div className="relative z-10 flex items-center justify-between gap-2 md:justify-end md:pr-8 min-w-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white text-[11px] font-semibold max-w-[65%] md:hidden">
            <Compass className="w-3.5 h-3.5 shrink-0 text-purple-300" />
            <span className="truncate">{activeNavLabel}</span>
            <span className="text-purple-200 truncate">{location.pathname}</span>
          </div>

          <a href="/" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white no-underline shrink-0">
            evoca
          </a>
        </div>

        {/* Մենյուի կետեր՝ հեռախոսով հորիզոնական սահող շերտ, դեսկտոպով ուղղահայաց */}
        <div className="relative z-10 my-4 md:my-auto py-2 md:py-6 flex md:flex-col items-center md:items-end justify-start md:justify-center gap-2 md:gap-3 overflow-x-auto md:overflow-visible no-scrollbar md:pr-8 min-w-0">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;

            if (!item.hasSubmenu) {
              return (
                <div key={item.id} className="shrink-0 py-1 md:py-1.5">
                  <a
                    href={item.path}
                    className="text-gray-200 hover:text-purple-300 transition-colors text-xs sm:text-base md:text-lg font-medium no-underline block whitespace-nowrap px-2.5 py-1.5 md:px-0 md:py-0 rounded-lg bg-black/25 md:bg-transparent"
                  >
                    {item.label}
                  </a>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                onMouseEnter={() => setActiveTab(item.id)}
                className={`relative shrink-0 cursor-pointer py-1.5 px-3 md:px-0 md:py-1.5 flex items-center justify-end group select-none rounded-lg transition-colors ${
                  isActive ? 'bg-[#7c2ae8]/35 md:bg-transparent' : 'bg-black/25 md:bg-transparent'
                }`}
              >
                <span
                  className={`transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'text-purple-200 md:text-[#7c2ae8] font-bold text-xs sm:text-base md:text-xl'
                      : 'text-gray-200 group-hover:text-white text-xs sm:text-base md:text-lg font-medium'
                  }`}
                >
                  {item.label}
                </span>

                {isActive && (
                  <span className="hidden md:block absolute -right-12 w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[10px] border-r-[#5b00e0]" />
                )}
              </div>
            );
          })}
        </div>

        <div className="relative z-10 hidden md:block h-4" />
      </div>

      {/* ԱՋ ՄԱՍ՝ Փոխվող բաժիններ */}
      <div className="flex-1 bg-[#5b00e0] p-5 sm:p-8 md:p-16 md:overflow-y-auto relative flex flex-col justify-between min-w-0">
        {/* Փակելու (X) կոճակ */}
        <button
          type="button"
          onClick={handleClose}
          aria-label={t('Փակել')}
          className="absolute top-4 right-4 sm:top-6 sm:right-8 text-white hover:text-gray-200 text-xl sm:text-2xl font-light bg-white/10 md:bg-transparent border-none cursor-pointer w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-white/15 transition-all z-20"
        >
          ✕
        </button>

        {/* Բաժինների ցանց */}
        <div className="min-w-0 pt-2 md:pt-0">
          {/* Դեսկտոպ ընթացիկ բաժնի և էջի ցուցիչ */}
          <div className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-purple-100 text-xs font-semibold mb-6 max-w-full">
            <Compass className="w-3.5 h-3.5 shrink-0 text-purple-200" />
            <span className="truncate">{activeNavLabel}</span>
            <span className="text-purple-200/80 truncate">{location.pathname}</span>
          </div>

          <div
            key={activeTab}
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:gap-x-16 gap-y-6 sm:gap-y-10 pt-4 md:pt-2 max-w-4xl transition-opacity duration-300 min-w-0"
          >
            {menuData[activeTab]?.map((section, index) => (
              <div key={index} className="min-w-0">
                <h3 className="text-white font-bold text-base sm:text-lg mb-2.5 sm:mb-3.5 tracking-wide break-words">
                  {section.title}
                </h3>
                <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm text-white/90 list-none p-0 m-0 min-w-0">
                  {section.links.map((link, idx) => (
                    <li key={idx} className="min-w-0">
                      <a
                        href={link.path}
                        className="hover:text-white hover:underline transition-all no-underline text-white/85 block break-words leading-snug"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Ներքևի աջ մասի աջակցության կոճակ */}
        <div className="mt-8 sm:mt-12 pt-4 flex justify-end min-w-0">
          <a
            href="/chat"
            className="bg-[#4600ad] hover:bg-[#3a0091] text-white px-4 py-2.5 sm:px-5 rounded-t-xl rounded-bl-xl shadow-lg flex items-center gap-2.5 cursor-pointer transition-all no-underline max-w-full"
          >
            <span className="text-[11px] sm:text-xs font-medium truncate">
              {t('Գրեք մեզ, մենք օնլայն ենք !')}
            </span>
            <span className="w-2.5 h-2.5 bg-green-400 rounded-full shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}