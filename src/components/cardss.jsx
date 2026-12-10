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
        q: t('Ո՞րն է MasterCard և VISA քարտերի տարբերությունը:'),
        a: t('VISA և MasterCard վճարային համակարգերի միջև էական տարբերություն չկա: Երկուսն էլ միջազգային վճարային համակարգեր են, որոնք գործում են ամբողջ աշխարհում: Evocabank-ում կարելի է ձերք բերել MasterCard Standard, MasterCard Gold, MasterCard Business, ինչպես նաև Visa Classic, Visa Gold, Visa Infinite տեսակի contactless PayWave քարտեր՝ առանց Բանկ այցելելու՝ EvocaTOUCH հավելվածի միջոցով: Քարտերն առաքվում են ՀՀ տարածքում անվճար:Քարտերի տրամադրման և սպասարկման սակագներին կարելի է ծանոթանալ այստեղ:')
      },
      {
        q: t('Ի՞նչ առավելություններ ունեն Evocabank-ի քարտերը:'),
        a: t('Evocabank-ը տրամադրում է միջազգային VISA և MasterCard վճարային համակարգերի քարտեր, ArCa լոկալ քարտեր, ինչպես նաև ArCa MIR տեսակի քարտեր, որոնք սպասարկվում են Ռուսաստանի բոլոր քաղաքներում` ռուսաստանյան քարտերի սակագներով:VISA և MasterCard քարտերը միջազգային, չիպային քարտեր են, որոնք սպասարկվում են աշխարհի ավելի քան 210 երկրներում և ավելի քան 30 մլն. առևտրի կետերում:Evocabank-ում կարելի է ձերք բերել MasterCard Standard, MasterCard Gold, MasterCard Business, ինչպես նաև Visa Classic, Visa Gold և Visa Infinite տեսակի contactless PayWave քարտեր՝ առանց Բանկ այցելելու՝ EvocaTOUCH հավելվածի միջոցով:Կատարելով գնումներ Evocabank-ի քարտերով` կստանաք 2-44% զեղչ Հայաստանի առաջատար խանութ-սրահներում և ժամանցի վայրերում:արտի մնացորդին, քաղվածքին կարելի է հետևել Ձեզ անվճար տրամադրվող EvocaTOUCH հավելվածի միջոցով:')
      },
      {
        q: t('Ինչո՞ւ է երկար տևում քարտից քարտ փոխանցումը:'),
        a: t('Քարտից քարտ փոխանցումը բանկոմատի կամ arca.am կայքի միջոցով կատարվում է անմիջապես, սակայն քարտային հաշվին արտացոլվում է հաջորդ աշխատանքային օրը, իսկ EvocaTOUCH հավելվածի միջոցով քարտային հաշվից Evocabank-ի այլ քարտային հաշվին փոխանցելու դեպքում աշխատանքային ժամերին քարտին հասանելի է դառնում մինչև 1 ժամվա ընթացքում, իսկ ոչ աշխատանքային ժամերին` հաջորդ աշխատանքային օրը: Եթե ցանկանում եք, որ քարտային հաշվին փոխանցվող գումարը անմիջապես ակտիվանա քարտին, կարող եք գումարը փոխանցել հաշվարկային հաշվից:')
      },
      {
        q: t('Online փոխանցումները չեղարկելիս ե՞րբ է գումարը հետ նստում քարտին:'),
        a: t('Եթե օնլայն գնումը չեղարկվել է, գումարը քարտին հետ կմուտքագրվի 20 աշխատանքային օրվա ընթացքում: Ժամկետը պայմանավորված է այն փաստով, որ գործարքը միջազգային է:')
      },
      {
        q: t('Հնարավո՞ր է փոխել քարտի PIN ծածկագիրը:'),
        a: t('Քարտի PIN ծածկագիրը հնարավոր է փոխել Evocabank-ի բանկոմատների միջոցով: Պետք է հավաքել գործող PIN-ը, ընտրել Լրացուցիչ կոճակը և կատարել համապատասխան փոփոխությունները:')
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
              <span className="truncate">{t('Քարտեր')}</span>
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
                {t('Քարտեր')}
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