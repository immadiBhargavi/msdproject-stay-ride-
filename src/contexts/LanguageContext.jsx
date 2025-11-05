import React, { createContext, useContext, useMemo, useState } from 'react'

const KEY = 'hb_lang'

const strings = {
  en: {
    home: 'Find your next stay',
    search_placeholder: 'Where are you going?',
    subscribe: 'Subscribe',
    car_rentals: 'Car rentals near you'
  },
  hi: {
    home: 'अपना अगला ठिकाना खोजें',
    search_placeholder: 'आप कहां जा रहे हैं?',
    subscribe: 'सदस्यता लें',
    car_rentals: 'आपके पास कार किराया'
  }
}

const LanguageContext = createContext({ lang: 'en', setLang: () => {}, t: strings.en })

export function LanguageProvider({ children }){
  const [lang, setLang] = useState(() => {
    try{ return localStorage.getItem(KEY) || 'en' }catch{return 'en'}
  })

  const t = useMemo(() => strings[lang] || strings.en, [lang])

  const setLangAndSave = (l) => { setLang(l); try{ localStorage.setItem(KEY, l) }catch{} }

  return (
    <LanguageContext.Provider value={{ lang, setLang: setLangAndSave, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(){ return useContext(LanguageContext) }

export default LanguageContext
