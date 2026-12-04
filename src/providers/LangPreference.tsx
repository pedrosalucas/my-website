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
    const [messagesLang, setMessagesLangState] = React.useState<Language>('en-us');
    const [isReady, setIsReady] = React.useState<boolean>(false);

    React.useEffect(() => {
        const storageLang = localStorage.getItem('language');
        if (isLanguage(storageLang)) {
            setMessagesLangState(storageLang);
        } else {
            localStorage.setItem('language', 'en-us');
        }
        setIsReady(true);
    }, []);

    const setMessagesLang: React.Dispatch<React.SetStateAction<Language>> = React.useCallback((value) => {
        setMessagesLangState((prev) => {
            const next = typeof value === 'function' ? value(prev) : value;
            localStorage.setItem('language', next);
            return next;
        });
    }, []);

    return (
        <LangContext.Provider value={{ messages: messagesData[messagesLang], messagesLang, setMessagesLang }}>
            <div style={{ visibility: isReady ? 'visible' : 'hidden' }}>
                {children}
            </div>
        </LangContext.Provider>
    );
};
