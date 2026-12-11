import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import { Home, FileText, Download } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

export default function EvocaTouchPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  const reviews = [
    {
      id: 1,
      text: t(
        'Հայաստանի իրականության մեջ բացառիկ հրաշք բանկ։ Միայն այս հնարավորությունը ընձեռելով երիտասարդ ընտանիքներին՝ նման ցածր տոկոսով բնակարան ձեռք բերել, արժանի է մեծ հարգանքի։ Շնորհակալ ենք, որ Դուք կաք։'
      ),
      name: t('Սուսաննա Վանյան'),
      role: t('Հաճախորդ'),
    },
    {
      id: 2,
      text: t(
        'Գերազանց սպասարկում, ընտիր ու հավես անձնակազմ Ազատության մասնաճյուղում: Վարկային բաժնից շատ շնորհակալ եմ, վարկս ձևակերպվեց առանց ավելորդ քաշքշուկների՝ հեշտ, արագ, որակով: Սպասարկման...'
      ),
      name: t('Նունե Գևորգյան'),
      role: t('Հաճախորդ'),
    },
    {
      id: 3,
      text: t(
        'Դեպի նոր իրականություն. ահա թե ուր ենք մենք շարժվում՝ ամեն մի նախագիծ Evocabank-ի հետ հաջողությամբ ավարտելիս: Ավելի քան 5 տարի համագործակցելով՝ կարելի է ասել, որ միասին անցել ենք մի մեծ ճանապարհ՝ լի...'
      ),
      name: t('Արամ Ազարյան'),
      role: t('Indigo Branding-ի հիմնադիր'),
    },
    {
      id: 4,
      text: t(
        'Լավագույն նորարարական և թվային բանկ՝ լավագույն ծառայություններով և անձնակազմով:'
      ),
      name: t('Էլեն Վարդանյան'),
      role: t('Հաճախորդ'),
    },
    {
      id: 5,
      text: t(
        'Բանկ, որ իր բրենդինգի շքեղ միջոցառումով ու աշխատանքային ձևաչափով բանկային ոլորտում ամրապնդեց որակ ու ճաշակ թելադրեց: Evocabank-ն առաջին իսկ վայրկյանից ստիպեց նորովի և ժամանակակից...'
      ),
      name: t('Կամո Թովմասյան'),
      role: t('KAMOBLOG մեդիա-հարթակի հիմնադիր, influencer'),
    },
  ];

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

  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        {/* ՀԵԴԵՐ - IMPORT-ՈՎ */}
        <Header />

        {/* ՀԱՑԻ ՓԽՈՒՐՆԵՐ (BREADCRUMBS) ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-12 sm:mb-16 space-y-6 sm:space-y-8 min-w-0">
         

          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">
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
              onClick={() => handleNavigation('/hy/about')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0 text-gray-500"
            >
              {t('Մեր մասին')}
            </button>
            <span>›</span>
            <span className="text-purple-800 font-semibold bg-purple-100 px-2 py-0.5 rounded-md">
              EvocaTOUCH
            </span>
          </div>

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

            <ul className="space-y-2.5 sm:space-y-3 text-gray-600 text-xs sm:text-base list-none p-0 m-0">
              {features.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 sm:gap-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-1.5 sm:mt-2 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-xs sm:text-base leading-relaxed text-gray-600 pt-2 sm:pt-4">
              {t(
                'Հավելվածի հիմնական ուժեղ կողմերից մեկն անհատականացված բանկային ծառայության տրամադրումն է: Հաճախորդակենտրոն մոտեցման շնորհիվ Բանկը հնարավորություն է տալիս օգտատերին հավելվածը հարմարեցնել իրենց նախասիրություններին և կարիքներին:'
              )}
            </p>

            <p className="text-xs sm:text-base leading-relaxed text-gray-600">
              {t(
                'Հավելվածից օգտվելու հարմարավետությունն ու անվտանգությունը բարձրացնելու համար օգտատերը կարող է ակտիվացնել կենսաչափական նույնականացումը՝ օգտագործելով մատնահետքի կամ դեմքի ճանաչման համակարգերը: Բացի այդ, նոր հավելվածն առաջարկում է արագ և հեշտ ինտեգրում այլ ֆինանսական գործիքների հետ, ինչը թույլ է տալիս օգտատատերերին կառավարել իրենց ֆինանսները մեկ հավելվածի միջոցով:'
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
            <h2 className="text-lg sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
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

          {/* ՀԱՃԱԽՈՐԴՆԵՐԻ ԿԱՐԾԻՔՆԵՐԻ ՍԼԱՅԴԵՐ */}
          <div className="w-full max-w-7xl mx-auto my-6 sm:my-12 bg-[#FBF9FD] rounded-2xl sm:rounded-3xl p-5 sm:p-14 relative overflow-hidden shadow-sm border border-purple-50 min-w-0">
            {/* Ձախ կողմի նկարներ */}
            <div className="hidden md:block absolute left-6 top-6 sm:left-12 sm:top-10 pointer-events-none z-10">
              <img
                src="https://www.evoca.am/img/reviews/hand2.png"
                alt="Hand 2"
                className="w-20 sm:w-28 object-contain drop-shadow-md"
              />
            </div>
            <div className="hidden md:block absolute left-10 bottom-8 pointer-events-none z-10">
              <img
                src="https://www.evoca.am/img/reviews/z-purple.png"
                alt="Z Purple"
                className="w-6 sm:w-8 object-contain"
              />
            </div>

            {/* Աջ կողմի նկարներ */}
            <div className="hidden md:block absolute right-6 top-6 sm:right-12 sm:top-10 pointer-events-none z-10">
              <img
                src="https://www.evoca.am/img/reviews/hand1.png"
                alt="Hand 1"
                className="w-20 sm:w-28 object-contain drop-shadow-md"
              />
            </div>
            <div className="hidden md:block absolute right-10 bottom-8 pointer-events-none z-10">
              <img
                src="https://www.evoca.am/img/reviews/z-violet.png"
                alt="Z Violet"
                className="w-8 sm:w-10 object-contain"
              />
            </div>

            {/* Կարծիքների Սլայդեր (Swiper) */}
            <div className="max-w-3xl mx-auto px-1 sm:px-6 relative z-20 min-w-0">
              <Swiper
                modules={[Autoplay, Pagination]}
                spaceBetween={20}
                slidesPerView={1}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                onSlideChange={(swiper) => setActiveReviewIndex(swiper.realIndex)}
                className="pb-6 sm:pb-8"
              >
                {reviews.map((rev) => (
                  <SwiperSlide key={rev.id}>
                    <div className="flex flex-col items-center text-center space-y-4 sm:space-y-6">
                      {/* Աստղեր */}
                      <div className="flex gap-1 text-amber-400 text-base sm:text-xl">
                        {'★★★★★'}
                      </div>

                      {/* Տեքստը մեջբերման նշաններով */}
                      <div className="relative px-4 sm:px-12">
                        <span className="absolute -left-1 sm:-left-2 -top-2 text-[#6400DC] text-2xl sm:text-3xl font-serif">
                          “
                        </span>
                        <p className="text-neutral-700 text-xs sm:text-lg leading-relaxed font-medium break-normal">
                          {rev.text}
                        </p>
                        <span className="absolute -right-1 sm:-right-2 -bottom-3 sm:-bottom-4 text-[#6400DC] text-2xl sm:text-3xl font-serif">
                          ”
                        </span>
                      </div>

                      {/* Հաճախորդի տվյալներ */}
                      <div className="pt-1 sm:pt-2 space-y-0.5 sm:space-y-1">
                        <h4 className="font-bold text-neutral-900 text-xs sm:text-base">
                          {rev.name}
                        </h4>
                        <p className="text-[11px] sm:text-xs text-neutral-500">
                          {rev.role}
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Կետավոր ցուցիչներ (Pagination dots) */}
              <div className="flex justify-center items-center gap-2 mt-3 sm:mt-4">
                {reviews.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2 sm:h-2.5 rounded-full transition-all duration-300 ${
                      activeReviewIndex === idx
                        ? 'w-6 sm:w-8 bg-[#6400DC]'
                        : 'w-2 sm:w-2.5 bg-neutral-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* ՖՈՒԹԵՐ - IMPORT-ՈՎ */}
      <Footer />
    </div>
  );
}