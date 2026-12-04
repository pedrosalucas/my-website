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

function setTheme(themeName: Theme): void {
    localStorage.setItem('theme', themeName);
    document.body.className = themeName;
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
    const [currentTheme, setCurrentTheme] = React.useState<Theme>('theme-light');

    React.useEffect(() => {
        const storageTheme = localStorage.getItem('theme');
        if (isTheme(storageTheme)) {
            setCurrentTheme(storageTheme);
        } else {
            setCurrentTheme('theme-dark');
        }
    }, []);

    React.useEffect(() => setTheme(currentTheme), [currentTheme]);

    return (
        <ThemeContext.Provider value={{ currentTheme, setCurrentTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
