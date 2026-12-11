import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, FileText, Download } from 'lucide-react';

export default function EvocaTouchPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  const features = [
    t('Բացել բանկային հաշիվներ,'),
    t('Պատվիրել քարտ կամ բացել թվային քարտ վայրկյանների ընթացքում,'),
    t('Ստանալ վարկ,'),
    t('Ներդնել ավանդ,'),
    t('Կատարել փոխանցումներ հաշիվներին և քարտերին, ինչպես հայաստանյան, այնպես էլ արտերկրյա բանկերին,'),
    t('Կատարել բանկային փոխանցումներ և վճարումներ,'),
    t('Կատարել կոմունալ վճարումներ,'),
    t('Առցանց ստանալ ավտոմեքենաների տուգանքները և իրականացնել վճարումներ մեկ հպումով,'),
    t('Կատարել փոխանցումներ կոնտակտային տվյալներով,'),
    t('24/7 ուղղել հարցեր նամակի միջոցով:'),
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        {/* Հեդերի միացումը */}
        <Header />

        {/* ՀԱՑԻ ՓԽՈՒՐՆԵՐ (BREADCRUMBS) ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-12 sm:mb-16 min-w-0">
         

          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-5 sm:mb-6">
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
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0 text-gray-500"
            >
              {t('Անհատ')}
            </button>
            <span>›</span>
            <span className="text-purple-800 font-semibold bg-purple-100 px-2 py-0.5 rounded-md">
              EvocaTOUCH
            </span>
          </div>

          <div className="space-y-5 sm:space-y-6 min-w-0">
            {/* ՀԻՄՆԱԿԱՆ ԲՈՎԱՆԴԱԿՈՒԹՅԱՆ ԲԼՈԿ */}
            <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-10 lg:p-12 shadow-sm border border-gray-100 space-y-4 sm:space-y-6 text-gray-800 break-normal min-w-0">
             

              <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-3 sm:mb-6 leading-tight">
                EvocaTOUCH
              </h1>

              <p className="text-xs sm:text-lg leading-relaxed text-gray-600">
                {t(
                  'Շատերին թվում է՝ դժվար ու անիրական է ֆինանսական ոլորտում լինել կրեատիվ, սակայն Evocabank-ին տարիներ շարունակ հաջողվում է գտնել out of box լուծումներ և շուկային ներկայանալ նոր ու ժամանակակից պրոդուկտներով:'
                )}
              </p>

              <p className="text-xs sm:text-base leading-relaxed text-gray-600">
                {t(
                  'Այդ գաղափարների շարքից է նոր EvocaTOUCH հավելվածը, որն առանձնանում է ժամանակակից թվային լուծումներով ու հնարավորություններով:'
                )}
              </p>

              <p className="text-xs sm:text-base leading-relaxed text-gray-600">
                {t(
                  'EvocaTOUCH հավելվածն անվտանգ է, հարմար և նախատեսված է անմիջապես smartphone-ից մի շարք բանկային ծառայություններից օգտվելու համար: Կարևորելով հավելվածի անվտանգ օգտագործումն՝ Բանկն ապահովում է օգտատերերի մասին ինֆորմացիայի և կատարված գործարքների պաշտպանությունը՝ օգտագործելով գաղտնագրման վերջին տեխնոլոգիաները:'
                )}
              </p>

              <p className="text-xs sm:text-base leading-relaxed text-gray-600">
                {t(
                  'EvocaTOUCH հավելվածը կառուցված է այս պահին հայտնի ամենավերջին մոբայլ տեխնոլոգիաներով:'
                )}
              </p>

              <p className="text-xs sm:text-base leading-relaxed text-gray-600">
                {t(
                  'Հավելվածը գրվել է User Interface և User Experience նորագույն սկզբունքներով, ունի գունային 2 appearance՝ Dark և Light: Այն ավելի նման է facebook-ի կամ instagram-ի feed-ի՝ ամենակարևոր ու շատ օգտագործվող ֆունկցիաներն անմիջապես առաջին էջին են՝ Քարտեր, Հաշիվներ, Վարկեր, Ավանդներ: Օգտատերերը հնարավորություն ունեն ստեղծել Template-ներ, որի շնորհիվ բանկային փոխանցումները կատարվում են ավելի արագ ու հեշտ: Հնարավոր է ծանոթանալ Բանկի նորություններին ու ամենաակտուալ պրոդուկտներին՝ թերթվող story-ների միջոցով:'
                )}
              </p>

              <p className="text-xs sm:text-base leading-relaxed text-gray-600">
                {t(
                  'EvocaTOUCH հավելվածը 24/7 հասանելի է իր բոլոր օգտատերերին աշխարհի ցանկացած կետից, ցանկացած ժամի:'
                )}
              </p>

              <p className="text-xs sm:text-base leading-relaxed text-gray-600">
                {t(
                  'Նոր հավելվածն առաջարկում է գործառույթների լայն շրջանակ, որը ներառում է ամենօրյա բանկային գործընթացները՝ վերացնելով ֆիզիկական մասնաճյուղ այցելելու անհրաժեշտությունը: Առանց գրանցման և սպասարկման վճարի՝ օգտատերերը կարող են.'
                )}
              </p>

              <ul className="list-disc pl-4 sm:pl-6 space-y-1.5 sm:space-y-2 text-gray-600 text-xs sm:text-base">
                {features.map((item, index) => (
                  <li key={index} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>

              <p className="text-xs sm:text-base leading-relaxed text-gray-600 pt-2 sm:pt-4">
                {t(
                  'Հավելվածի հիմնական ուժեղ կողմերից մեկն անհատականացված բանկային ծառայության տրամադրումն է: Հաճախորդակենտրոն մոտեցման շնորհիվ Բանկը հնարավորություն է տալիս օգտատերերին հավելվածը հարմարեցնել իրենց նախասիրություններին և կարիքներին:'
                )}
              </p>

              <p className="text-xs sm:text-base leading-relaxed text-gray-600">
                {t(
                  'Հավելվածից օգտվելու հարմարավետությունն ու անվտանգությունը բարձրացնելու համար օգտատերը կարող է ակտիվացնել կենսաչափական նույնականացումը՝ օգտագործելով մատնահետքի կամ դեմքի ճանաչման համակարգերը: Բացի այդ, նոր հավելվածն առաջարկում է արագ և հեշտ ինտեգրում այլ ֆինանսական գործիքների հետ, ինչը թույլ է տալիս օգտատերերին կառավարել իրենց ֆինանսները մեկ հավելվածի միջոցով:'
                )}
              </p>

              <p className="text-xs sm:text-base leading-relaxed text-gray-600">
                {t(
                  'EvocaTOUCH-ի միջոցով օգտատերերը կարող են 24/7 հասանելիություն ունենալ իրենց ֆինանսներին, վերահսկել իրենց դրամական միջոցները, արագ ու անվտանգ գործարքներ կատարել աշխարհի ցանկացած կետից, ցանկացած ժամի:'
                )}
              </p>

              <p className="text-xs sm:text-base leading-relaxed font-semibold text-gray-900 pt-2">
                {t(
                  'EvocaTOUCH-ը պարզապես բանկային հավելված չէ. կարծում ենք, այն ձեզ համար դառնալու է ապրելակերպի մի մաս:'
                )}
              </p>
            </div>

            {/* ՓԱՍՏԱԹՂԹԵՐ */}
            <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-10 lg:p-12 shadow-sm border border-gray-100 min-w-0">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
                {t('Փաստաթղթեր')}
              </h2>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 shadow-xs border border-gray-100 flex items-center justify-between gap-3 sm:gap-4 hover:shadow-md transition-shadow min-w-0">
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 shrink-0">
                      <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span className="font-semibold text-gray-800 text-xs sm:text-base break-normal min-w-0">
                      {t(
                        'Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025թ.'
                      )}
                    </span>
                  </div>
                  <a
                    href="#download"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-50 hover:bg-purple-100 flex items-center justify-center text-purple-700 transition-colors shrink-0"
                  >
                    <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութերի միացումը */}
      <Footer />
    </div>
  );
}