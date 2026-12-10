import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import { ChevronDown, ChevronUp, Compass } from 'lucide-react';

export default function FAQPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('bonds');
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  // Ձախ կողմի մենյուի կոճակներ և նրանց ուղիները կամ տաբերը
  const menuItems = [
    { id: 'bonds', label: t('Պարտատոմսեր'), path: '/help' },
    { id: 'career', label: t('Կարիերա'), path: '/help/faq-careers' },
    { id: 'mortgage', label: t('Հիփոթեքային վարկեր'), path: '/hy/mortgagee' },
    { id: 'consumer', label: t('Սպառողական վարկեր'), path: '/hy/consumer-loans' },
    { id: 'evocatouch', label: t('EvocaTouch'), path: '/hy/evocatouch' },
    { id: 'transfers', label: t('Փոխանցումներ'), path: '/hy/transfersss' },
    { id: 'cards', label: t('Քարտեր'), path: '/hy/cards' },
    { id: 'deposits', label: t('Ավանդներ'), path: '/hy/deposits' },
    { id: 'other', label: t('Այլ'), path: '/hy/other' }
  ];

  // Յուրաքանչյուր կատեգորիայի հարցերն ու պատասխանները
  const faqData = {
    bonds: [
      {
        q: t('Վստահելի՞ է արդյոք ավանդ ներդնելը Evocabank-ում:'),
        a: t('Evocabank-ը հիմնադրվել է 1990թ. և գործում է շուրջ 29 տարի: Բանկն իր գործունեության ընթացքում արժանացել է բազմաթիվ միջազգային մրցանակների և հանդիսանում է իր բոլոր հաճախորդների համար ազնիվ և վստահելի գործընկեր:Ի հավելումն, համաձայն «Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին» ՀՀ օրենքի` Evocabank-ում ներդրված բոլոր ավանդները երաշխավորված են Ավանդների փոխհատուցումը երաշխավորող հիմնադրամի կողմից:Ավանդների փոխհատուցումը երաշխավորող հիմնադրամի մասին մանրամասն տեղեկատվություն կարող եք գտնել այստեղ:')
      },
      {
        q: t('Ի՞նչ է ավանդների հատուցումը երաշխավորող հիմնադրամը:'),
        a: t('Ավանդների հատուցումը երաշխավորող հիմնադրամը (այսուհետ`Հիմնադրամ) շահույթ ստանալու նպատակ չհետապնդող իրավաբանական անձ է, որի հիմնադրման հիմնական նպատակը Հայաստանի Հանրապետության բանկային համակարգի կայունության և հուսալիության ապահովումն է` ֆիզիկական անձանց և անհատ ձեռնարկատերերի բանկային ավանդների հատուցումը երաշխավորելու միջոցով: Հիմնադրամի հիմնադիրը Հայաստանի Հանրապետության Կենտրոնական բանկն է:')
      },
      {
        q: t('Կարելի՞ է ավանդի գումարն օգտագործել պայմանագրի ժամկետից շուտ:'),
        a: t('Ժամկետից շուտ գումարի ելքագրումը համարվում է ավանդային պայմանագրի խզում, ինչի հետևանքով տեղի է ունենում հաշվեգրված տոկոսների վերահաշվարկ՝ համաձայն Բանկում գործող ավանդների ներգրավման պայմանների և սակագների:')
      },
      {
        q: t('Ի՞նչ է եկամտային հարկը, և որքա՞ն հարկ եմ վճարելու ավանդ ներդնելու դեպքում:'),
        a: t('ՀՀ օրենքի համաձայն՝ սկսած 1995թ. ապրիլի 1-ից բանկերը և այլ ֆինանսավարկային կազմակերպությունները պարտավոր են հաշվարկել և պահել եկամտային հարկ Ֆիզիկական անձանցից և անհատ ձեռնարկատերերից ներգրաված ավանդների դիմաց վճարվող տոկոսագումարից, որը կազմում է տոկոսագումարի 10%-ը:')
      }
    ]
  };

  const currentFaqs = faqData[activeTab] || [];

  return (
    <div className="w-full max-w-full overflow-x-clip bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <Header />

        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 mb-8 sm:mb-16 min-w-0">
          {/* Ընթացիկ էջի ցուցիչ */}
          <div className="mb-3 sm:mb-4 min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-semibold max-w-full">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{t('Ավանդներ')}</span>
              <span className="text-purple-600 truncate">{location.pathname}</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-5 sm:mb-8 break-words leading-snug">
            {t('Հաճախ տրվող հարցեր')}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 sm:gap-8 min-w-0">
            {/* Ձախ կողմի մենյու՝ հեռախոսով հորիզոնական սահող շերտ */}
            <div className="lg:col-span-1 min-w-0">
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-2.5 sm:p-4 flex lg:flex-col gap-1.5 lg:gap-1 overflow-x-auto lg:overflow-visible no-scrollbar">
                {menuItems.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => {
                      if (item.path) {
                        navigate(item.path);
                      } else {
                        setActiveTab(item.id);
                        setOpenAccordion(null);
                      }
                    }}
                    className={`w-auto lg:w-full shrink-0 text-left px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap lg:whitespace-normal transition-colors cursor-pointer bg-transparent border-none ${
                      activeTab === item.id && !item.path
                        ? 'text-purple-700 bg-purple-50'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Աջ կողմի բովանդակություն (Հարցեր և Պատասխաններ) */}
            <div className="lg:col-span-3 space-y-4 sm:space-y-6 min-w-0">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-4 min-h-[2rem] break-words">
                {t('Ավանդներ')}
              </h2>

              <div className="space-y-3 sm:space-y-4 min-w-0">
                {currentFaqs.map((faq, index) => (
                  <div
                    key={index}
                    className="border border-purple-200 rounded-2xl overflow-hidden bg-white shadow-sm transition-all min-w-0"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(index)}
                      className="w-full flex items-center justify-between gap-3 p-3.5 sm:p-5 text-left bg-transparent border-none cursor-pointer hover:bg-purple-50/50 transition-colors min-w-0"
                    >
                      <span className="font-semibold text-gray-900 text-sm sm:text-base break-words leading-snug">
                        {faq.q}
                      </span>
                      {openAccordion === index ? (
                        <ChevronUp className="w-5 h-5 text-purple-700 shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-purple-700 shrink-0" />
                      )}
                    </button>

                    {openAccordion === index && (
                      <div className="px-3.5 pb-4 pt-2.5 sm:px-5 sm:pb-5 sm:pt-3 border-t border-purple-100 bg-purple-50/20 text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed break-words">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}