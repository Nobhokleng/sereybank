import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';
import { ThemeKey } from '../theme/colors';
import { typography, spacing, borderRadius } from '../theme/spacing';

interface ThemeSwitchProps {
    current: ThemeKey;
    onChange: (theme: ThemeKey) => void;
}

const THEME_OPTIONS: { key: ThemeKey; label: string; emoji: string }[] = [
    { key: 'light', label: 'Light', emoji: '☀️' },
    { key: 'dark', label: 'Dark', emoji: '🌙' },
    { key: 'midnight', label: 'Midnight', emoji: '🌌' },
];

export const ThemeSwitch = ({ current, onChange }: ThemeSwitchProps) => {
    const { theme } = useTheme();

    return (
        <View style={{
            flexDirection: 'row',
            gap: 6,
            padding: 4,
            borderRadius: borderRadius.lg,
            backgroundColor: theme.bgAlt,
        }}>
            {THEME_OPTIONS.map((themeOption) => {
                const isActive = current === themeOption.key;
                return (
                    <TouchableOpacity
                        key={themeOption.key}
                        onPress={() => onChange(themeOption.key)}
                        style={{
                            flex: 1,
                            padding: spacing.sm,
                            borderRadius: borderRadius.md,
                            backgroundColor: isActive ? theme.card : 'transparent',
                            alignItems: 'center',
                            shadowColor: isActive ? theme.shadow : 'transparent',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: isActive ? 0.1 : 0,
                            shadowRadius: 8,
                            elevation: isActive ? 2 : 0,
                        }}
                    >
                        <Text style={{ fontSize: typography.fontSize.lg, marginBottom: 4 }}>
                            {themeOption.emoji}
                        </Text>
                        <Text style={{
                            fontSize: typography.fontSize.xs,
                            fontWeight: isActive ? typography.fontWeight.bold : typography.fontWeight.medium,
                            color: isActive ? theme.primary : theme.textSecondary,
                        }}>
                            {themeOption.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};
