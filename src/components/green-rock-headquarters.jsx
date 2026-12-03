import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function GreenRockNews() {
  const { t } = useTranslation();

  const relatedNews = [
    {
      id: 1,
      title: 'Գործարքների արգելափակում 1 կոճակով',
      date: '01.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17852444643548/428x321.png',
      alt: 'Block transactions',
      path: '/news/block-transactions',
    },
    {
      id: 2,
      title: 'Ba3 վարկանիշ Moody’s-ից Evocabank-ին',
      date: '18.08.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17870544210976/428x321.png',
      alt: "Moody's rating",
      path: '/news/moodys-rating',
    },
    {
      id: 3,
      title: 'Հայաստանում գործարկվեց Firebird AI-ի «ԱԲ գործարանը»',
      date: '11.08.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17864472573391/428x321.png',
      alt: 'Firebird AI',
      path: '/news/firebird-ai',
    },
  ];

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      {/* Հեդրը (Header) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
        {/* Վերադառնալ կոճակ և Հացի փշրանքներ (Breadcrumbs) */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 min-w-0">
          <Link
            to="/all-news"
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-800 px-3.5 py-2 rounded-xl transition-colors font-medium text-xs sm:text-sm w-fit shrink-0"
          >
            <svg
              className="w-4 h-4 rotate-180 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 min-w-0"
          >
            <Link
              to="/"
              aria-label={t('Գլխավոր')}
              className="hover:text-gray-900 transition-colors flex items-center shrink-0"
            >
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
            <span className="text-gray-900 font-medium shrink-0">{t('Բանկային')}</span>
            <span className="shrink-0">/</span>
            <span className="text-gray-900 font-medium break-words min-w-0">
              {t('Evocabank-ը և Green Rock-ը մեկնարկեցին...')}
            </span>
          </nav>
        </div>

        {/* Վերնագրի և բաների հատված */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gray-50 rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 border border-gray-100 min-w-0">
          <div className="space-y-4 sm:space-y-6 min-w-0">
            <span className="inline-block bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider w-fit">
              {t('Բանկային')}
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight break-words">
              {t('Evocabank-ը և Green Rock-ը մեկնարկեցին Բանկի նոր գլխամասի նախագիծը')}
            </h1>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'Evocabank-ը և Green Rock Management Group-ը ստորագրեցին համագործակցության հուշագիր՝ պաշտոնապես մեկնարկելով Բանկի նոր գլխամասի նախագիծը:'
              )}
            </p>
            <div className="text-xs sm:text-sm font-semibold text-gray-400">
              30.07.2026
            </div>
          </div>

          {/* Գլխավոր նկարի հատված */}
          <div className="flex justify-center w-full min-w-0">
            <div className="w-full max-w-full aspect-[4/3] sm:h-80 bg-purple-100 rounded-2xl overflow-hidden shadow-sm">
              <img
                src="https://www.evoca.am/images-cache/news/1/17854167235525/780x585.png"
                alt={t('Evocabank and Green Rock')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>

        {/* Հիմնական տեքստային բովանդակություն */}
        <div className="max-w-4xl space-y-5 sm:space-y-8 text-gray-700 leading-relaxed text-sm sm:text-base lg:text-lg min-w-0 break-words">
          <p>
            <strong className="text-purple-700 font-semibold">Evocabank</strong>
            {t('-ի Վարչության նախագահ')}{' '}
            <strong className="text-gray-900">{t('Կարեն Եղիազարյանը')}</strong>{' '}
            {t('և')} <strong className="text-gray-900">Green Rock Management Group</strong>
            {t('-ի գործադիր տնօրեն')}{' '}
            <strong className="text-gray-900">{t('Կատերինա Դանեկինյանն')}</strong>{' '}
            {t('ստորագրեցին')}{' '}
            <em className="italic">{t('համագործակցության հուշագիր')}</em>
            {t('՝ պաշտոնապես մեկնարկելով Բանկի նոր գլխամասի նախագծի իրականացումը:')}
          </p>

          <p>
            <strong className="text-purple-700 font-semibold">Evocabank</strong>
            {t('-ի նոր գլխամասը կկառուցվի')}{' '}
            <em className="text-gray-900 font-medium">{t('Երևանի Դեմիրճյան 14 հասցեում')}</em>{' '}
            {t(
              'և կմիավորի Բանկի բոլոր աշխատակիցներին մեկ ժամանակակից, միջազգային չափանիշներին համապատասխանող աշխատանքային միջավայրում: Նախագծի իրականացումը վստահված է'
            )}{' '}
            <strong className="text-gray-900">MVRDV</strong>{' '}
            {t('միջազգային ճարտարապետական բյուրոյին:')}
          </p>

          {/* Կարեն Եղիազարյանի մեջբերում */}
          <div className="bg-purple-50 border border-purple-100 rounded-2xl sm:rounded-3xl p-4 sm:p-8 space-y-3 sm:space-y-4 min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-purple-800 break-words">
              {t('Evocabank-ի Վարչության նախագահ Կարեն Եղիազարյան նշեց.')}
            </h3>
            <blockquote className="italic text-gray-700 border-l-4 border-purple-600 pl-3.5 sm:pl-4 space-y-3 break-words">
              <p>
                {t(
                  '«Այսօր խորհրդանշական օր է Բանկի համար: Մենք նշում ենք Բանկի զարգացման նոր փուլը: Բանկի նոր գլխամասը լինելու է միջազգային ստանդարտներին համապատասխանող կենտրոն, որը, վստահ եմ, նոր նշաձող է սահմանելու Երևանի քաղաքաշինական մշակույթում: Այս նոր կենտրոնը դառնալու է Բանկի նոր խորհրդանիշը, և այս պահն առանձնահատուկ իմաստ ունի, քանի որ այսօր մենք հավաքվել ենք Բանկի ներկայիս՝ շուրջ 35 տարի գործող գլխամասի մոտ: Մեր գործընկեր Green Rock Management Group-ի հետ մեզ երկար ճանապարհ է սպասվում, և համոզված եմ, որ արդյունքը կգերազանցի սպասելիքները»:'
                )}
              </p>
            </blockquote>
          </div>

          {/* Կատերինա Դանեկինյանի մեջբերում */}
          <div className="bg-gray-50 border border-gray-100 rounded-2xl sm:rounded-3xl p-4 sm:p-8 space-y-3 sm:space-y-4 min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 break-words">
              {t('Green Rock Management Group-ի գործադիր տնօրեն Կատերինա Դանեկինյան նշեց.')}
            </h3>
            <blockquote className="italic text-gray-700 border-l-4 border-gray-400 pl-3.5 sm:pl-4 space-y-3 break-words">
              <p>
                {t(
                  '«Այսօր կարևոր օր է ինչպես Evocabank-ի, այնպես էլ Green Rock-ի համար: Մենք նշում ենք Evocabank-ի նոր գլխամասի նախագծի պաշտոնական մեկնարկը Երևանում: Այս համագործակցության հուշագրի ստորագրումով մենք սկսում ենք նախագծի հաջորդ փուլը, որը հիմնված է ամուր գործընկերության, արդյունավետ համագործակցության, մանրակրկիտ պլանավորման և ընդհանուր արժեքների վրա: Evocabank-ն ունի իր նոր գլխամասի հստակ տեսլականը՝ ստեղծել ժամանակակից աշխատանքային միջավայր, որն արտացոլում է Բանկի ինքնությունը, աջակցում է աշխատակիցներին և նպաստում Բանկի հետագա զարգացմանը: Մենք հպարտ ենք, որ ղեկավարում ենք այս նախագծի իրականացումը՝ գաղափարից մինչև շինարարության ավարտ: Մեզ համար մեծ պատիվ է արժանանալ Evocabank-ի ղեկավարության վստահությանը, որի համար անկեղծ շնորհակալություն ենք հայտնում»:'
                )}
              </p>
            </blockquote>
          </div>

          <p>
            {t(
              'Միջոցառման ավարտին տեղի ունեցավ նախագծի մեկնարկը խորհրդանշող առաջին քայլը, կապսուլայի մեջ դրվեց'
            )}{' '}
            <strong className="text-purple-700 font-semibold">Evocabank</strong>
            {t('-ի նոր տեսլականը, որն ընկած է Բանկի նոր գլխամասի և')}{' '}
            <strong className="text-purple-700 font-semibold">Evocabank</strong>
            {t('-ի ապագա զարգացման հիմքում:')}
          </p>
        </div>

        {/* Այլ նորություններ բաժին */}
        <div className="space-y-4 sm:space-y-6 pt-8 sm:pt-12 border-t border-gray-100 min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 break-words">
            {t('Այլ նորություններ')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {relatedNews.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group min-w-0"
              >
                <div className="min-w-0">
                  <div className="w-full aspect-[4/3] bg-gray-200 overflow-hidden">
                    <img
                      src={item.image}
                      alt={t(item.alt)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                    />
                  </div>
                  <div className="p-4 sm:p-6 space-y-2 sm:space-y-3 min-w-0">
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug group-hover:text-purple-700 transition-colors break-words">
                      {t(item.title)}
                    </h3>
                  </div>
                </div>
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-gray-400 font-medium">
                  {item.date}
                </div>
              </Link>
            ))}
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