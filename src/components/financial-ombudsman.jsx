import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight } from 'lucide-react';
import Header from './header';
import Footer from './footer';

export default function FinancialOmbudsmanPage() {
  const { t } = useTranslation();

  const goalsList = [
    'ֆինանսական ոլորտում սպառողների իրավունքների ու շահերի պաշտպանությունը,',
    'սպառողների պահանջների արագ, արդյունավետ և անվճար քննությունը,',
    'ֆինանսական համակարգի նկատմամբ հանրության վստահության բարձրացումը։',
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden min-h-screen bg-white text-gray-800 font-sans flex flex-col justify-between">
      <Header />

      <main className="flex-grow min-w-0">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-8 min-w-0">
          {/* Breadcrumbs */}
          <nav className="text-xs sm:text-sm text-gray-500 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <Link
              to="/"
              className="hover:text-[#6200ee] flex items-center no-underline text-gray-600"
            >
              <span>🏠</span>
            </Link>
            <ChevronRight size={14} className="text-gray-400 shrink-0" />
            <span className="text-gray-700 font-medium break-words">
              {t('Ֆին. հաշտարար')}
            </span>
          </nav>

          {/* Գլխավոր վերնագիր */}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight break-words">
            {t('Ֆին. հաշտարար')}
          </h1>

          {/* Ներածական տեքստ */}
          <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
            <p>
              <strong>{t('Ֆինանսական համակարգի հաշտարարի')}</strong>{' '}
              {t(
                'գրասենյակն անկախ կառավարման համակարգով կառույց է, որի հիմնադիրն է ՀՀ կենտրոնական բանկը։ Հաշտարարի գրասենյակը կոչված է լուծելու ֆիզիկական անձ սպառողների և ֆինանսական կազմակերպությունների միջև ծագած գույքային վեճերը։'
              )}
            </p>
            <p className="font-semibold text-gray-900">
              {t('Հաշտարարի ծառայություններն անվճար են։')}
            </p>
          </div>

          {/* Նպատակներ */}
          <div className="space-y-2.5 sm:space-y-3 pt-1 sm:pt-2 min-w-0">
            <h3 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg leading-snug break-words">
              {t('Ֆինանսական համակարգի հաշտարարի գործունեության նպատակներն են՝')}
            </h3>
            <ul className="list-disc pl-4 sm:pl-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {goalsList.map((goal, index) => (
                <li key={index}>{t(goal)}</li>
              ))}
            </ul>
          </div>

          {/* Գրասենյակի տվյալներ */}
          <div className="space-y-3 sm:space-y-4 pt-4 border-t border-gray-100 text-xs sm:text-sm md:text-base text-gray-700 break-words min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-[#6200ee] leading-snug">
              {t('Ֆինանսական համակարգի հաշտարարի գրասենյակ՝')}
            </h3>

            <div className="space-y-2 leading-relaxed">
              <p>
                <strong>
                  {t(
                    'Ֆինանսական համակարգի գլխավոր հաշտարար, Գրասենյակի կառավարիչ՝'
                  )}
                </strong>{' '}
                <span>{t('Վազգեն Մնացականյան')}</span>
              </p>
              <p>
                <strong>{t('Հաշտարար՝')}</strong>{' '}
                <span>{t('Փիրուզ Սարգսյան')}</span>
              </p>
              <p>
                <strong>{t('Հասցե՝')}</strong>{' '}
                <span>
                  {t(
                    'ՀՀ, 0010, ք. Երևան, Մ. Խորենացու փող., 15, «Էլիտ Մլազա» բիզնես կենտրոն 7-րդ հարկ'
                  )}
                </span>
              </p>
              <p>
                <strong>{t('Հեռ.՝')}</strong>{' '}
                <a
                  href="tel:+37460701111"
                  className="text-[#6200ee] underline hover:text-purple-700"
                >
                  +374 60 70-11-11
                </a>
              </p>
              <p>
                <strong>{t('Ֆաքս՝')}</strong> <span>+374 10 58-24-21</span>
              </p>
              <p className="break-all">
                <strong>{t('Էլ. հասցե՝')}</strong>{' '}
                <a
                  href="mailto:info@fsm.am"
                  className="text-[#6200ee] underline hover:text-purple-700"
                >
                  info@fsm.am
                </a>
              </p>
              <p className="break-all">
                <strong>{t('Պաշտոնական կայք՝')}</strong>{' '}
                <a
                  href="https://www.fsm.am"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6200ee] underline hover:text-purple-700"
                >
                  www.fsm.am
                </a>
              </p>
            </div>
          </div>

          {/* Աշխատանքային ժամեր */}
          <div className="space-y-1.5 sm:space-y-2 pt-1 sm:pt-2 min-w-0">
            <h3 className="font-bold text-gray-900 text-sm sm:text-base">
              {t('Աշխատանքային ժամեր')}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'Ֆինանսական համակարգի հաշտարարի գրասենյակն աշխատում է ամեն օր ժամը 09:00 - 18:00 (ընդմիջման ժամ՝ 13:00-ից 14:00), բացի հանգստյան և տոն օրերից։'
              )}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}