import React from 'react';
import messages_en from '../translations/en-us.json';
import messages_pt from '../translations/pt-br.json';
import type { Language } from '../types/preferences';
import type { Translations } from '../types/portfolio';

interface LangContextValue {
    messages: Translations;
    messagesLang: Language;
    setMessagesLang: React.Dispatch<React.SetStateAction<Language>>;
}

interface LangPreferenceProps {
    children: React.ReactNode;
}

export const LangContext = React.createContext<LangContextValue | undefined>(undefined);

const messagesData: Record<Language, Translations> = {
    'en-us': messages_en,
    'pt-br': messages_pt,
};

function isLanguage(value: string | null): value is Language {
    return value === 'en-us' || value === 'pt-br';
}

/** Returns the active translation messages, language code, and setter. */
export function useLang(): LangContextValue {
    const context = React.useContext(LangContext);
    if (!context) {
        throw new Error('useLang must be used within a LangPreference provider');
    }
    return context;
}

/** Manages and persists the application's active language preference. */
export const LangPreference = ({ children }: LangPreferenceProps) => {
    const [messagesLang, setMessagesLang] = React.useState<Language>('en-us');

    React.useEffect(() => {
        const storageLang = localStorage.getItem('language');
        if (!isLanguage(storageLang)) {
            localStorage.setItem('language', 'en-us');
        } else {
            setMessagesLang(storageLang);
        }
    }, []);

    React.useEffect(() => {
        if (messagesLang === 'pt-br') {
            localStorage.setItem('language', 'pt-br');
        } else {
            localStorage.setItem('language', 'en-us');
        }
    }, [messagesLang]);

    return (
        <LangContext.Provider value={{ messages: messagesData[messagesLang], messagesLang, setMessagesLang }}>
            {children}
        </LangContext.Provider>
    );
};
