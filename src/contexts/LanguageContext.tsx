
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

// Define languages
const languages = {
  en: {
    // Login Screen
    login: 'Login',
    email: 'Email',
    password: 'Password',
    loginBtn: 'Login',
    loginSubtitle: 'Welcome to SmartKisaan',
    
    // Dashboard
    welcomeBack: 'Welcome back',
    weather: 'Weather Report',
    soil: 'Soil Health',
    diseases: 'Crop Diseases',
    market: 'Market Prices',
    
    // Features
    uploadPhoto: 'Upload Photo',
    schemes: 'Government Schemes',
    chatbot: 'Ask Expert',
    calculator: 'Profit Calculator',
    
    // Common
    apply: 'Apply',
    calculate: 'Calculate',
    ask: 'Ask',
    upload: 'Upload',
    logout: 'Logout',
    
    // Weather
    temperature: 'Temperature',
    humidity: 'Humidity',
    rainfall: 'Rainfall',
    
    // Market
    crop: 'Crop',
    price: 'Price',
    location: 'Location',
    
    // Calculator
    inputCost: 'Input Cost',
    sellingPrice: 'Selling Price',
    profit: 'Profit',
    loss: 'Loss',
    
    // Alerts
    alertsNearby: 'Alerts in your region',
    
    // Language
    changeLanguage: 'Change Language',
  },
  hi: {
    // Login Screen
    login: 'लॉगिन',
    email: 'ईमेल',
    password: 'पासवर्ड',
    loginBtn: 'लॉगिन करें',
    loginSubtitle: 'स्मार्ट किसान में आपका स्वागत है',
    
    // Dashboard
    welcomeBack: 'वापस स्वागत है',
    weather: 'मौसम की रिपोर्ट',
    soil: 'मिट्टी स्वास्थ्य',
    diseases: 'फसल रोग',
    market: 'बाजार मूल्य',
    
    // Features
    uploadPhoto: 'फोटो अपलोड करें',
    schemes: 'सरकारी योजनाएँ',
    chatbot: 'विशेषज्ञ से पूछें',
    calculator: 'लाभ कैलकुलेटर',
    
    // Common
    apply: 'आवेदन करें',
    calculate: 'गणना करें',
    ask: 'पूछें',
    upload: 'अपलोड करें',
    logout: 'लॉगआउट',
    
    // Weather
    temperature: 'तापमान',
    humidity: 'आर्द्रता',
    rainfall: 'वर्षा',
    
    // Market
    crop: 'फसल',
    price: 'मूल्य',
    location: 'स्थान',
    
    // Calculator
    inputCost: 'इनपुट लागत',
    sellingPrice: 'विक्रय मूल्य',
    profit: 'लाभ',
    loss: 'हानि',
    
    // Alerts
    alertsNearby: 'आपके क्षेत्र में अलर्ट',
    
    // Language
    changeLanguage: 'भाषा बदलें',
  }
};

type LanguageType = 'en' | 'hi';
type TranslationsType = typeof languages.en;

interface LanguageContextType {
  currentLanguage: LanguageType;
  setLanguage: (lang: LanguageType) => void;
  t: (key: keyof TranslationsType) => string;
}

const LanguageContext = createContext<LanguageContextType>({} as LanguageContextType);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [currentLanguage, setCurrentLanguage] = useState<LanguageType>('en');
  
  // Update language when user changes
  useEffect(() => {
    if (user?.language) {
      setCurrentLanguage(user.language);
    }
  }, [user]);
  
  // Set language and save to localStorage
  const setLanguage = (lang: LanguageType) => {
    setCurrentLanguage(lang);
    localStorage.setItem('smartKisaanLanguage', lang);
  };
  
  // Check local storage on mount
  useEffect(() => {
    const storedLang = localStorage.getItem('smartKisaanLanguage') as LanguageType | null;
    if (storedLang && (storedLang === 'en' || storedLang === 'hi')) {
      setCurrentLanguage(storedLang);
    }
  }, []);
  
  // Translation function
  const t = (key: keyof TranslationsType) => {
    return languages[currentLanguage][key] || languages.en[key] || key;
  };
  
  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
