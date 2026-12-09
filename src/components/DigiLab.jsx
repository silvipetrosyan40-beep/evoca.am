import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import { Home, ArrowLeft } from 'lucide-react';

export default function EvocaDigitalCardsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="w-full max-w-full overflow-x-clip bg-gray-50 min-h-screen font-sans flex flex-col justify-between text-gray-900">
      <div className="w-full max-w-full overflow-x-clip">
        {/* Հեդեր */}
        <Header />

        {/* Հիմնական բովանդակություն */}
        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10 space-y-8 sm:space-y-12 min-w-0">
          {/* Վերադարձ և Հացի փշրանքներ (Breadcrumbs) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white hover:bg-gray-100 text-gray-800 rounded-full shadow-sm border border-gray-200 transition-colors w-fit shrink-0 cursor-pointer font-medium text-xs sm:text-sm"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{t('Վերադառնալ')}</span>
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 min-w-0"
            >
              <button
                type="button"
                onClick={() => handleNavigation('/')}
                aria-label={t('Գլխավոր')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center shrink-0 p-0"
              >
                <Home className="w-4 h-4" />
              </button>
              <span className="shrink-0">›</span>
              <button
                type="button"
                onClick={() => handleNavigation('/news')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0 p-0"
              >
                {t('Նորություններ')}
              </button>
              <span className="shrink-0">›</span>
              <button
                type="button"
                onClick={() => handleNavigation('/news/innovations')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0 p-0"
              >
                {t('Նորարարություններ')}
              </button>
              <span className="shrink-0">›</span>
              <span className="text-gray-800 font-medium break-words min-w-0">
                {t('Evoca-ն հաջողությամբ ավարտել է IFC-ի DigiLab Finance ծրագիրը')}
              </span>
            </nav>
          </div>

          {/* Վերնագրային բլոկ (Hero Section) */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-12 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-center overflow-hidden min-w-0">
            <div className="space-y-4 sm:space-y-6 min-w-0">
              <Link to="/news/innovations" className="flex items-center space-x-2.5 group w-fit no-underline">
                <span className="w-4 h-2.5 bg-[#38d7fe] rounded-[2px] inline-block shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-base group-hover:underline break-words">
                  {t('Նորարարություններ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-5xl font-extrabold text-gray-900 leading-tight break-words">
                {t('Evoca-ն հաջողությամբ ավարտել է IFC-ի DigiLab Finance ծրագիրը')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'DigiLab Finance ծրագիրն իրականացվում է Միջազգային ֆինանսական կորպորացիայի` IFC-ի, և Accenture-ի կողմից:'
                )}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                18.05.2022
              </div>
            </div>

            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/16528587352385/780x585.jpg"
                alt={t('Evoca Digital քարտեր')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="font-semibold text-gray-900 break-words">
              <strong className="text-purple-800">DigiLab Finance</strong>
              {t('-ը 12-շաբաթյա նորարարական ծրագիր-աքսելերատոր է, որը հիմնվել է ')}
              <strong className="text-purple-800">IFC</strong>
              {t('-ի և ')}
              <strong className="text-purple-800">Accenture</strong>
              {t(
                '-ի կողմից: Դրա նպատակն է՝ նպաստել ընկերությունների թվային տրանսֆորմացիային և մշակել անհատական ճանապարհային քարտեզ՝ roadmap: Ծրագրին մասնակցում է '
              )}
              <strong className="text-purple-800">Evocabank</strong>
              {t(
                '-ի ղեկավարությունը, որը ծրագրի ընթացքում վերապատրաստվել է թվային ֆինանսների ոլորտի առաջատար փորձագետների կողմից:'
              )}
            </p>

            <p className="break-words">
              {t('Ծրագրի ընթացքում ')}
              <strong className="text-purple-800">Evocabank</strong>
              {t('-ի մենթորներն էին ')}
              <strong className="text-purple-800">{t('Բայամե Սեֆան')}</strong>
              {t(
                ', ով IFC-ի Եվրոպայի գործառույթների պատասխանատուն և ֆինանսական հաստատությունների խմբի առաջատար խորհրդատուն է, ինչպես նաև '
              )}
              <strong className="text-purple-800">
                {t('Խոսե Մ.Մորենո դե Բառորան')}
              </strong>
              {t(
                ', ով IFC-ի ֆինանսական հաստատությունների խմբի գլոբալ թվային ֆինանսների մասնագետ է, և '
              )}
              <strong className="text-purple-800">{t('Նինո Կարտոզիան')}</strong>
              {t('՝ IFC-ի հանրային կապերի մասնագետը, վարել է ծրագիրը՝ աջակցելով մասնակիցներին:')}
            </p>

            <p className="break-words">
              {t(
                'Դասընթացի ընթացքում բազմաթիվ առաջատար մասնագետներ տարբեր երկրներից իրենց գիտելիքները և փորձն էին փոխանակում այնպիսի թեմաների շուրջ, ինչպիսիք են՝ թվային տրանսֆորմացիան, design մտածելակերպը, agile մշակույթը, փոփոխությունների կառավարումը, խնայող տեխնոլոգիաները, տվյալների կառավարումը և թվային առաջնորդությունը:'
              )}
            </p>

            <blockquote className="border-l-4 border-purple-500 pl-3.5 sm:pl-4 py-2 italic text-gray-600 bg-purple-50/40 rounded-r-2xl break-words">
              {t(
                '«DigiLab ծրագիրը մեզ համար շատ կարևոր և արժեքավոր փորձ էր: Մեր թվային տրանսֆորմացիայի թիմը մշակեց նոր North Star Բանկի համար, և նախագծեցինք դրան հասնելու roadmap-ը: DigiLab-ը մեզ օգնեց էլ ավելի զարգացնել մեր ռազմավարական հմտություններն ու ունակությունները: Այսպիսով, այժմ մենք պատրաստ ենք ավելի խորանալու մեր թվային ԴՆԹ-ի մեջ և ընդլայնելու Բանկի թվային տրանսֆորմացիայի հորիզոնները», - նշեց '
              )}
              <strong className="text-purple-800">Evocabank</strong>
              {t('-ի Վարչության նախագահի տեղակալ ')}
              <strong className="text-purple-800">{t('Տաթևիկ Հաճատրյանը')}</strong>
              {t(':')}
            </blockquote>

            <div className="flex justify-center pt-1 sm:pt-2 min-w-0">
              <img
                src="https://www.evoca.am/file_manager/Evocabank%20DigiLab%20Certificate.JPG"
                alt={t('Evocabank DigiLab Certificate of Participation')}
                className="max-w-md w-full h-auto object-contain rounded-2xl shadow-md border border-purple-100 block"
              />
            </div>

            <p className="break-words">
              {t('DigiLab-ը նախագծվել է նորարար տրանսֆորմացիաներին պատրաստ բանկերի համար: ')}
              <strong className="text-purple-800">Evocabank</strong>
              {t(
                '-ը ծրագրին անցել է այնպիսի առաջատար թվային բանկերի հետ, ինչպիսիք են՝ '
              )}
              <strong className="text-purple-800">{t('FinComBank-ը Մոլդովայից')}</strong>
              {t(' և ')}
              <strong className="text-purple-800">{t('Terabank-ը Վրաստանից')}</strong>
              {t(':')}
            </p>

            <p className="break-words">
              {t(
                '«Թվային փոխակերպումը մեզ համար բացել է նոր մոտեցումներ և ապրանքակենտրոնից անցում դեպի հաճախորդակենտրոն մոդելին: Միասին մենք կերտել ենք մեր North Star-ը՝ «Մարդկային դեմքով բանկ» թվային դարաշրջանում, մարդիկ առաջին հերթին: Սա է մեր ուղենիշը, մեր ձգտումները և մեր բանկի թվային փոխակերպման ճանապարհին բոլոր փոփոխությունների հիմքը: FinComBank-ը, որը թվային բանկային պրոդուկտների և ծառայությունների առումով բարձր դիրքեր է գրավում, անգնահատելի գիտելիքներ և փորձ է ձեռք բերել DigiLab Finance ծրագրի դասընթացների ընթացքում այնպիսի նորարարական բանկերի հետ միասին, ինչպիսին են՝ '
              )}
              <strong className="text-purple-800">Evocabank</strong>
              {t('-ը և ')}
              <strong className="text-purple-800">Terabank</strong>
              {t(': Անշուշտ, սա փոխակերպման բոլոր գործընթացների մեկնարկը կդառնա», - ասաց ')}
              <strong className="text-purple-800">
                {t('Ավելտանա Միրնովան, FinComBank S.A.-ի Գործադիր տնօրենի ժ.պ.-ն')}
              </strong>
              {t(':')}
            </p>

            <p className="pt-2 border-t border-purple-50 text-xs sm:text-sm text-gray-500 break-words">
              {t(
                '«Թվային տրանսֆորմացիայի ծրագրին մեր մասնակցությունը Terabank-ի նորարարական մոտեցումների ներդրման և նորագույն լուծումների ռազմավարական մոտեցումը էլ ավելի բարձր մակարդակի է հասցրել: Այն հնարավորությունները, որոնցով մենք կիսվել ենք ծրագրի ժամանակ, կօգնեն մեզ իրագործելու մեր բիզնես-գործընթացներն այնպես, որ, հիմնվելով թվային փոխակերպման սկզբունքների վրա՝ մենք կարողանանք արձագանքել հաճախորդների կարիքներին ավելի արագ և ավելի ճկուն ձևով», - ասաց '
              )}
              <strong className="text-purple-800">
                {t('Վախթանգ Հուիցիշվիլին, Terabank-ի Օպերացիոն տնօրենը')}
              </strong>
              {t(':')}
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
                to="/news/allpage3/function-of-evocatouch"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17515401570632/428x321.png"
                    alt={t('Ճամփորդիր ուր ուզես, վճարիր որտեղ և երբ ուզես')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Ճամփորդիր ուր ուզես, վճարիր որտեղ և երբ ուզես')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">03.07.2025</span>
                </div>
              </Link>

              {/* Քարտ 2 */}
              <Link
                to="/news/allpage3/payments-with-vpos"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17500622728518/428x321.png"
                    alt={t('Նոր ինտերֆեյս՝ ավելի հարմար առցանց վճարումներ')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Նոր ինտերֆեյս՝ ավելի հարմար առցանց վճարումներ')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">16.06.2025</span>
                </div>
              </Link>

              {/* Քարտ 3 */}
              <Link
                to="/news/allpage7/e-sign"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/16854405293433/428x321.png"
                    alt={t('Էլեկտրոնային ստորագրության e-Sign համակարգ Evocabank-ում')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Էլեկտրոնային ստորագրության e-Sign համակարգ Evocabank-ում')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">26.05.2023</span>
                </div>
              </Link>
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութեր */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}