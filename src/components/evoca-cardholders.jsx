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
              {t('Ամենամեծ ակցիան Evoca Visa քարտապանների համար')}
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
              {t('Ամենամեծ ակցիան Evoca Visa քարտապանների համար')}
            </h1>

            <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
              {t('Evoca Visa քարտապա՜ն, այսպիսի մասշտաբային ակցիա դժվար էլ գտնես։ Այս անգամ քեզ համար այնքան շատ զեղչեր ունենք:')}
            </p>

            <div className="text-xs sm:text-sm font-semibold text-gray-400">26.08.2024</div>
          </div>

          {/* Գլխավոր նկարի հատված */}
          <div className="flex justify-center w-full min-w-0">
            <div className="w-full aspect-[4/3] bg-purple-100 rounded-2xl overflow-hidden shadow-sm">
              <img
                src="https://www.evoca.am/images-cache/news/1/1724744341029/780x585.png"
                alt={t('Ամենամեծ ակցիան Evoca Visa քարտապանների համար')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>

        <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Շտապիր խանութից սրճարան, սպայից մարզասրահ, պասիվ հանգստից էքստրիմ, որ հասցնես ամեն ինչից օգտվել…')}
          </p>

          <p className="break-words">{t('Լաաաավ, չենք ձգձգում, սկսիր ծանոթանալ մեր զեղչերին:')}</p>

          <p className="break-words">{t('Քեզ համար հատուկ խմբավորել ենք, որ արագ գտնես քո նախընտրածը:')}</p>

          {/* 1. Խանութ-սրահներ */}
          <div className="space-y-3 pt-2 min-w-0">
            <h3 className="text-lg sm:text-xl font-bold text-purple-800 text-center break-words">
              {t('1. Խանութ-սրահներ')}
            </h3>
            <p className="break-words">{t('Շոփինգի սիրահարներ, այս խումբը քեզ համար ենք առանձնացրել:')}</p>
            <p className="break-words">
              {t('Մինչև դեկտեմբերի 31-ը կատարիր գնումներ ստորև նշված խանութ-սրահներից, վճարիր քո Evoca Visa քարտով և ստացիր 10% զեղչ․')}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
              <li>
                <strong>COLE HAAN</strong> {t('(քարտեր՝ Evoca Visa Gold, Evoca Visa Infinite)')}
              </li>
              <li>
                <strong>Jackand Jones</strong> {t('(քարտեր՝ Evoca Visa Gold, Evoca Visa Infinite)')}
              </li>
              <li>
                <strong>Levi&apos;s</strong> {t('(քարտեր՝ Evoca Visa Gold, Evoca Visa Infinite)')}
              </li>
              <li>
                <strong>New Balance</strong> {t('(քարտեր՝ Evoca Visa Gold, Evoca Visa Infinite)')}
              </li>
              <li>
                <strong>Puma</strong> {t('(քարտեր՝ Evoca Visa Gold, Evoca Visa Infinite)')}
              </li>
              <li>
                <strong>Lee Wrangler</strong> {t('(քարտեր՝ Evoca Visa Gold, Evoca Visa Infinite)')}
              </li>
            </ul>
          </div>

          {/* 2. Սրճարաններ */}
          <div className="space-y-3 pt-3 sm:pt-4 min-w-0">
            <h3 className="text-lg sm:text-xl font-bold text-purple-800 text-center break-words">
              {t('2. Սրճարաններ')}
            </h3>
            <p className="break-words">{t('Քեզ համար բերել ենք նաև ֆենսի սրճարաններ, որտեղ կարող ես ստանալ մեծ զեղչեր:')}</p>
            <p className="break-words">{t('Մինչև դեկտեմբերի 31-ը վճարիր Evoca Visa Gold, Evoca Visa Infinite քարտերով և ստացիր՝')}</p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
              <li>
                <strong>Pipl</strong> - {t('10% զեղչ նախաճաշի համար: Զեղչը գործում է ամեն օր՝ ժամը 9:30-ից մինչև 12:00')}
              </li>
              <li>
                <strong>The Lodge</strong> - {t('10% զեղչ')}
              </li>
              <li>
                <strong>PAUL Armenia</strong> - {t('10% զեղչ')}
              </li>
              <li>
                <strong>Square One</strong> - {t('15% զեղչ')}
              </li>
              <li>
                <strong>Cinnabon Armenia</strong> - {t('15% զեղչ')}
              </li>
              <li>
                <strong>Segafredo Armenia</strong> - {t('15% զեղչ միայն սուրճի տեսականու համար')}
              </li>
              <li>
                <strong>Prepa</strong> -{' '}
                {t(
                  "5% cashback' միայն Evoca Visa Infinite քարտերով վճարելիս: Գնումներ կատարելիս դիմիր Prepa բոնուսային քարտի համար և ակտիվացրու այն: Ստացված cashback-ը կարող եսօգտագործել հաջորդ գնումների ժամանակ"
                )}
              </li>
            </ul>
          </div>

          {/* 3. Խնամք */}
          <div className="space-y-3 pt-3 sm:pt-4 min-w-0">
            <h3 className="text-lg sm:text-xl font-bold text-purple-800 text-center break-words">
              {t('3. Խնամք')}
            </h3>
            <p className="break-words">
              {t('Դե իհարկե չենք մոռանում խնամքի մասին: Մինչև դեկտեմբերի 31-ը վճարիր Evoca Visa Gold, Evoca Visa Infinite քարտերով և ստացիր՝')}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
              <li>
                <strong>AKG More Than A Pharmacy</strong> - {t('10% զեղչ, ստանալու համար հարկավոր է տրամադրել ')}{' '}
                <strong>WOPAKG</strong> {t('պրոմոկոդը')}
              </li>
            </ul>

            <p className="text-xs sm:text-sm text-gray-600 pt-2 break-words">
              {t(
                'Մասնակից ապրանքանիշեր՝ Jowae, Eucerin, CL, Nuxe, Rocs, Attirance, Royal Comfort pampers, PilloComfort pampers, PilloPremium pampers, Suavinex, Alkmene, Aldo Vandini, Parsa, Batiste, Biolane, La Cure Beaute, Segreta, Prim, EI. , The Body Shop, Apivita, Monsieur Barbier, Cumlaude, Revolution, Uriage, Embryolisse, Hello Nature, Matchstick Monkey, Mincer Pharma, Cerave, Sonisk, The Ordinary:'
              )}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 pt-2 break-words">
              <li>
                <strong>The Body Shop</strong> - {t('10% զեղչ, ստանալու համար հարկավոր է տրամադրել ')}{' '}
                <strong>WOPTBS</strong> {t('պրոմոկոդը')}
              </li>
            </ul>

            <p className="pt-2 break-words">
              {t('Առաջարկը գործում է ապրանքանիշի ողջ տեսականու համար այն քարտապանների համար:')}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
              <li>
                <strong>Sirun Ankyun</strong> - {t('վաուչեր քո հաջորդ գնումների համար')}
              </li>
            </ul>

            <p className="break-words">{t('Վաուչերի գումարը կախված է քո կատարած գնումների չափից՝')}</p>
            <ol className="list-decimal pl-5 sm:pl-6 space-y-1 break-words">
              <li>{t('50,000 դրամ գնումների դեպքում տրամադրվում է վաուչեր՝ 5,000 դրամի չափով')}</li>
              <li>{t('70,000 դրամ գնումների դեպքում տրամադրվում է վաուչեր՝ 7,000 դրամի չափով')}</li>
            </ol>
          </div>

          {/* 4. Սպորտ, հանգիստ և էքստրիմ */}
          <div className="space-y-3 pt-3 sm:pt-4 min-w-0">
            <h3 className="text-lg sm:text-xl font-bold text-purple-800 text-center break-words">
              {t('4. Սպորտ, հանգիստ և էքստրիմ')}
            </h3>
            <p className="break-words">
              {t(
                'Այս խումբն ամենայուրահատուկն է, որովհետև այն կհետաքրքրի և՛ սպորտի, և՛ էքստրիմի սիրահարներին: Այստեղ նաև պասիվ հանգստի սիրահարներն ունեն զեղչեր: Վճարիր Evoca Visa քարտերով և ստացիր՝'
              )}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
              <li>
                <strong>Ararat Golf ակումբ</strong> - {t('15% զեղչ')}
              </li>
            </ul>
            <p className="text-xs sm:text-sm text-gray-600 break-words">
              {t(
                'Առաջարկը գործում է մինչև հոկտեմբերի 31-ը՝ միայն Evoca Visa Infinite քարտերով վճարելու դեպքում: Զեղչը չի տարածվում սննդի և խմիչքի վրա:'
              )}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 pt-2 break-words">
              <li>
                <strong>Pure Pilates</strong> - {t('15% զեղչ')}
              </li>
            </ul>
            <p className="text-xs sm:text-sm text-gray-600 break-words">
              {t('Առաջարկը գործում է մինչև դեկտեմբերի 31-ը՝ միայն Evoca Visa Infinite քարտերով վճարելու դեպքում:')}
            </p>
            <p className="text-xs sm:text-sm text-gray-600 break-words">
              {t(
                'Քարտապանները կարող են օգտվել առաջարկից մեկ անգամ: Այս առաջարկը հասանելի է Pure Pilates-ի նոր հաճախորդների համար: Գործող հաճախորդները չեն կարող օգտվել առաջարկից: Երկարաժամկետ բաժանորդագրություն գնելիս՝ քարտապանն առնվազն մեկ ամիս հնարավորություն է ստանում հյուրին հրավիրել դասի:'
              )}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 pt-2 break-words">
              <li>
                <strong>Apricot հյուրանոց</strong> - {t('արտոնություններ')}
              </li>
            </ul>
            <p className="text-xs sm:text-sm text-gray-600 break-words">
              {t(
                'Առաջարկը գործում է մինչև դեկտեմբերի 31-ը: Գյումրու, Երևանի և Աղվերանի Apricot հյուրանոցներում Evoca Visa Gold, Evoca Visa Infinite քարտերով վճարումներ կատարող քարտապանը ստանում է հետևյալ արտոնությունները՝'
              )}
            </p>
            <ol className="list-decimal pl-5 sm:pl-6 space-y-1 text-xs sm:text-sm text-gray-600 break-words">
              <li>{t('Հնարավորության դեպքում օգտվել վաղաժամ գրանցման հնարավորությունից մինչև 4 ժամ առաջ,')}</li>
              <li>{t('Հնարավորության դեպքում ուշ դուրս գալ համարից՝ մինչև 4 ժամ հետո,')}</li>
              <li>{t('Անվճար սենյակի դասի բարձրացում հյուրանոցում՝ կախված առկայությունից:')}</li>
            </ol>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 pt-2 break-words">
              <li>
                <strong>Apaga Resort</strong> - {t('արտոնություններ')}
              </li>
            </ul>
            <p className="text-xs sm:text-sm text-gray-600 break-words">
              {t(
                'Առաջարկը գործում է մինչև դեկտեմբերի 31-ը: Evoca Visa Gold, Evoca Visa Infinite քարտերով վճարումներ կատարող քարտապանը ստանում է հետևյալ արտոնությունները՝'
              )}
            </p>
            <ol className="list-decimal pl-5 sm:pl-6 space-y-1 text-xs sm:text-sm text-gray-600 break-words">
              <li>{t('Նվեր՝ Darman ապրանքանիշի բուսական թեյերի հավաքածու և ձեռագործ շոկոլադ,')}</li>
              <li>{t('Առկայության դեպքում սենյակի դասի բարձրացման հնարավորություն:')}</li>
            </ol>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 pt-2 break-words">
              <li>
                <strong>Yell Extreme Park</strong> - {t('արտոնություններ')}
              </li>
            </ul>
            <p className="text-xs sm:text-sm text-gray-600 break-words">
              {t(
                'Առաջարկը գործում է մինչև դեկտեմբերի 31-ը: Evoca Visa Gold, Evoca Visa Infinite քարտերով վճարումներ կատարող քարտապանը ստանում է հետևյալ արտոնությունները՝'
              )}
            </p>

            <p className="pt-2 break-words">
              {t('«Zip Line» տոմսը «Special Adventure Pass» տոմսով թարմացնելու հնարավորություն:')}
            </p>
            <p className="font-semibold pt-1 break-words">{t('«Special Adventure Pass»-ը ներառում է՝')}</p>
            <ol className="list-decimal pl-5 sm:pl-6 space-y-1 break-words">
              <li>{t('Թռիչք զիփլայնով,')}</li>
              <li>{t('Ropeway պարկ,')}</li>
              <li>{t('Ֆերատա,')}</li>
              <li>{t('10 րոպե ձիավարություն արենայում:')}</li>
            </ol>
          </div>

          <div className="pt-6 border-t border-purple-100 min-w-0">
            <p className="italic font-semibold text-gray-800 break-words">
              <strong>{t('Ուշադրություն.')}</strong> {t('զեղչերը չեն տարածվում հատուկ առաջարկների կամ զեղչերի վրա:')}
            </p>
            <p className="pt-2 break-words">
              {t('Լրացուցիչ տեղեկությունների համար կարող ես այցելել ')}{' '}
              <a
                href="https://cis.visa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-700 underline font-medium"
              >
                cis.visa.com
              </a>
            </p>
          </div>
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