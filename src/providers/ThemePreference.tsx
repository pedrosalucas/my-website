import React from 'react';
import type { Theme } from '../types/preferences';

interface ThemeContextValue {
    currentTheme: Theme;
    setCurrentTheme: React.Dispatch<React.SetStateAction<Theme>>;
}

interface ThemePreferenceProps {
    children: React.ReactNode;
}

export const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined);

function isTheme(value: string | null): value is Theme {
    return value === 'theme-light' || value === 'theme-dark';
}

/** Returns the active theme and setter from ThemeContext. */
export function useTheme(): ThemeContextValue {
    const context = React.useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemePreference provider');
    }
    return context;
}

/** Manages and persists the application's light/dark theme preference. */
export const ThemePreference = ({ children }: ThemePreferenceProps) => {
    const [currentTheme, setCurrentThemeState] = React.useState<Theme>('theme-dark');

    React.useEffect(() => {
        const storageTheme = localStorage.getItem('theme');
        if (isTheme(storageTheme)) {
            setCurrentThemeState(storageTheme);
            document.body.className = storageTheme;
        } else {
            localStorage.setItem('theme', 'theme-dark');
            setCurrentThemeState('theme-dark');
            document.body.className = 'theme-dark';
        }
    }, []);

    const setCurrentTheme: React.Dispatch<React.SetStateAction<Theme>> = React.useCallback((value) => {
        setCurrentThemeState((prev) => {
            const next = typeof value === 'function' ? value(prev) : value;
            localStorage.setItem('theme', next);
            document.body.className = next;
            return next;
        });
    }, []);

    return (
        <ThemeContext.Provider value={{ currentTheme, setCurrentTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
