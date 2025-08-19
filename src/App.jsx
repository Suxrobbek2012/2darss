import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import logo from './assets/LOGO (1).png'
import logo2 from './assets/LOGO (2).png'

const App = () => {
  const { t, i18n } = useTranslation();
  const [darkMode, setDarkMode] = useState(false);

  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div
      className={`container mx-auto min-h-screen p-4 transition-colors duration-500 ${
        darkMode ? "bg-black text-white" : "bg-[#C4B5A5] text-black"
      }`}
    >
      <div className='flex items-center justify-center gap-10'>
        <h1 className='text-center text-5xl font-bold'>LOGO</h1>
        <h1 className="text-center text-5xl font-bold">{t('home')}</h1>
        <h1 className="text-center text-5xl font-bold">{t('about')}</h1>
        <h1 className="text-center text-5xl font-bold">{t('portfolio')}</h1>
        
        <button 
          onClick={() => setDarkMode(!darkMode)} 
          className='px-4 py-2 rounded-lg btn btn-primary text-white hover:bg-blue-700'
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <div className='flex items-center justify-center mt-10 gap-8'>
        <div>
          <h1 className="w-[420px] text-center text-4xl font-bold">{t('name')}</h1>
          <h1 className="w-[426px] text-center text-2xl font-bold">{t('text')}</h1>
          <button className='px-4 py-2 mt-4 rounded-lg bg-green-600 text-white btn btn-success'>
            {t('btn')}
          </button>
        </div>
        <div>
          <img src={logo2}  alt="logo2" className='w-[480px]' />
        </div>
      </div>

      <div className='flex justify-center gap-4 mt-10'>
        <button className='px-4 py-2 rounded-lg btn btn-error text-white' onClick={() => changeLang("uz")}>O'zbekcha</button>
        <button className='px-4 py-2 rounded-lg btn btn-error text-white' onClick={() => changeLang('ru')}>Русский</button>
        <button className='px-4 py-2 rounded-lg btn btn-error text-white' onClick={() => changeLang('en')}>English</button>
      </div>
    </div>
  );
};

export default App;
