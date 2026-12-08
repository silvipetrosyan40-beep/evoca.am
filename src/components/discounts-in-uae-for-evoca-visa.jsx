import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AdidasNews() {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      {/* Հեդրը (Header) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10 space-y-8 sm:space-y-12 w-full min-w-0">
        {/* Վերադառնալ կոճակ և Հացի փշրանքներ (Breadcrumbs) */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 min-w-0">
          <Link
            to="/all-news"
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-800 px-3.5 sm:px-4 py-2 rounded-xl transition-colors font-medium text-xs sm:text-sm w-fit shrink-0"
          >
            <svg className="w-4 h-4 rotate-180 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 min-w-0"
          >
            <Link to="/" aria-label={t('Գլխավոր')} className="hover:text-gray-900 transition-colors shrink-0">
              <svg className="w-4 h-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </Link>
            <span className="shrink-0">/</span>
            <Link to="/all-news" className="hover:text-gray-900 transition-colors shrink-0">
              {t('Նորություններ')}
            </Link>
            <span className="shrink-0">/</span>
            <span className="text-gray-900 font-medium shrink-0">{t('Պրոդուկտներ')}</span>
            <span className="shrink-0">/</span>
            <span className="text-gray-900 font-medium break-words min-w-0">
              {t('Շաաաաաատ զեղչեր ԱՄԷ-ում Evoca Visa քարտապանների համար')}
            </span>
          </nav>
        </div>

        {/* Վերնագրի և բաների հատված */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gray-50 rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 border border-gray-100 min-w-0">
          <div className="space-y-4 sm:space-y-6 min-w-0">
            <Link
              to="/news/products"
              className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
            >
              <span className="w-4 sm:w-5 h-3.5 sm:h-4 bg-fuchsia-500 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
              <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors break-words">
                {t('Պրոդուկտներ')}
              </span>
            </Link>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 leading-tight break-words">
              {t('Շաաաաաատ զեղչեր ԱՄԷ-ում Evoca Visa քարտապանների համար')}
            </h1>

            <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
              {t(
                'Ուղևորվո՞ւմ ես ԱՄԷ։ Վերցրու քո Evoca Visa քարտը և ստացիր շատ զեղչեր հյուրանոցներում, ռեստորաններում, խանութներում ու ժամանցային վայրերում։'
              )}
            </p>

            <div className="text-xs sm:text-sm font-semibold text-gray-400">15.04.2025</div>
          </div>

          {/* Գլխավոր նկարի հատված */}
          <div className="flex justify-center w-full min-w-0">
            <div className="w-full aspect-[4/3] bg-purple-100 rounded-2xl overflow-hidden shadow-sm">
              <img
                src="https://www.evoca.am/images-cache/news/1/17447167969525/780x585.png"
                alt={t('Շաաաաաատ զեղչեր ԱՄԷ-ում Evoca Visa քարտապանների համար')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>

        <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Եթե պլանավորում ես ճանապարհորդել ԱՄԷ, մենք քեզ համար լավ նորություն ունենք։')}
          </p>

          <p className="break-words">
            <strong className="text-purple-700 font-bold">{t('Evoca Visa քարտապանների')}</strong>
            {t(
              ' համար գործում են մի շարք առաջարկներ՝ սկսած մեծ զեղչերից ամենալավ ռեստորաններում ու հյուրանոցներում, մինչև բացառիկ արտոնություններ ժամանցի վայրերում ու շոփինգի կենտրոններում։'
            )}
          </p>

          <p className="font-bold text-gray-900 pt-2 break-words">
            {t('Ներկայացնում ենք ամենահետաքրքիր ու օգտակար առաջարկները․')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 break-words">
            {t('Հյուրանոցներ')}
          </h3>

          <p className="font-medium text-gray-900 break-words">
            {t('Վայելիր հանգիստդ լավագույն հյուրանոցներում՝ միաժամանակ օգտվելով լավագույն ռեստորաններից')}
          </p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-gray-700 break-words">
            <li>
              <strong className="text-purple-700 font-bold">{t('Kempinski Hotels & Resorts')}</strong>
              {t(' – 20% զեղչ հյուրանոցների ցանցում և ռեստորաններում')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Sheraton Mall of Emirates')}</strong>
              {t(' – ավելի բարձր՝ մինչև Deluxe դասի սենյակի անվճար տրամադրում, տրանսֆեր մինչև լողափ')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Aloft Dubai Greek')}</strong>
              {t(' – 20% զեղչ և ավելի բարձր՝ Savvy դասի սենյակի անվճար տրամադրում՝ ծովի տեսարանով')}
            </li>
          </ul>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-3 sm:pt-4 break-words">
            {t('Շոփինգ')}
          </h3>

          <p className="font-medium text-gray-900 break-words">
            {t('Եթե շոփինգի սիրահար ես, անպայման կօգտվես այս առաջարկներից')}
          </p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-gray-700 break-words">
            <li>
              <strong className="text-purple-700 font-bold">{t('Nail THAT կամ THAT Barber')}</strong>
              {t(
                ' – վճարիր 2,500 ԱՄԷ դիրհամ և ավելի Evoca Visa քարտով, գեղեցկության կամ խնամքի պրոցեդուրաների համար, ստացիր 30% զեղչ'
              )}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('AllSaints')}</strong>
              {t(' – վճարիր 1,000 ԱՄԷ դիրհամ և ավելի Evoca Visa քարտով, ստացիր 200 դիրհամ հաջորդ գնումների համար')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Psycho Bunny')}</strong>
              {t(' – վճարիր 1,000 ԱՄԷ դիրհամ և ավելի Evoca Visa քարտով, ստացիր 200 դիրհամ հաջորդ գնումների համար')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('LEGO Certified Stores')}</strong>
              {t(
                ' – վճարիր 699 ԱՄԷ դիրհամ և ավելի Evoca Visa քարտով, ստացիր նվեր սահմանափակ թողարկումով LEGO էքսկլյուզիվ հավաքածու'
              )}
            </li>
          </ul>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-3 sm:pt-4 break-words">
            {t('Կենսակերպ')}
          </h3>

          <p className="font-medium text-gray-900 break-words">
            {t('Թարմացրու ինտերիերդ նորաձև, հարմարավետ և ժամանակակից իրերով')}
          </p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-gray-700 break-words">
            <li>
              <strong className="text-purple-700 font-bold">{t('CB2')}</strong>
              {t(' – վճարիր 1,500 ԱՄԷ դիրհամ և ավելի Evoca Visa քարտով, խնայիր 300 դիրհամ')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Crate & Barrel')}</strong>
              {t(' – վճարիր 5,000 ԱՄԷ դիրհամ և ավելի Evoca Visa քարտով, խնայիր 1,000 դիրհամ')}
            </li>
          </ul>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-3 sm:pt-4 break-words">
            {t('Զվարճանք')}
          </h3>

          <p className="font-medium text-gray-900 break-words">
            {t('Բացահայտիր ամենահետաքրքիր վայրերը, վճարիր Evoca Visa քարտով և ստացիր զեղչեր')}
          </p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-gray-700 break-words">
            <li>
              <strong className="text-purple-700 font-bold">{t('Ski Dubai')}</strong>
              {t(' – վայելիր ձնային աշխարհը 18% զեղչով')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Snow Abu Dhabi')}</strong>
              {t(' – փակ դահուկային սպորտ 30% զեղչով')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Activate')}</strong>
              {t(' – այցելիր աշխարհում առաջին դինամիկ խաղային համալիր 16% զեղչով')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Magic Planet')}</strong>
              {t(' – 20% լրացուցիչ միավոր զվարճանքի կենտրոնի փաթեթների համար')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('iFly Dubai')}</strong>
              {t(' – 40% զեղչ սքայդայվինգի համար')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Dubai Aquarium (Dubai Mall)')}</strong>
              {t(' – վայելիր ստորջրյա աշխարհը. 30% զեղչ տոմսերի համար և 15% զեղչ սննդի, խմիչքի և հուշանվերների համար')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Sky Views Observatory (Dubai Mall)')}</strong>
              {t(' – 30% զեղչ տոմսերի համար և 15% զեղչ սննդի համար')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('KidZania Dubai (Dubai Mall)')}</strong>
              {t(' – 30% զեղչ տոմսերի համար և 15% զեղչ սննդի և խմիչքի համար')}
            </li>
          </ul>

          <p className="pt-2 break-words">
            {t('Առաջարկները հասանելի են ')}
            <strong className="text-purple-700 font-bold">
              {t('բոլոր Evoca Visa քարտապանների համար')}
            </strong>
            {t(' մինչև ')}
            <strong className="text-purple-700 font-bold">{t('հունիսի 30-ը')}</strong>
            {t(' և գործում են միայն հատուկ պայմաններով։')}
          </p>

          <p className="break-words">
            {t('Առաջարկի մանրամասները կարող եք տեսնել ')}
            <a href="#" className="text-purple-700 font-bold underline hover:text-purple-900 transition-colors">
              {t('այստեղ')}
            </a>
            {t('։')}
          </p>

          <p className="break-words">
            {t('Հաջորդ անգամ ԱՄԷ մեկնելիս մի մոռացիր քո ')}
            <a href="#" className="text-purple-700 font-bold underline hover:text-purple-900 transition-colors">
              {t('Evoca Visa քարտը')}
            </a>
            {t('՝ որպեսզի ճամփորդությունը լինի ոչ միայն հարմար, այլ նաև շահավետ։')}
          </p>

          <p className="break-words">
            {t('Իսկ եթե դեռ չունես ')}
            <a href="#" className="text-purple-700 font-bold underline hover:text-purple-900 transition-colors">
              {t('Evoca Visa քարտ')}
            </a>
            {t('՝ շտապիր ծանոթանալ և պատվիրել քո նախընտրած քարտը հենց հիմա։')}
          </p>
        </article>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-8 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {/* Քարտ 1 */}
            <Link
              to="/products/evocabank-introduced-the-arca-unionpay-co-badged-card"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17901528701371/428x321.png"
                  alt={t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">23.09.2026</span>
              </div>
            </Link>

            {/* Քարտ 2 */}
            <Link
              to="/products/pay-with-evoca-cards-at-rien-a-porter-get-cashback"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17901523859882/428x321.png"
                  alt={t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">21.09.2026</span>
              </div>
            </Link>

            {/* Քարտ 3 */}
            <Link
              to="/news/back-to-school-cashback"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17873217684586/428x321.png"
                  alt={t('Դեպի նոր ուսումնական տարի՝ մինչև 23% cashback-ով')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Դեպի նոր ուսումնական տարի՝ մինչև 23% cashback-ով')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">21.08.2026</span>
              </div>
            </Link>
          </div>
        </div>
      </main>

      {/* Ֆութերը (Footer) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}