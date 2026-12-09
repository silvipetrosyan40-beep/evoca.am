import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      {/* Header */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
        {/* 1. Վերադարձի կոճակ և Breadcrumbs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-gray-100 pb-4 sm:pb-6 min-w-0">
          {/* «Վերադառնալ» կոճակ */}
          <Link
            to="/news/all"
            className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all w-fit cursor-pointer text-xs sm:text-sm shadow-xs shrink-0"
          >
            <span className="text-base leading-none">←</span>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 font-medium min-w-0"
          >
            <Link
              to="/"
              aria-label={t('Գլխավոր')}
              className="hover:text-purple-700 transition-colors flex items-center shrink-0"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/news/all" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Նորություններ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/news/lifestyle" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Մրցանակներ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold truncate max-w-[175px] sm:max-w-xs min-w-0">
              {t('Լավագույն ՓՄՁ բանկը Հայաստանում')}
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center min-w-0">
            {/* Վերնագիր և կարճ նկարագրություն */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
              <Link
                to="/news/awards"
                className="flex items-center gap-2.5 group cursor-pointer w-fit"
              >
                <span className="w-4 h-3.5 sm:w-5 sm:h-4 bg-yellow-400 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors break-words">
                  {t('Մրցանակներ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Լավագույն ՓՄՁ բանկը Հայաստանում')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-lg leading-relaxed break-words">
                {t('Evocabank-ը ճանաչվել է Լավագույն ՓՄՁ բանկը Հայաստանում ըստ Global Finance-ի:')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">28.10.2023</p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/news/1/16669535454762/780x585.jpg"
                  alt={t('Evocabank-ը FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>
        </div>

        <article className="bg-white p-5 sm:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-8 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
          <div className="text-center space-y-1.5 sm:space-y-2 min-w-0">
            <h2 className="text-lg sm:text-2xl font-bold text-purple-700 break-words">
              {t('Լավագույն ՓՄՁ բանկը Հայաստանում 2023')}
            </h2>
            <p className="font-bold text-purple-700 text-sm sm:text-lg break-words">
              {t('Global Finance հեղինակավոր ամսագիր')}
            </p>
          </div>

          <p className="break-words">
            <strong className="text-purple-700">{t('Global Finance')}</strong>
            {t(' հեղինակավոր ամսագիրը ')}
            <strong className="text-purple-700">{t('Evocabank')}</strong>
            {t(
              '-ին ճանաչել է «Լավագույն ՓՄՁ բանկը Հայաստանում 2023» (The Best SME Banking in Armenia for 2023):'
            )}
          </p>

          <p className="break-words">
            {t(
              'Մրցանակաբաշխության հաղթողներն ընտրվել են Global Finance-ի խմբագրության կողմից՝ հաշվի առնելով ոլորտի ինսայդերների և տեխնոլոգիական փորձագետների տվյալները:'
            )}
          </p>

          <div className="space-y-3 sm:space-y-4 pt-1 sm:pt-2 min-w-0">
            <p className="break-words">
              {t('Հաղթող բանկերն ընտրվել են մի շարք չափանիշների հիման վրա՝')}
            </p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 marker:text-purple-700">
              <li className="break-words">{t('ՓՄՁ շուկաների և կարիքների իմացություն')}</li>
              <li className="break-words">{t('ապրանքների և ծառայությունների շրջանակ')}</li>
              <li className="break-words">{t('Շուկայական դիրք')}</li>
              <li className="break-words">{t('Նորարարություն:')}</li>
            </ul>
          </div>

          <blockquote className="border-l-4 border-purple-700 pl-3.5 sm:pl-4 italic text-gray-800 my-4 sm:my-6 break-words">
            {t(
              '«Փոքր ձեռնարկությունները ամենուր տնտեսության հիմքն են, սակայն ընդգրկում են բիզնեսների լայն տեսականի, որոնցից յուրաքանչյուրն ունի իր արդյունաբերությանը, ոլորտին և աշխարհագրությանը հատուկ կարիքներ»,- ասաց '
            )}
            <strong className="text-gray-900">
              {t('Global Finance ամսագրի հրատարակիչ և գլխավոր խմբագիր Ջոզեֆ Դ. Ջիարապուտոն')}
            </strong>
            {t(
              ': «Գտնելով ֆինանսական գործընկերներ, որոնք կենտրոնացած են տվյալ սեգմենտի վրա և տեղական գործընկերներին մատուցում են ծառայություններ անմիջապես տեղում, Global Finance-ը, յուրաքանչյուր երկրում և ավելի ընդարձակ մասշտաբով, յուրահատուկ ծառայություն է տրամադրում բոլոր այն խելամիտ ձեռնարկատերերին, որոնք ձգտում են ֆինանսական կարիքների հաջորդ մակարդակին»:'
            )}
          </blockquote>

          <p className="break-words">
            {t('Կատարելագործելով իր ընթացակարգերը և ներդնելով նորագույն տեխնոլոգիաներ՝ ')}
            <strong className="text-purple-700">{t('Evoca')}</strong>
            {t(
              '-ն իր գործընկերներին առաջարկում է պարզ և նորարար լուծումներ իրենց բիզնեսի զարգացման համար'
            )}
          </p>

          <div className="border-t border-purple-50 pt-6 sm:pt-8 flex justify-center min-w-0">
            <img
              src="https://www.evoca.am/file_manager/112.jpg"
              alt={t(
                'Global Finance - The Best Consumer Digital Bank in Armenia 2023 and The Best Consumer Mobile Banking App in Armenia for 2023 press release and country winners list'
              )}
              className="max-w-xl w-full h-auto rounded-lg shadow-md block"
            />
          </div>

          <p className="text-xs text-center text-gray-500 pt-1 break-words">
            {t('Evocabank-ը Global Finance-ի երկակի մրցանակակիր:')}
          </p>

          <div className="space-y-3 min-w-0">
            <p className="break-words">
              <strong className="text-purple-700">{t('Evocabank')}</strong>
              {t('-ի ՓՄՁ վարկավորման ծրագրերն են՝')}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 marker:text-purple-700">
              <li className="break-words">
                <a
                  href="/hy"
                  className="text-purple-700 underline font-semibold hover:text-purple-900 transition-colors"
                >
                  {t('Փոքր և միջին բիզնեսի վարկավորում')}
                </a>
              </li>
              <li className="break-words">
                <a
                  href="/hy"
                  className="text-purple-700 underline font-semibold hover:text-purple-900 transition-colors"
                >
                  {t('Փոքր և միջին բիզնեսի վարկավորում «Գործընկեր»')}
                </a>
              </li>
              <li className="break-words">
                <a
                  href="/hy"
                  className="text-purple-700 underline font-semibold hover:text-purple-900 transition-colors"
                >
                  {t(
                    '«ԳՀՀ - Էներգաարդյունավետություն ՓՄՁ-ների համար» ծրագրի շրջանակներում տրամադրվող վարկեր'
                  )}
                </a>
              </li>
              <li className="break-words">
                <a
                  href="/hy"
                  className="text-purple-700 underline font-semibold hover:text-purple-900 transition-colors"
                >
                  {t(
                    '«Եվրոպական ներդրումային բանկի կողմից ֆինանսավորվող» ծրագրի շրջանակներում տրամադրվող վարկեր'
                  )}
                </a>
              </li>
            </ul>
          </div>

          <p className="break-words">
            {t('Ի դեպ, 2021 թվականին ')}
            <strong className="text-purple-700">{t('IFC')}</strong>
            {t('՝ Միջազգային Ֆինանսական Կորպորացիան, և ')}
            <strong className="text-purple-700">{t('Evocabank')}</strong>
            {t(
              '-ը համախմբեցին իրենց ուժերը, որպեսզի աջակցեն բիզնեսին, պահպանեն աշխատատեղերը և արագացնեն Հայաստանի տնտեսության վերականգնումը'
            )}
            {t(' IFC-ի տրամադրած 15 միլիոն դոլար վարկավորումը ')}
            <strong className="text-purple-700">{t('Evocabank')}</strong>
            {t(
              '-ին հնարավորություն տվեց տրամադրել շրջանառու կապիտալ ու առևտրային վարկեր ԳՓՄՁ-ներին, հատկապես՝ տնտեսության կրիտիկական ոլորտներում, այդ թվում՝ առողջապահություն, պարենի արտադրություն, փաթեթավորում, էլեկտրոնային առևտուր և լոգիստիկա'
            )}
            {t(' Այս տարի IFC-ի կողմից Evocabank-ին տրամադրված ')}
            <strong className="text-gray-900">{t('15 միլիոն դոլարի նոր վարկը')}</strong>
            {t(
              ' կօգնի խթանել տնտեսական աճը և աշխատատեղերի ստեղծումը COVID-19-ի ձգձգվող ազդեցության պայմաններում'
            )}
          </p>

          <div className="space-y-4 pt-4 border-t border-purple-50 min-w-0">
            <p className="break-words">
              <strong className="text-gray-900">{t('Global Finance ամսագրի մասին.')}</strong>
              {t(' այն հիմնադրվել է 1987թ., այն լույս է տեսնում ավելի քան 50,000 օրինակով և տարածվում 193 երկրում')}
              {t(' Global Finance ամսագրի ընթերցողների բանակը ընդգրկում է կորպորատիվ և ֆինանսական բարձրաստիճան պաշտոնյաների, ովքեր պատասխանատու են բազմազգային ընկերություններում և ֆինանսական կազմակերպություններում ներդրումային և ռազմավարական որոշումների ընդունման համար')}
              {t(' Ամսագրի կայքը՝ ')}{' '}
              <a
                href="https://gfmag.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-700 underline font-semibold hover:text-purple-900 transition-colors"
              >
                {t('GFMag.com')}
              </a>
              {t(', առաջարկում է ֆինանսական վերլուծություններ և հոդվածներ, որոնք հիմնվում են միջազգային ֆինանսական շուկաներում աշխատանքի 36-ամյա ժառանգության վրա')}
              {t(' Global Finance ամսագրի գլխամասը գտնվում է Նյու-Յորքում, իսկ տարածաշրջանային գրասենյակները սփռված են աշխարհով մեկ')}
              {t(' Global Finance ամսագիրը բանկերի և ֆինանսական ծառայություններ մատուցող այլ կազմակերպությունների շրջանում ընտրում է լավագույններին')}
              {t(' Այդ մրցանակները համաշխարհային ֆինանսական հանրության համար դարձել են գերազանցության հուսալի չափորոշիչ')}
            </p>
          </div>
        </article>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-10 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 min-w-0">
            {/* Քարտ 1 */}
            <Link
              to="/prizes/the-most-innovative-digital-bank-2026-by-global-business-and-finance-magazine"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17909253326841/428x321.png"
                  alt={t('Armenia-UK Business Forum')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evocabank. Ամենանորարար թվային բանկը Հայաստանում 2026')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">02.10.2026</span>
              </div>
            </Link>

            {/* Քարտ 2 */}
            <Link
              to="/prizes/best-bank-in-armenia-2026-by-international-investor-magazine"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17847187625556/428x321.png"
                  alt={t('TRF 2026')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evocabank՝ Լավագույն Բանկը Հայաստանում 2026')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">30.06.2026</span>
              </div>
            </Link>

            {/* Քարտ 3 */}
            <Link
              to="/prizes/new-award-best-sme-bank-by-digital-banker-2026"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17784860353078/428x321.png"
                  alt={t('AUA 35')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evocabank. Lավագույն ՓՄՁ բանկը Հայաստանում՝ երկրորդ տարին անընդմեջ')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">08.05.2026</span>
              </div>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}