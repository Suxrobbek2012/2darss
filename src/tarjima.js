import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        home: "Home",
        about: "About",
        portfolio: "Portfolio",
        name: "Work that we produce for our clients",
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.",
        btn: "Get more details"
      },  
    },
    ru: {
      translation: {
        home: "Главная",
        about: "О нас",
        portfolio: "Портфолио",
        name: "Работа, которую мы производим для наших клиентов",
        text: "Lorem Ipsum - это просто фиктивный текст полиграфической и верстки. Lorem Ipsum стал стандартом в этой отрасли.",
        btn: "Получить больше информации"
      },
    },
    uz: {
      translation: {
        home: "Bosh sahifa",
        about: "Haqida",
        portfolio: "Portfolio",
        name: "Mijozlarimiz uchun ishlab chiqadigan ishlarimiz",
        text: "Lorem Ipsum - bu bosma va dizayn sanoati uchun oddiy soxta matn. Lorem Ipsum sanoatning standartiga aylandi.",
        btn: "Ko'proq ma'lumot olish"
      },
    },
  },
  lng: "uz", 
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
