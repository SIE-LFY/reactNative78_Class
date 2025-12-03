import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
// Language Pack
import en from './languages/enUS.json'
import zh from './languages/zhCN.json'
import th from './languages/thTH.json'
import es from './languages/esMX.json'
import id from './languages/idID.json'

const resources = {
    en: {
        translation: en,
    },
    zh: {
        translation: zh,
    },
    th: {
        translation: th,
    },
    es: {
        translation: es,
    },
    id: {
        translation: id,
    },
}

i18n.use(initReactI18next)
    .init({
        compatibilityJSON: 'v3', // Compatible with Android
        resources,
        fallbackLng: 'zh', // The default language is also used when setting a language that does not exist
        interpolation: {
            escapeValue: false,
        },
    }, err => {
        // error
        if (err) {
            throw err
        }
        // Adding an extra layer of functions here is for the convenience of doing other unified processing while switching languages in the future
        i18n.setLocalLanguage = function (value) {
            // Set the language of project text
            this.changeLanguage(value)
        }
        // initialization
        // i18n.setLocalLanguage(i18n.language);
        //i18n.setLocalLanguage('en')
    })


export default i18n

