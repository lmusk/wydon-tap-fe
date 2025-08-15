import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import translationEN from './locales/en.json';
import translationES from './locales/es.json';
import translationPT from './locales/pt.json';
import translationZH from './locales/zh.json';
import translationRU from './locales/ru.json';
import translationKO from './locales/ko.json';

const resources = {
    en: {
        translation: translationEN
    },
    es: {
        translation: translationES
    },
    pt: {
        translation: translationPT
    },
    zh: {
        translation: translationZH
    },
    ru: {
        translation: translationRU
    },
    ko: {
        translation: translationKO
    }    
};

i18n.use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    })
    .then();

export default i18n;
