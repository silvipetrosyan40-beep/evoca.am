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
                onClick={() => handleNavigation('/news/products')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0 p-0"
              >
                {t('Պրոդուկտներ')}
              </button>
              <span className="shrink-0">›</span>
              <span className="text-gray-800 font-medium break-words min-w-0">
                {t('Evoca Digital քարտեր')}
              </span>
            </nav>
          </div>

          {/* Վերնագրային բլոկ (Hero Section) */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-12 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-center overflow-hidden min-w-0">
            <div className="space-y-4 sm:space-y-6 min-w-0">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 bg-purple-700 rounded-sm inline-block shrink-0"></span>
                <span className="text-purple-700 font-bold text-xs sm:text-base break-words">
                  {t('Պրոդուկտներ')}
                </span>
              </div>

              <h1 className="text-2xl sm:text-5xl font-extrabold text-gray-900 leading-tight break-words">
                {t('Evoca Digital քարտեր')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Թվային ապագան Evoca-ում է։ EvocaTOUCH հավելվածում արդեն կարող ես ձեռք բերել Evoca Digital քարտերը՝ քո նախընտրած դիզայնով։'
                )}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                16.06.2023
              </div>
            </div>

            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/16868326578274/780x585.png"
                alt={t('Evoca Digital քարտեր')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          {/* Հիմնական տեքստային բովանդակություն */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-12 shadow-sm border border-gray-100 space-y-6 sm:space-y-8 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="break-words">
              {t('Այսուհետ «Քարտուս թողեցի տանը», «Քարտուս մնաց մյուս պայուսակի մեջ», «Քարտուս մոռացա բանկում» և նմանատիպ շատ այլ արտահայտություններ ակտუալ չեն մեզ մոտ։ ')}{' '}
              <strong className="text-purple-700 font-bold">{t('Evoca Digital քարտը')}</strong>{' '}
              {t(
                'Visa միջազգային վճարային համակարգի թվային քարտ է, որի միջոցով կարող ես իրականացնել քարտային բոլոր տեսակի գործարքներ՝ միայն այն տարբերությամբ, որ քարտը քեզ մոտ կլինի ոչ թե ֆիզիկապես, այլ '
              )}
              <strong className="text-purple-700 font-bold">EvocaTOUCH</strong>
              {t(' հավելվածում։')}
            </p>

            <p className="break-words">
              {t(
                'Քո բոլոր թվային գործարքներն այժմ կլինեն ավելի արագ ու անվտանգ։ Կարող ես կատարել վճարումներ օնլայն հարթակում ցանկացած վայրից և ցանկացած ժամի։ Թվային քարտը կարող ես կցել նաև '
              )}
              <strong className="text-gray-900 font-semibold">Apple Pay</strong>
              {t('-ին և ')}
              <strong className="text-gray-900 font-semibold">Google Pay</strong>
              {t('-ին։')}
            </p>

            <p className="break-words">
              <strong className="text-purple-700 font-bold">{t('Evoca Digital քարտը')}</strong>{' '}
              {t('կարող ես պատվիրել ')}{' '}
              <strong className="text-purple-700 font-bold">EvocaTOUCH</strong>
              {t(' հավելվածով, և քարտը կակտիվանա րոպեների ընթացքում։ Ի դեպ, քարտը մինչև ')}{' '}
              <strong className="text-purple-700 font-semibold">{t('դեկտեմբերի 31')}</strong>
              {t('-ը պատվիրելու դեպքում այն կստանաս ամբողջովին ')}{' '}
              <strong className="text-purple-700 font-bold">{t('ԱՆՎՃԱՐ')}</strong>
              {t('։ Թվային քարտը քոնը կլինի քո իսկ նախընտրած արժույթով և դիզայնով։')}
            </p>

            <p className="break-words">
              {t('Ի դեպ, հավելվածում դու կգտնես ')}{' '}
              <strong className="text-purple-700 font-bold">{t('Evoca Digital քարտի')}</strong>{' '}
              {t(
                ' 5 դիզայն։ Կարող ես ընտրել քո սիրելի դիզայնը և փոխել այն երբ ցանկանաս։ Իսկ շուտով քեզ սպասվում են թվային քարտի դիզայնի շատ-շատ հետաքրքիր տարբերակներ։'
              )}
            </p>

            {/* Նկարների կամ քարտերի շերտավորված ցուցադրություն */}
            <div className="my-6 sm:my-8 rounded-2xl overflow-hidden shadow-sm bg-gray-100 flex items-center justify-center p-3 sm:p-6 min-w-0">
              <img
                src="https://www.evoca.am/file_manager/CreditCard_Template%D5%B6%D5%A5%D5%B8.png"
                alt={t('Evoca Digital քարտերի դիզայններ')}
                className="w-full max-h-64 sm:max-h-96 object-contain block"
              />
            </div>

            <p className="break-words">
              <strong className="text-purple-700 font-bold">{t('Evoca Digital քարտերի')}</strong>{' '}
              {t('պայմաններին ավելի մանրամասն կարող ես ծանոթանալ ')}{' '}
              <a
                href="#terms"
                className="text-purple-700 font-bold underline hover:text-purple-800 transition-colors"
              >
                {t('այստեղ')}
              </a>
              {t('։')}
            </p>

            <hr className="border-gray-100 my-6 sm:my-8" />

            <h3 className="text-xl sm:text-3xl font-bold text-gray-900 break-words">
              {t('Իսկ հիմա եկեք խոսենք ֆիզիկական և թվային քարտերի տարբերության մասին։')}
            </h3>

            <p className="break-words">
              {t(
                'Ֆիզիկական քարտի վրա երևում է քարտի համարը, CVV կոդը և ժամկետի ավարտը, իսկ թվային քարտի դեպքում այդ ինֆորմացիան հասանելի է միայն հավելվածում։ Մյուս տարբերությունն այն է, որ թվային քարտով օնլայն գործարք իրականացնելիս ոչ մի ֆինանսական տվյալ հասանելի չէ երրորդ կողմին, որն էլ զերծ է պահում քարտապանին ցանկացած տեսակի խարդախությունից։'
              )}
            </p>

            <div className="bg-purple-50/50 rounded-2xl p-4 sm:p-8 border border-purple-100 space-y-4 sm:space-y-6 min-w-0">
              <h4 className="text-lg sm:text-xl font-extrabold text-purple-900 break-words">
                {t('Ամփոփելով նշենք թվային քարտերի հիմնական առավելությունները․')}
              </h4>

              <ul className="space-y-4 text-gray-700 text-sm sm:text-lg min-w-0">
                <li className="flex items-start space-x-3 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                  <div className="min-w-0 break-words">
                    <strong className="text-gray-900 font-bold">{t('Արագություն')}</strong>{' '}
                    {t(
                      '- ի տարբերություն ֆիզիկական քարտի՝ թվային քարտը ակտիվանում է վայրկյանների ընթացքում։ Քարտի ժամկետը լրանալու դեպքում առանց ավելորդ ժամանակ կորցնելու՝ կարող ես շատ արագ վերաակտիվացնել այն։ Թվային քարտը նաև հեշտ վերահսկելի է։ Այն հնարավոր է ակտիվացնել և ապաակտիվացնել մեկ ակնթարթում։'
                    )}
                  </div>
                </li>

                <li className="flex items-start space-x-3 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                  <div className="min-w-0 break-words">
                    <strong className="text-gray-900 font-bold">{t('Անվտանգություն')}</strong>{' '}
                    {t(
                      '- քարտի տվյալները հասանելի են միայն հավելվածում, ինչն էլ պաշտպանում է երրորդ կողմի հնարավոր խարդախություններից։ Թվային քարտերի դեպքում այն բանկոմատներում մնալու կամ մոռանալու տարբերակներից նույնպես կարող ես խուսափել։'
                    )}
                  </div>
                </li>

                <li className="flex items-start space-x-3 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                  <div className="min-w-0 break-words">
                    <strong className="text-gray-900 font-bold">{t('Ճկունություն')}</strong>{' '}
                    {t('- այժմ ')}
                    <span className="text-purple-700 font-bold">EvocaTOUCH</span>
                    {t(
                      ' հավելվածում հասանելի է թվային քարտի 5 դիզայն։ Շուտով կներկայացնենք մի շարք նոր, հետաքրքիր դիզայներ։ Այս ամենի հետ մեկտեղ, դու նաև հնարավորություն ունես ցանկացած պահի փոխել քարտիդ դիզայնը։'
                    )}
                  </div>
                </li>

                <li className="flex items-start space-x-3 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                  <div className="min-w-0 break-words">
                    <strong className="text-gray-900 font-bold">{t('Պարզություն')}</strong>{' '}
                    {t(
                      '- թվային քարտերով յուրաքանչյուր գործընթաց ավելի պարզ է, արագ ու հարմար. այն հիմնականում արտացոլվում է օնլայն հարթակում գնումներ կատարելիս։'
                    )}
                  </div>
                </li>
              </ul>
            </div>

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
                  to="/products/evocabank-participates-in-autoshow-2026"
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
                >
                  <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                    <img
                      src="https://www.evoca.am/images-cache/news/1/17902383376936/428x321.png"
                      alt={t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                    />
                  </div>
                  <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                    <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                      {t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                    </h3>
                    <span className="text-xs text-gray-400 mt-auto pt-2">22.09.2026</span>
                  </div>
                </Link>

                {/* Քարտ 3 */}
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
              </div>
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