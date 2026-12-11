import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  const museums = [
    'Հայաստանի պատմության թանգարան',
    'Հայաստանի ազգային պատկերասրահ',
    'Ե. Չարենցի անվան գրականության և արվեստի թանգարան',
    'Հովհ. Շարամբեյանի անվան ժողովրդական ստեղծագործության կենտրոն',
    'Կոմիտասի թանգարան-ինստիտուտ',
    'Ռուսական արվեստի թանգարան',
    'Հայ և ռուս ժողովուրդների բարեկամության թանգարան',
    'Փայտարվեստի թանգարան',
    'Ն. Աղբալյանի անվան Սիսիանի պատմության թանգարան',
    'Հրազդանի երկրագիտական թանգարան',
    'Երվանդ Քոչարի թանգարան',
    'Հովհաննես Թումանյանի թանգարան',
    'Սերգեյ Փարաջանովի թանգարան',
    'Մարտիրոս Սարյանի տուն-թանգարան',
    'Եղիշե Չարենցի տուն-թանգարան',
    'Խաչատուր Աբովյանի տուն-թանգարան',
    'Օրբելի եղբայրների տուն-թանգարան',
    'Ալեքսանդր Սպենդիարյանի տուն-թանգարան',
    'Արամ Խաչատրյանի տուն-թանգարան',
    'Ավետիք Իսահակյանի տուն-թանգարան',
    'Պատմամշակութային արգելոց-թանգարանների և պատմական միջավայրի պահպանության ծառայություն',
  ];

  const theaters = [
    'Ա. Սպենդիարյանի անվան օպերայի և բալետի ազգային ակադեմիական թատրոն',
    'Գ. Սունդուկյանի անվան ազգային ակադեմիական թատրոն',
    'Կ. Ստանիսլավսկու անվան ռուսական պետական դրամատիկական թատրոն',
    'Հ. Պարոնյանի անվան երաժշտական կոմեդիայի պետական թատրոն',
    'Երևանի Հ. Թումանյանի անվան պետական տիկնիկային թատրոն',
    'Պետական կամերային երաժշտական թատրոն',
    'Երևանի խամաճիկների պետական թատրոն',
    'Համազգային պետական թատրոն',
    'Բեմարվեստի ազգային փորձարարական «Գոյ» կենտրոն',
    'Երևանի Փոքր թատրոն',
    'Երևանի մնջախաղի պետական թատրոն',
    'Գյումրու Վ. Աճեմյանի անվան պետական դրամատիկական թատրոն',
    'Վանաձորի Հ. Աբելյանի անվան պետական դրամատիկական թատրոն',
    'Արտաշատի Ա. Խարազյանի անվան պետական դրամատիկական թատրոն',
    'Գորիսի Վ. Վաղարշյանի անվան պետական դրամատիկական թատրոն',
  ];

  const classicalGroups = [
    'Հայաստանի պետական սիմֆոնիկ նվագախումբ',
    'Հայաստանի ազգային ֆիլհարմոնիկ նվագախումբ',
    'Հայաստանի պետական կամերային երգչախումբ',
    'Հայաստանի պետական կամերային նվագախումբ',
    'Կոմիտասի անվան ազգային քառյակ',
    '«Հովեր» պետական կամերային երգչախումբ',
    'Հայաստանի ազգային ակադեմիական երգչախումբ',
  ];

  const cinemas = ['Cinema Star', 'KinoPark', 'Moscow Cinema'];

  const outdoorEvents = [
    'GASTROFEST Dilijan (մայիսի 5-8)',
    'Expo food and drinks (մայիսի 19-21)',
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans overflow-x-hidden">
      {/* Header */}
      <Header />

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-12">
        {/* 1. Վերադարձի կոճակ և Breadcrumbs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5 sm:pb-6 min-w-0">
          {/* «Վերադառնալ» կոճակ */}
          <Link
            to="/hy/blog"
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all w-fit cursor-pointer text-xs sm:text-sm shadow-xs shrink-0"
          >
            <span className="text-base leading-none">←</span>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center space-x-1.5 sm:space-x-2 text-xs sm:text-sm text-gray-500 font-medium overflow-x-auto max-w-full pb-1 sm:pb-0"
          >
            <Link to="/" className="hover:text-purple-700 transition-colors flex items-center shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/hy/blog" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Բլոգ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/hy/blog/lifestyle-blogs" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Կենսակերպ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold truncate max-w-[160px] sm:max-w-xs">
              {t('Նվիրենք ամիսը մշակույթին')}
            </span>
          </nav>
        </div>

        {/* 2. Վերնագրի և մեծ նկարի բլոկ */}
        <div className="relative min-w-0">
          {/* Ձախ կողմի սոցիալական կոճակներ (Desktop-ի համար) */}
          <div className="hidden lg:flex flex-col space-y-2 absolute -left-14 top-0">
            <a
              href="#facebook"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">f</span>
            </a>
            <a
              href="#linkedin"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">in</span>
            </a>
            <a
              href="#instagram"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">ig</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Վերնագիր և կարճ նկարագրություն */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
              <Link
                to="/hy/blog/lifestyle-blogs"
                className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
              >
                <span className="w-4 h-3.5 sm:w-5 sm:h-4 bg-purple-900 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-sm md:text-base tracking-wide group-hover:text-purple-700 transition-colors">
                  {t('Կենսակերպ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Նվիրենք ամիսը մշակույթին')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Թատրոն, թանգարան, կինո, դասական համերգ, ցուցահանդես...')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                05.05.2022
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16515644843588/780x585.png"
                  alt={t('Նվիրենք ամիսը մշակույթին')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Մայիսը թատրոնի, թանգարանների, կինոյի, դասական համերգների և ցուցահանդեսների ամիս է: Նվիրենք ամիսը մշակույթին և բացօթյա միջոցառումներին:')}
          </p>
          <p className="break-words">
            {t('Իսկ մենք ձեզ կներկայացնենք ամսվա հետաքրքիր միջոցառումները:')}
          </p>

          <div className="rounded-2xl overflow-hidden max-w-md sm:max-w-lg mx-auto shadow-sm border border-purple-100 my-4">
            <img
              src="https://www.evoca.am/file_manager/Blog/Calendar/art.png"
              alt="Culture and Art in May"
              className="w-full h-auto object-cover"
            />
          </div>

          <p className="break-words">
            {t('Մայիսի 18-ը Երևան քաղաքի ամենասիրված օրերից է՝ Թանգարանների միջազգային օր և Թանգարանային գիշեր համաեվրոպական միջոցառումներով: Միջոցառումներին յուրաքանչյուր տարի միանում է ավելի քան 120 թանգարան և արվեստի կենտրոն. ժամանակացույցը կտեղադրենք շուտով:')}
          </p>
          <p className="break-words">
            {t('Իսկ մինչ այդ կարող եք ծանոթանալ')}{' '}
            <strong className="text-purple-700">{t('Հայաստանի թանգարաններին')}</strong>
            {t('՝')}
          </p>

          <ul className="space-y-2 pl-0.5 sm:pl-2">
            {museums.map((museum) => (
              <li key={museum} className="flex items-start space-x-2.5 sm:space-x-3">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                <span className="break-words">{t(museum)}</span>
              </li>
            ))}
          </ul>

          <p className="break-words">
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('Այստեղ')}
            </a>{' '}
            {t('կարող եք նաև կարդալ')}{' '}
            <strong className="text-purple-700">{t('Երևանի ամենասիրված 10 թանգարանների մասին')}</strong>
            {t(':')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Թատրոններ')}
          </h3>
          <p className="break-words">
            {t('Իսկ գիտե՞ք, որ Հայաստանում գործում է')}{' '}
            <strong className="text-purple-700">{t('50-ից ավելի թատրոնական կազմակերպություն')}</strong>
            {t('՝')}
          </p>

          <ul className="space-y-2 pl-0.5 sm:pl-2">
            {theaters.map((theater) => (
              <li key={theater} className="flex items-start space-x-2.5 sm:space-x-3">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                <span className="break-words">{t(theater)}</span>
              </li>
            ))}
          </ul>

          <p className="break-words">
            {t('Վերջին տասնամյակներում ՀՀ-ում անցկացվում են նաև')}{' '}
            <strong className="text-purple-700">{t('միջազգային թատրոնական փառատոններ')}</strong>
            {t(': Այնպես որ, եթե որոշել եք մայիսին դիտել թատրոնական որևէ ներկայացում, կարող եք ցանկին նախօրոք ծանոթանալ')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
            {t('.')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Դասական երաժշտություն')}
          </h3>
          <p className="break-words">
            {t('Հայաստանի մշակույթի կարևորագույն և ամենատարածված ուղղություններից է: Վերջին տարիներին Հայաստան են ժամանել համաշխարհային ճանաչելիության հարյուրավոր երաժշտեր: ՀՀ դասական երաժշտության կարևոր մասնակիցներն են՝')}
          </p>

          <ul className="space-y-2 pl-0.5 sm:pl-2">
            {classicalGroups.map((group) => (
              <li key={group} className="flex items-start space-x-2.5 sm:space-x-3">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                <span className="break-words">{t(group)}</span>
              </li>
            ))}
          </ul>

          <p className="break-words">
            {t('Մայիս ամսվա դասական համերգների ցանկին կարող եք ծանոթանալ')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
            {t(':')}
          </p>
          <p className="break-words">
            {t('Իսկ այժմ հայկական')} <strong className="text-purple-700">Jazz</strong>
            {t('-ի մասին. Հայաստանում ջազը տարածվել է 1930-ականներից, երբ Ցոլակ Վարդազարյանի գլխավորությամբ Մոսկվա կինոթատրոնի տարածքում տեղի էին ունենում ջազային համերգներ: 1938թ. ստեղծվեց Հայաստանի պետական ջազ նվագախումբը: Հայաստանում այսօր կան մի շարք ջազ-ակումբներ (')}{' '}
            <strong className="text-purple-700">
              Malkhas Jazz Club, Ulikhanyan Club, MEZZO Classic House Club, CLUB 12
            </strong>
            {t(') և նվագախմբեր, ինչպես նաև ջազ փառատոններ և ջազ օրեր:')}
          </p>
          <p className="break-words">
            {t('Մայիս ամսվա ջազային միջոցառումներին կարող եք ծանոթանալ')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
            {t(':')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Կինոթատրոն')}
          </h3>
          <p className="break-words">
            {t('Կինոթատրոն հաճախելը բոլոր ժամանակներում եղել է ժամանցի ամենասիրված միջոցներից մեկը: Եթե մայիս ամիսը որոշել եք անցկացնել ընկերների կամ ընտանիքի հետ կինոթատրոններում, կինոցանկերին ծանոթացեք ստորև՝')}
          </p>

          <ul className="space-y-2 pl-0.5 sm:pl-2">
            {cinemas.map((cinema) => (
              <li key={cinema} className="flex items-start space-x-2.5 sm:space-x-3">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                <span className="break-words">{cinema}</span>
              </li>
            ))}
          </ul>

          <p className="break-words">
            {t('Հիշեցնենք, որ վերջին տարիներին Հայաստանում կազմակերպվում են՝ «Ոսկե ծիրան», «Ռեանիմանիա» անիմացիոն, «ՄԵԿ ԿԱԴՐ» կարճ ֆիլմերի, «Ծիրանի Ծառ» վավերագրական ֆիլմերի և այլ միջազգային կինոփառատոններ:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Բացօթյա միջոցառումներ')}
          </h3>
          <p className="break-words">
            {t('Մայիս ամսին արդեն հաճելի է նաև բացօթյա միջոցառումների համար՝')}
          </p>

          <ul className="space-y-2 pl-0.5 sm:pl-2">
            {outdoorEvents.map((eventItem) => (
              <li key={eventItem} className="flex items-start space-x-2.5 sm:space-x-3">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                <span className="break-words">{t(eventItem)}</span>
              </li>
            ))}
          </ul>

          <p className="pt-4 border-t border-purple-50 font-bold text-purple-700 text-center break-words">
            {t('Մայիս ամսվա ընթացքում պարբերաբար կթարմացնենք միջոցառումների ցանկը!')}
          </p>
        </article>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-10 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {/* Քարտ 1 */}
            <Link
              to="/blog/lifestyle-blogs/monthly-recap-creation"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17683792444137/428x321.png"
                  alt={t('Habit Tracker')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Habit Tracker')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">05.01.2026</span>
              </div>
            </Link>

            {/* Քարտ 2 */}
            <Link
              to="/blog/lifestyle-blogs/top-5-christmas-markets-in-europe"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17658933558475/510x383.png"
                  alt={t('Եվրոպայի լավագույն 5 Christmas Market-ները')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Եվրոպայի լավագույն 5 Christmas Market-ները')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">16.12.2025</span>
              </div>
            </Link>

            {/* Քարտ 3 */}
            <Link
              to="/blog/lifestyle-blogs/black-friday-2025-complete-guide-by-evoca"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17639790235101/510x383.png"
                  alt={t('Սև ուրբաթի իրական գույնը')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Սև ուրբաթի իրական գույնը')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">24.11.2025</span>
              </div>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}