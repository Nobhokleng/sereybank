import React, { createContext, useContext, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { THEMES, Theme, ThemeKey } from './colors';

interface ThemeContextType {
    theme: Theme;
    themeKey: ThemeKey;
    setTheme: (key: ThemeKey) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = '@sereybank_theme';

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [themeKey, setThemeKey] = useState<ThemeKey>('dynamic');

    React.useEffect(() => {
        loadTheme();
    }, []);

    const loadTheme = async () => {
        try {
            const saved = await AsyncStorage.getItem(THEME_STORAGE_KEY);
            if (saved && (saved === 'dynamic' || saved === 'modern' || saved === 'standard')) {
                setThemeKey(saved as ThemeKey);
            }
        } catch (error) {
            console.log('Error loading theme:', error);
        }
    };

    const setTheme = async (key: ThemeKey) => {
        try {
            await AsyncStorage.setItem(THEME_STORAGE_KEY, key);
            setThemeKey(key);
        } catch (error) {
            console.log('Error saving theme:', error);
        }
    };

    const theme = THEMES[themeKey];

    return (
        <ThemeContext.Provider value={{ theme, themeKey, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};
