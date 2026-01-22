import React, { createContext, useContext, useMemo } from 'react';
import { View, ViewProps } from 'react-native';
import { vars } from 'nativewind';
import { getThemeVariables } from '../utils/themes';
import { ThemeId, ThemeMode, Theme } from '../types';

interface ThemeContextType {
    theme: any;
    mode: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType>({ theme: {}, mode: 'light' });

interface ThemeProviderProps extends ViewProps {
    themeId: ThemeId;
    mode: ThemeMode;
    customThemes?: Theme[];
    children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ themeId, mode, customThemes = [], children, style, ...props }) => {
    const themeVars = useMemo(() => getThemeVariables(themeId, mode, customThemes), [themeId, mode, customThemes]);

    // Extract non-css-var properties if needed, but getThemeVariables returns mixed
    // vars() handles the css variables.

    return (
        <ThemeContext.Provider value={{ theme: themeVars.theme, mode: themeVars.mode }}>
            <View
                style={[
                    style,
                    vars(themeVars)
                ]}
                {...props}
            >
                {children}
            </View>
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
