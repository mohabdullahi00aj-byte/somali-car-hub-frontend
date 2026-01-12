import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'so';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    home: 'Home',
    search: 'Search',
    favorites: 'Favorites',
    messages: 'Messages',
    profile: 'Profile',
    searchCars: 'Search cars...',
    filters: 'Filters',
    allBrands: 'All Brands',
    priceRange: 'Price Range',
    year: 'Year',
    transmission: 'Transmission',
    location: 'Location',
    featuredCars: 'Featured Cars',
    viewDetails: 'View Details',
    contactSeller: 'Contact Seller',
    makeOffer: 'Make Offer',
    addToFavorites: 'Add to Favorites',
    manual: 'Manual',
    automatic: 'Automatic',
    usd: 'USD',
    sos: 'SOS',
  },
  so: {
    home: 'Guriga',
    search: 'Raadi',
    favorites: 'Jecel',
    messages: 'Fariimaha',
    profile: 'Akaawnta',
    searchCars: 'Raadi baabuur...',
    filters: 'Shaandheeyo',
    allBrands: 'Dhammaan Noocyada',
    priceRange: 'Qiimaha',
    year: 'Sannad',
    transmission: 'Gaar',
    location: 'Goob',
    featuredCars: 'Baabuurta Muhiimka ah',
    viewDetails: 'Arag Faahfaahinta',
    contactSeller: 'La Xiriir Iibiyaha',
    makeOffer: 'Samee Soo Jeedin',
    addToFavorites: 'Ku Dar Jecelka',
    manual: 'Gacanta',
    automatic: 'Otomaatig',
    usd: 'USD',
    sos: 'SOS',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('so');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
