import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home } from 'lucide-react';

export default function PaymentSystemsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  const paymentSystems = [
    {
      id: 'moneytun',
      name: 'MoneyTun',
      logo: 'https://www.evoca.am/images-cache/payment_systems/1/1738743146575/200x100.png',
      description: t(
        'MoneyTun-ը գործում է 2007 թվականից: Կազմակերպության նպատակը Ամերիկայի և Հայաստանի միջև ապահով ու պաշտպանված գործարքների ապահովումն է՝ հիմնված տասնամյակների փորձի վրա: Դրամական փոխանցումները կազմում են MoneyTun-ի կողմից մատուցվող ծառայությունների զգալի մասը:'
      ),
      supportPhone: '+374 10 27 72 85',
      schedule: [
        t('Երկուշաբթի-ուրբաթ 10:00-17:30'),
        t('Շաբաթ 10:00-14:00'),
        t('Կիրակի 10:00-13:00'),
      ],
    },
    {
      id: 'ria',
      name: 'Ria',
      logo: 'https://www.evoca.am/images-cache/payment_systems/1/16510581265332/200x100.png',
      description: t(
        'Գործում է 182 երկրի ավելի քան 509,000 սպասարկման կետերում: Փոխանցումները կատարվում են դոլարով և եվրոյով: Միջնորդավճարը գանձվում է՝ ըստ RIA համակարգի սահմանած սակագների:'
      ),
      supportPhoneLabel: t(
        'Ria Հաճախորդների սպասարկման հեռախոսահամար Հայաստանի համար՝'
      ),
      supportPhone: '+374 94 23 59 00',
      schedule: [t('Երկուշաբթի-ուրբաթ, 09:00-18:00'), t('(Երևանի ժամանակով)')],
      languages: t('ռուսերեն, անգլերեն'),
    },
    {
      id: 'ubpay',
      name: 'UBPay',
      logo: 'https://www.evoca.am/images-cache/payment_systems/1/17304660969195/200x100.png',
      description: t(
        'UBPay – ը արագ դրամական փոխանցումների համակարգ է նախատեսված ֆիզիկական անձանց միջև ոչ առևտրային դրամական փոխանցումների իրականացման համար: Համակարգի միջոցով կարող եք իրականացնել փոխանցումներ Հայաստանից դեպի ՌԴ և հակառակ ուղղությամբ:'
      ),
      supportPhone: '+374 43 00 49 35',
    },
    {
      id: 'intelexpress',
      name: 'IntelExpress',
      logo: 'https://www.evoca.am/images-cache/payment_systems/1/16133289933621/200x100.png',
      description: t(
        'Գործում է 90 երկրի ավելի քան 57,000 կետերում (Ռուսաստան, ԱՊՀ այլ երկրներ, Մեծ Բրիտանիա, Չինաստան, Եվրոպական երկրներ և այլն): Փոխանցումները կատարվում են ռուբլով, դոլարով և եվրոյով: Միջնորդավճարը գանձվում է՝ ըստ IntelExpress-ի սահմանած սակագների:'
      ),
      supportPhoneLabel: t('INTELEXPRESS Հաճախորդների սպասարկման հեռախոսահամար՝'),
      supportPhone: '+995 32 2 49 25 25',
    },
    {
      id: 'stak',
      name: 'STAK',
      logo: 'https://www.evoca.am/images-cache/payment_systems/1/17651707946608/200x100.png',
      description: t(
        '«ՍՏԱԿ» դրամական փոխանցումների հայաստանյան միասնական համակարգի գործունեության նպատակը ռեզիդենտ և ոչ ռեզիդենտ հաճախորդների համար պատշաճ որակի դրամական փոխանցումների իրականացման կազմակերպումն է: Համակարգը հնարավորություն է տալիս կատարել և ստանալ փոխանցումներ դոլարով և, ինչպես նաև եվրոյով:'
      ),
    },
    {
      id: 'moneygram',
      name: 'MoneyGram',
      logo: 'https://www.evoca.am/images-cache/payment_systems/1/17651703221475/200x100.png',
      description: t(
        'Գործում է 170 երկրի ավելի քան 125,000 կետերում: Արտերկրից Հայաստան փոխանցվում է դոլար և եվրո, իսկ Հայաստանից արտերկիր՝ միայն դոլար: Միջնորդավճարը գանձվում է ըստ MoneyGram-ի սահմանած սանդղակի:'
      ),
      supportPhoneLabel: t('MoneyGram Հաճախորդների սպասարկման հեռախոսահամար՝'),
      supportPhone: '1-800-926-9400',
    },
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        {/* Հեդերի միացումը */}
        <Header />

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար + ընթացիկ էջի ցուցիչ */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <nav className="flex items-center justify-between gap-2 h-12 text-xs sm:text-sm font-medium overflow-x-auto">
              <div className="flex space-x-5 sm:space-x-8 shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/transfers')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Դրամական փոխանցումներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/payment-systems')}
                  className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0 whitespace-nowrap"
                >
                  {t('Վճարային համակարգեր')}
                </button>
              </div>
              
            </nav>
          </div>
        </div>

        {/* ՀԱՑԻ ՓԽՈՒՐՆԵՐ (BREADCRUMBS) ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-12 sm:mb-16 min-w-0">
         

          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-5 sm:mb-8">
            <button
              type="button"
              onClick={() => handleNavigation('/')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center p-0"
            >
              <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/individuals')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Անհատ')}
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/transfers')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Փոխանցումներ')}
            </button>
            <span>›</span>
            <span className="text-purple-800 font-semibold bg-purple-100 px-2 py-0.5 rounded-md">
              {t('Վճարային համակարգեր')}
            </span>
          </div>

          {/* Title */}
          <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm border border-gray-100 mb-6 sm:mb-10 min-w-0">
           
            <h1 className="w-full text-2xl sm:text-4xl font-bold text-gray-900 leading-tight break-normal">
              {t('Վճարային համակարգեր')}
            </h1>
          </div>

          {/* Payment Systems Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 min-w-0">
            {paymentSystems.map((system) => (
              <div
                key={system.id}
                className="w-full min-w-0 bg-purple-50/30 border border-purple-100 rounded-2xl p-4 sm:p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="min-w-0">
                  {/* Logo Placeholder */}
                  <div className="flex justify-center items-center h-16 sm:h-20 mb-4 sm:mb-6 bg-white rounded-xl p-2 border border-purple-100/60">
                    <img
                      src={system.logo}
                      alt={system.name}
                      className="max-h-12 sm:max-h-16 max-w-full object-contain"
                    />
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed text-center mb-4 sm:mb-6 break-normal">
                    {system.description}
                  </p>
                </div>

                {/* Footer details per card */}
                {(system.supportPhone || system.schedule || system.languages) && (
                  <div className="border-t border-purple-100 pt-3.5 sm:pt-4 text-center text-xs space-y-2 break-normal min-w-0">
                    {system.supportPhone && (
                      <div>
                        <p className="font-semibold text-purple-900">
                          {system.supportPhoneLabel ||
                            `${system.name} ${t('Հաճախորդների սպասարկման հեռախոսահամար՝')}`}
                        </p>
                        <p className="font-bold text-purple-700 text-xs sm:text-sm mt-0.5">
                          {system.supportPhone}
                        </p>
                      </div>
                    )}

                    {system.schedule && (
                      <div className="pt-1">
                        <p className="font-semibold text-purple-900 mb-0.5">
                          {t('Աշխատանքային գրաֆիկ՝')}
                        </p>
                        {system.schedule.map((item, idx) => (
                          <p key={idx} className="text-gray-600">
                            {item}
                          </p>
                        ))}
                      </div>
                    )}

                    {system.languages && (
                      <div className="pt-1">
                        <p className="font-semibold text-purple-900 mb-0.5">
                          {t('Հաճախորդների աջակցության լեզուներ՝')}
                        </p>
                        <p className="text-gray-600">{system.languages}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Ֆութերի միացումը */}
      <Footer />
    </div>
  );
}