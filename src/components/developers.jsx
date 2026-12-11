import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import { Home, ChevronDown } from 'lucide-react';

export default function DevelopersPage() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  // Կառուցապատողների ամբողջական ցանկը (29 կառուցապատող)
  const developersList = [
    {
      name: t('Դե Իքս Քոնսթրաքշն'),
      details: (
        <div className="space-y-4">
          <div className="space-y-1.5 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('ՀՀ, Կոտայքի մարզ, գ. Քասախ, Վ. Սարգսյան, փողոց 10')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37493009944"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 93 009944
              </a>
            </p>
            <p className="break-all">
              <strong className="text-[#6200ee] font-bold">Website՝</strong>{' '}
              <a
                href="https://art-group.am/hy/home"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6200ee] underline hover:text-purple-900 font-medium"
              >
                https://art-group.am/hy/home
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/constractors/hipotek%20[Recovered]shin%20web%20(1).png"
                  alt={t('Դե Իքս Քոնսթրաքշն')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/constractors/hipotek%20[Recovered]shin2%20web%20(1).png"
                  alt={t('Դե Իքս Քոնսթրաքշն')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«ՀԱԷԿ-ի Շինարարություն» ՓԲԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Նախագիծ՝')}</strong>{' '}
              <span className="text-gray-800">{t('Մեծամոր Ռեզիդենս')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ՀԱԷԿ-ի Շինարարություն» ՓԲԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('ՀՀ, Արմավիրի մարզ, ք. Մեծամոր, 2-րդ թաղամաս 1/2 հողամաս')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37495506506"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 95 506506
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/constractors/hipotek%20[Recovered]shin%20web.png"
                  alt={t('«ՀԱԷԿ-ի Շինարարություն» ՓԲԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/constractors/hipotek%20[Recovered]shin2%20web.png"
                  alt={t('«ՀԱԷԿ-ի Շինարարություն» ՓԲԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: 'Dilijan Eye',
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ԴԻ ՍԻ ԴԻ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37443100550"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +37443100550
              </a>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('ՀՀ, Տավուշի մարզ, ք. Դիլիջան, Առողջարանային փողոց 12/4')}
              </span>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/web%201.jpg"
                  alt="Dilijan Eye 1"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/web%202.jpg"
                  alt="Dilijan Eye 2"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«ՄԱՆ ԻՆՎԵՍՏ ԳՐՈՒՊ» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ՄԱՆ ԻՆՎԵՍՏ ԳՐՈՒՊ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37455200707"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 55-200-707
              </a>
              {' | '}
              <a
                href="tel:+37441200700"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 41-200-700
              </a>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('Կոտայքի մարզ, Նոր Հաճն, գյուղ Քասախեռավան, Երևանյան խճ. 8 և 8/3')}
              </span>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/man-invest-web.png"
                  alt={t('«ՄԱՆ ԻՆՎԵՍՏ ԳՐՈՒՊ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/man-invest-2-web%20(1).png"
                  alt={t('«ՄԱՆ ԻՆՎԵՍՏ ԳՐՈՒՊ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«ԱՍԱՏՐՈՅ» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ԱՍԱՏՐՈՅ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37495444466"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 95 444466
              </a>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('ՀՀ, Արարատի մարզ, ք. Վեդի, Արցախի փողոց 1')}
              </span>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/asatroy%20web.png"
                  alt={t('«ԱՍԱՏՐՈՅ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/asatroy-web2.png"
                  alt={t('«ԱՍԱՏՐՈՅ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«White island» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«White island» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37491767606"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +37491767606
              </a>
              {', '}
              <a
                href="tel:+37491473874"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +37491473874
              </a>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">{t('ՀՀ, ք. Աշտարակ')}</span>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/hipotekwhite-island-web.png"
                  alt="White island 1"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/hipotekwhite-island_1-web.png"
                  alt="White island 2"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: 'PARK VIEW',
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ՋԻ ԷՄ ԴԻՎԵԼՈՓՄԵՆԹ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37455094949"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 55 094949
              </a>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('ք. Երևան, Արաբկիր, Գ. Ղափանցյան փողոց 4/9')}
              </span>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/hipotekpark%20view2%20-%20web%20(2).png"
                  alt="PARK VIEW 1"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/hipotekpark%20view2%20-%20web%20(1).png"
                  alt="PARK VIEW 2"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«ՕՊՏԻՄԱ 25» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«Օպտիմա 25» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37493779384"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 93 77 93 84
              </a>
              {', '}
              <a
                href="tel:+37491196767"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 91 19 67 67
              </a>
              {', '}
              <a
                href="tel:+37491490700"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 91 49 07 00
              </a>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('ՀՀ Կոտայքի մարզ, համայնք Նաիրի գյուղ Ձովունի 41-րդ փողոց 1-ին նրբանցք 5/2')}
              </span>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/optimaweb.png"
                  alt={t('«ՕՊՏԻՄԱ 25» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/optima2web.png"
                  alt={t('«ՕՊՏԻՄԱ 25» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: '«Midis Park»',
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«Միդիս Քոնսթրաքշն» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37455386500"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 55 386 500
              </a>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('ՀՀ Կոտայքի մարզ, գյուղ Ձորաղբյուր, 2-րդ թաղամաս, 10')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">
                {t('Վաճառքի պատասխանատու՝')}
              </strong>{' '}
              <span className="text-gray-800">Silver Rea</span>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/midis-web.png"
                  alt="Midis Park 1"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/midis2-web.png"
                  alt="Midis Park 2"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«Ավենյու Գրուպ» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('Ավենյու Գրուպ ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">
                {t('Նորակառույցի հասցե՝')}
              </strong>{' '}
              <span className="text-gray-800">
                {t('ՀՀ, Մարզ Կոտայք, գյուղ Նաիրի, Ձովունի 30-րդ փողոց 33/1')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37498778177"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 98 778 177
              </a>
              {', '}
              <a
                href="tel:+37498748177"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 98 748177
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/hipotekavenue-web.png"
                  alt={t('«Ավենյու Գրուպ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/hipotekavenue2-web.png"
                  alt={t('«Ավենյու Գրուպ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«ԴԻ ՋԻ ԷՅ ՔԸՆՍԹՐԱՔՇՆ» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ԴԻ ՋԻ ԷՅ ՔԸՆՍԹՐԱՔՇՆ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('Մարզ Կոտայք, համայնք Աբովյան Աբովյան ք. Հատիսի փողոց 1/85')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37433015509"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 33 015509
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/karucapatox-web.png"
                  alt={t('«ԴԻ ՋԻ ԷՅ ՔԸՆՍԹՐԱՔՇՆ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/karucapatox-web2.png"
                  alt={t('«ԴԻ ՋԻ ԷՅ ՔԸՆՍԹՐԱՔՇՆ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«ԼԷՄՔՅՈՒ-ԱՐԳՈ» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ԼԷՄՔՅՈՒ-ԱՐԳՈ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">{t('ՀՀ, ք. Աշտարակ, փ. Երևանյան 2/10')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">
                {t('Վաճառքի պատասխանատու՝')}
              </strong>{' '}
              <span className="text-gray-800">{t('«Արգո Ռեալթի»')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37455200707"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 55 200 707
              </a>
              {' | '}
              <a
                href="tel:+374558085"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                80 85
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/constractors/1sq-web.png"
                  alt={t('«ԼԷՄՔՅՈՒ-ԱՐԳՈ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/constractors/1sq-web-2.png"
                  alt={t('«ԼԷՄՔՅՈՒ-ԱՐԳՈ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«ԱՏԱՐԱԴ» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('ԱՏԱՐԱԴ ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">
                {t('Նորակառույցի հասցե՝')}
              </strong>{' '}
              <span className="text-gray-800">{t('ՀՀ, ք. Երևան, Գ. Հովսեփյան 26/15')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37444580606"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 44 58 06 06
              </a>
              {' | '}
              <a
                href="tel:+37455218332"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 55 21 83 32
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/constractors/atarad-web.png"
                  alt={t('«ԱՏԱՐԱԴ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/constractors/atarad-web-2.png"
                  alt={t('«ԱՏԱՐԱԴ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: '«Majestic Residence»',
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ՍԱՏՈՒՐՆԱՎԱՆ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('Մարզ Կոտայք, Աբովյան, ք. Ծաղկաձոր, փ. Պահլավունյաց 73')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37495200600"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 95 200 600
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/constractors/saturn-web.png"
                  alt="Majestic Residence 1"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/constractors/saturn-web-2.png"
                  alt="Majestic Residence 2"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('ԱՄՈՒՐ 21 ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Շինարար՝')}</strong>{' '}
              <span className="text-gray-800">{t('ԱՄՈՒՐ 21 ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">
                {t('Նորակառույցի հասցե՝')}
              </strong>{' '}
              <span className="text-gray-800">
                {t('ՀՀ, Կոտայքի մարզ, գ. Առինջ, Խ. Աբովյան, 18 փ., 8')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37495064408"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 95 06 44 08
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="flex justify-center items-center">
              <img
                src="https://www.evoca.am/file_manager/constractors/amur1[1][1].jpg"
                alt={t('ԱՄՈՒՐ 21 ՍՊԸ')}
                className="w-full max-w-[400px] h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«Փիրումյան Շին» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«Փիրումյան Շին» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('ք. Երևան, Դավթաշեն համայնք, Փիրումյանների փ., 7/6')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37496914141"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 96 91 41 41
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/karucapatox-pirumyan-400x400.png"
                  alt={t('«Փիրումյան Շին» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/karucapatox-pirumyan-400x400-2.png"
                  alt={t('«Փիրումյան Շին» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: 'In Town',
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">In Town</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('Կոտայքի մարզ, Ձրվեժ համայնք, Ձորաղբյուր, Լճափի փ., 1/3')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">
                {t('Վաճառքի պատասխանատու՝')}
              </strong>{' '}
              <span className="text-gray-800">{t('«ՊՐԵՄԻՈՒՄ ՌԻԵԼԹԻ»')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37496032303"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 96 03 23 03
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/constractors/karlenashen1-web.png"
                  alt="In Town 1"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/karlenashen2-web[1].jpg"
                  alt="In Town 2"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«ՄԱՆ ԻՆՎԵՍՏ ԳՐՈՒՊ» ՍՊԸ (2)'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Շինարար՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ՄԱՆ ԻՆՎԵՍՏ ԳՐՈՒՊ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('Կոտայքի մարզ, Նոր Հաճն, գյուղ Քանաքեռավան, Երևանյան խճ. 6, 6/1, 6/3, 6/4, 6/5')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:055200707"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                055-200-707
              </a>
              {' | '}
              <a
                href="tel:041200700"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                041-200-700
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="flex justify-center items-center">
              <img
                src="https://www.evoca.am/file_manager/Constractors/maninvest.png"
                alt={t('«ՄԱՆ ԻՆՎԵՍՏ ԳՐՈՒՊ» ՍՊԸ')}
                className="w-full max-w-[400px] h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('Շինարտ Գրուպ ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">{t('ՀՀ, ք. Երևան, Նազարբեկյան փողոց, 41/1')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37433400410"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 33 400410
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Shinart2.png"
                  alt={t('Շինարտ Գրուպ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Shinart4.png"
                  alt={t('Շինարտ Գրուպ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('Ս.Կ. ԳՐՈՒՊ ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Շինարար՝')}</strong>{' '}
              <span className="text-gray-800">{t('Ս.Կ. ԳՐՈՒՊ ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Գրասենյակի հասցե՝')}</strong>{' '}
              <span className="text-gray-800">{t('ք.Երևան, Մալաթիա, Լենինգադյան 27/6')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37433400410"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 33 400410
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/s.k.group1.jpg"
                  alt={t('Ս.Կ. ԳՐՈՒՊ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/s.k.group2.jpg"
                  alt={t('Ս.Կ. ԳՐՈՒՊ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('ԹՈՓ ԲԻԼԴԻՆԳՍ ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">{t('ք.Երևան Ավան Աշխաբադի փողոց 9/2')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:033583333"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                033-583333
              </a>
              {' | '}
              <a
                href="tel:011253333"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                011-253333
              </a>
            </p>
            <p className="break-all">
              <strong className="text-[#6200ee] font-bold">{t('Կայք՝')}</strong>{' '}
              <a
                href="https://topbuildings.am"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6200ee] font-semibold underline hover:text-[#4b00b5]"
              >
                topbuildings.am
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/constractors/topbuildings1.jpg"
                  alt={t('ԹՈՓ ԲԻԼԴԻՆԳՍ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/constractors/topbuildings.jpg"
                  alt={t('ԹՈՓ ԲԻԼԴԻՆԳՍ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: '«Pullman Living and Residences»',
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Շինարար՝')}</strong>{' '}
              <span className="text-gray-800">{t('«Տեխնոտուն» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">{t('ք.Երևան, Նորքի այգիներ, փ. 180')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37455065055"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 55 065 055
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/karucapatox1[1].jpg"
                  alt="Pullman Living and Residences 1"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/texnotun2[1].jpg"
                  alt="Pullman Living and Residences 2"
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«Միթսթարթ» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Շինարար՝')}</strong>{' '}
              <span className="text-gray-800">{t('«Միթսթարթ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">
                {t('Նորակառույցի հասցե՝')}
              </strong>{' '}
              <span className="text-gray-800">
                {t('Կոտայքի մարզ, Նաիրի համայնք, Ձովունի 1-ին փողոց')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37455200707"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 55200707
              </a>
              {' | '}
              <a
                href="tel:+37441200707"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 41200707
              </a>
              {' | '}
              <a
                href="tel:8085"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                8085
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="flex justify-center items-center">
              <img
                src="https://www.evoca.am/file_manager/constractors/Untitled[1].png"
                alt={t('«Միթսթարթ» ՍՊԸ')}
                className="w-full max-w-[600px] h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«ԲՈՒԼԴՈԶԵՐ ԳՐՈՒՊ» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Նախագիծ՝')}</strong>{' '}
              <span className="text-gray-800">High Park</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ԲՈՒԼԴՈԶԵՐ ԳՐՈՒՊ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37491898811"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                374 91 898 811
              </a>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">{t('ք.Երևան, Գ.Հովսեփյան 58/15')}</span>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/constractors/bulduzer-group-1-web[1].jpg"
                  alt={t('«ԲՈՒԼԴՈԶԵՐ ԳՐՈՒՊ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/constractors/bulduzer-group-2-web[1].jpg"
                  alt={t('«ԲՈՒԼԴՈԶԵՐ ԳՐՈՒՊ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«Կոնստրո» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«Կոնստրո» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:093309111"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                093 309 111
              </a>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('Մարզ Կոտայք, համայնք Նոր Հաճն, գյուղ Մրգաշեն 1-ին փողոց 2-րդ նրբանցք 3')}
              </span>
            </p>

            <div className="pt-2 space-y-1.5">
              <p className="text-gray-800">{t('Վարկը տրամադրվում է՝')}</p>
              <p className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#6200ee] inline-block shrink-0" />
                <a
                  href="#"
                  className="text-[#6200ee] font-bold underline hover:text-[#4b00b5]"
                >
                  {t('Բանկի սեփական ռեսուրսներով')}
                </a>
                <span className="text-gray-800">:</span>
              </p>
            </div>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/kastro-1[1].jpg"
                  alt={t('«Կոնստրո» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/kastro-2-web[1].jpg"
                  alt={t('«Կոնստրո» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«ՌԻՎԵՐ ՍԱՅԴ» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ՌԻՎԵՐ ՍԱՅԴ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37455433330"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                374 55 433330
              </a>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('ք.Դիլիջան, Սայաթ-Նովայի փ. 67/1 և 69')}
              </span>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/constractors/karucapatox-Riverside-400x400[1].jpg"
                  alt={t('«ՌԻՎԵՐ ՍԱՅԴ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/constractors/karucapatox-Riverside2-400x400[1].jpg"
                  alt={t('«ՌԻՎԵՐ ՍԱՅԴ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('ՄԵՏՏԱ ԳՐՈՒՊ ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ՄԵՏՏԱ ԳՐՈՒՊ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('ՀՀ, ք. Երևան, Արաբկիր, Հ. Արղության փողոց 15/8, 15/10, 15/11, 15/19')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37444471010"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                374 44 471 010
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/constractors/metta1-web[1].jpg"
                  alt={t('ՄԵՏՏԱ ԳՐՈՒՊ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/constractors/metta2-web[1].jpg"
                  alt={t('ՄԵՏՏԱ ԳՐՈՒՊ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('Վի Էմ Բիլդինգ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Շինարար՝')}</strong>{' '}
              <span className="text-gray-800">{t('Վի Էմ Բիլդինգ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">
                {t('Նորակառույցի հասցե՝')}
              </strong>{' '}
              <span className="text-gray-800">
                {t('ՀՀ, ք. Երևան, Արաբկիր, Մալխասյանց 9/4')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37441101415"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 41 10 14 15
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/viembuilding1%20(008).png"
                  alt={t('Վի Էմ Բիլդինգ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/viembuilding2.png"
                  alt={t('Վի Էմ Բիլդինգ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('ՍՎ ԵՎ ԳԱ ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('ՀՀ, ք. Երևան, Արաբկիր, Գ. Ղափանցյան փողոց, 3')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37444777909"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 44777909
              </a>
            </p>
            <p className="break-all">
              <strong className="text-[#6200ee] font-bold">Website՝</strong>{' '}
              <a
                href="https://art-group.am/hy/home"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6200ee] font-semibold underline hover:text-[#4b00b5]"
              >
                https://art-group.am/hy/home
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/SV&GA2.jpg"
                  alt={t('ՍՎ ԵՎ ԳԱ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/SV&GA4.jpg"
                  alt={t('ՍՎ ԵՎ ԳԱ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('Վաղարշ և Որդիներ Կոնցեռն ՍՊԸ (ԷԱ 19/5)'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('ՀՀ, ք.Երևան, Նորք-Մարաշ, Նորք թաղամաս 19/3, 19/4, 19/5, 19/6, 19/7')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37410583006"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 10583006
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/vagharsh1.jpg"
                  alt={t('Վաղարշ և Որդիներ Կոնցեռն ՍՊԸ (ԷԱ 19/5)')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/vagharsh%202.jpg"
                  alt={t('Վաղարշ և Որդիներ Կոնցեռն ՍՊԸ (ԷԱ 19/5)')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('ՍԱՖ ԿԱՊԻՏԱԼ ՍՊԸ (ԷԱ)'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Շինարար՝')}</strong>{' '}
              <span className="text-gray-800">{t('ՍԱՖ ԿԱՊԻՏԱԼ ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">{t('ք.Երևան, Մալաթիա, Լենինգրադյան 29/9')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37477541215"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +37477 541215
              </a>
              {' | '}
              <a
                href="tel:+37496541212"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +37496 541212
              </a>
              {' | '}
              <a
                href="tel:+37410224345"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +37410 224345
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="flex justify-center items-center">
              <img
                src="https://www.evoca.am/file_manager/Constractors/saf.jpg"
                alt={t('ՍԱՖ ԿԱՊԻՏԱԼ ՍՊԸ (ԷԱ)')}
                className="w-full max-w-[400px] h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('Հորիզոն Ինվեստ ՓԲԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Շինարար՝')}</strong>{' '}
              <span className="text-gray-800">{t('Հորիզոն-95 ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Գրասենյակի հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('ՀՀ, ք․ Երևան, Բուզանդի 99 շենք, բն․ 28')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">
                {t('Նորակառույցի հասցե՝')}
              </strong>{' '}
              <span className="text-gray-800">{t('Ֆ. Վերֆելի 40/2')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37477541215"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 77541215
              </a>
              {' | '}
              <a
                href="tel:+37496541212"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 96541212
              </a>
              {' | '}
              <a
                href="tel:+37499206080"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 99206080
              </a>
              {' | '}
              <a
                href="tel:+37410224345"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 10224345
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/Horizon-Invest-1.jpg"
                  alt={t('Հորիզոն Ինվեստ ՓԲԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/constractors/Horizon-Invest-2[1].jpg"
                  alt={t('Հորիզոն Ինվեստ ՓԲԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('Իմպերիալ Քոնսթրաքշն ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">{t('ՀՀ, ք. Երևան, Ն.Գոգոլի փողոց, 24/23')}</span>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/constractors/Imperial_2[1][1].jpg"
                  alt={t('Իմպերիալ Քոնսթրաքշն ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/constractors/Imperial_6[1][1].jpg"
                  alt={t('Իմպերիալ Քոնսթրաքշն ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«ՇԻՆ ՍԵՐՎԻՍ ԳՐՈՒՊ» ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ՇԻՆ ՍԵՐՎԻՍ ԳՐՈՒՊ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('Մարզ Կոտայք, Աբովյան, գ. Առինջ, Բ թաղամասի 4-րդ փողոց, 2-րդ նրբանցք 6/1 հասցե')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37433940000"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 33 940000
              </a>
              {' | '}
              <a
                href="tel:+37460535353"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 60 535353
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="flex justify-center items-center">
              <img
                src="https://www.evoca.am/file_manager/constractors/shin%20service-min.jpg"
                alt={t('«ՇԻՆ ՍԵՐՎԻՍ ԳՐՈՒՊ» ՍՊԸ')}
                className="w-full max-w-[400px] h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('Ջեթ Սեթ ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">{t('ՀՀ, ք. Երևան, Հ. Աբելյան փողոց, 2/1')}</span>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/constractors/JetSet2[1][1].jpg"
                  alt={t('Ջեթ Սեթ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/constractors/JetSet3[1][1].jpg"
                  alt={t('Ջեթ Սեթ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('Մագաս ՍՊԸ (ԷԱ)'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">{t('ՀՀ, ք. Երևան, Գյուրջյան փողոց, 11/5')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37477541215"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +37477 541215
              </a>
              {' | '}
              <a
                href="tel:+37496541212"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +37496 541212
              </a>
              {' | '}
              <a
                href="tel:+37410224345"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +37410 224345
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Magas2.png"
                  alt={t('Մագաս ՍՊԸ (ԷԱ)')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Magas6.png"
                  alt={t('Մագաս ՍՊԸ (ԷԱ)')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('ՏԵՍԱՐԱՆ ՓՐՈՋԵՔԹ ՍՊԸ'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('Մարզ Կոտայք, համայնք Նոր Հաճն, գյուղ Քանաքեռավան')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37493449744"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 93 44 97 44
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/tes.png"
                  alt={t('ՏԵՍԱՐԱՆ ՓՐՈՋԵՔԹ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/constractors/tesaran2[1]-min[1].jpg"
                  alt={t('ՏԵՍԱՐԱՆ ՓՐՈՋԵՔԹ ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: t('«ՇԻՆ ՍԵՐՎԻՍ ԳՐՈՒՊ» ՍՊԸ (Առինջ 5-րդ փ.)'),
      details: (
        <div className="space-y-4">
          <div className="space-y-2 text-xs sm:text-sm md:text-base break-words">
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Կառուցապատող՝')}</strong>{' '}
              <span className="text-gray-800">{t('«ՇԻՆ ՍԵՐՎԻՍ ԳՐՈՒՊ» ՍՊԸ')}</span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հասցե՝')}</strong>{' '}
              <span className="text-gray-800">
                {t('Մարզ Կոտայք, համայնք Աբովյան, գյուղ Առինջ, Բ թաղամասի 5-րդ փողոց, 17 հասցե')}
              </span>
            </p>
            <p>
              <strong className="text-[#6200ee] font-bold">{t('Հեռ.՝')}</strong>{' '}
              <a
                href="tel:+37433940000"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 33 940000
              </a>
              {' | '}
              <a
                href="tel:+37460535353"
                className="text-gray-800 hover:text-[#6200ee] no-underline"
              >
                +374 60 535353
              </a>
            </p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x sm:divide-gray-200">
              <div className="flex justify-center items-center">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/shin-1-web%20(1).png"
                  alt={t('«ՇԻՆ ՍԵՐՎԻՍ ԳՐՈՒՊ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex justify-center items-center sm:pl-4">
                <img
                  src="https://www.evoca.am/file_manager/Constractors/shin-1-web%20(1).png"
                  alt={t('«ՇԻՆ ՍԵՐՎԻՍ ԳՐՈՒՊ» ՍՊԸ')}
                  className="w-full max-w-[300px] h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        <Header />

        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-12 sm:mb-16 min-w-0">
          {/* Ընթացիկ էջի հստակ ցուցիչ */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-purple-50 border border-purple-200/80 rounded-xl px-3.5 py-2.5 mb-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-700 shrink-0" />
              <span className="text-gray-600 shrink-0">{t('Ընթացիկ էջ՝')}</span>
              <span className="font-bold text-purple-900 truncate">
                {t('Կառուցապատողներ')}
              </span>
            </div>
            <span className="text-[11px] sm:text-xs font-semibold text-purple-700 bg-white px-2.5 py-0.5 rounded-full border border-purple-100 shrink-0">
              {developersList.length} {t('կառուցապատող')}
            </span>
          </div>

          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-5 sm:mb-8">
            <Link
              to="/"
              className="hover:text-purple-700 flex items-center no-underline text-gray-500"
            >
              <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
            <span>›</span>
            <span className="text-purple-800 font-semibold bg-purple-100 px-2 py-0.5 rounded-md">
              {t('Կառուցապատողներ')}
            </span>
          </div>

          <div className="w-full bg-white rounded-2xl sm:rounded-[30px] p-4 sm:p-8 md:p-14 shadow-sm border border-gray-100 min-w-0">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 sm:mb-6 leading-tight break-normal">
              {t('Կառուցապատողներ')}
            </h1>

            <div className="space-y-3 sm:space-y-4 text-gray-700 text-xs sm:text-base leading-relaxed mb-8 sm:mb-10">
              <p>
                {t('Ձեռք բերեք Ձեր նորաոճ և հարմարավետ բնակարանը')}{' '}
                <span className="text-[#6200ee] font-semibold">Evocabank</span>
                {t('-ի հետ:')}
              </p>
              <p>
                {t(
                  'Ծանոթացեք մեզ հետ համագործակցող կառուցապատող կազմակերպությունների ցանկին և անհրաժեշտ տեղեկատվությանը ստորև.'
                )}
              </p>
            </div>

            <h2 className="text-base sm:text-lg md:text-xl font-extrabold text-gray-900 uppercase tracking-wide mb-4 sm:mb-6">
              {t('ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ')}
            </h2>

            {/* Բացվող-փակվող ցանկ (Accordion) */}
            <div className="space-y-2.5 sm:space-y-3 max-w-4xl min-w-0">
              {developersList.map((dev, index) => {
                const isOpen = openIndex === index;

                return (
                  <div
                    key={index}
                    className={`rounded-xl sm:rounded-2xl border transition-all duration-200 overflow-hidden min-w-0 ${
                      isOpen
                        ? 'border-purple-400 bg-purple-50/20 shadow-sm'
                        : 'border-purple-200/80 bg-white hover:border-purple-400'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(index)}
                      className="w-full px-3.5 sm:px-6 py-3.5 sm:py-4 flex items-center gap-3 sm:gap-4 text-left bg-transparent border-none cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-4 h-4 sm:w-5 sm:h-5 text-[#6200ee] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                      <span className="text-xs sm:text-sm md:text-base font-bold text-gray-800 leading-snug break-normal">
                        {dev.name}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-3.5 sm:px-6 pb-4 sm:pb-5 pt-2 sm:pl-15 text-xs sm:text-sm md:text-base text-gray-600 border-t border-purple-100 leading-relaxed min-w-0">
                        {dev.details}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}