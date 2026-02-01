import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { useTheme } from '../theme';
import { ThemeKey, THEMES } from '../theme/colors';
import { typography, spacing, borderRadius } from '../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface ThemeSwitchProps {
    current: ThemeKey;
    onChange: (theme: ThemeKey) => void;
}

const THEME_OPTIONS: { key: ThemeKey; label: string }[] = [
    { key: 'dynamic', label: 'Dynamic' },
    { key: 'standard', label: 'Eco Modern' },
    { key: 'modern', label: 'Modern' },
];



export const ThemeSwitch = ({ current, onChange }: ThemeSwitchProps) => {
    const { theme } = useTheme();

    const renderPreview = (themeKey: ThemeKey) => {
        const previewTheme = THEMES[themeKey];
        return (
            <View style={{
                width: '100%',
                aspectRatio: 0.55, // Phone aspect ratio
                backgroundColor: previewTheme.bg,
                borderRadius: borderRadius.md,
                overflow: 'hidden',
                borderWidth: 1,
                borderColor: previewTheme.border,
                position: 'relative',
            }}>
                {/* Header */}
                <View style={{
                    height: '18%',
                    backgroundColor: previewTheme.headerGradientStart,
                    padding: 4,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}>
                    <View style={{ width: 16, height: 4, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 2 }} />
                    <View style={{ flexDirection: 'row', gap: 2 }}>
                        <View style={{ width: 4, height: 4, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 2 }} />
                        <View style={{ width: 4, height: 4, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 2 }} />
                    </View>
                </View>

                {/* Body Content Mockup */}
                <View style={{ padding: 6, gap: 6 }}>
                    {/* Card Mockup */}
                    <View style={{
                        height: 30,
                        backgroundColor: previewTheme.card,
                        borderRadius: borderRadius.sm,
                        borderWidth: 0.5,
                        borderColor: previewTheme.borderLight,
                        flexDirection: 'row',
                        alignItems: 'center',
                        padding: 4,
                        gap: 4
                    }}>
                        <View style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: previewTheme.primaryFaded, alignItems: 'center', justifyContent: 'center' }}>
                            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: previewTheme.primary }} />
                        </View>
                        <View style={{ flex: 1, height: 4, backgroundColor: previewTheme.borderLight, borderRadius: 2 }} />
                    </View>

                    {/* Grid Icons Mockup */}
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4, justifyContent: 'space-between' }}>
                        {[1, 2, 3, 4].map((i) => (
                            <View key={i} style={{
                                width: '47%',
                                aspectRatio: 1,
                                backgroundColor: previewTheme.card,
                                borderRadius: borderRadius.sm,
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderWidth: 0.5,
                                borderColor: previewTheme.borderLight
                            }}>
                                <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: previewTheme.primaryFaded }} />
                            </View>
                        ))}
                    </View>
                </View>

                {/* Bottom Tab Mockup */}
                <View style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 12,
                    backgroundColor: previewTheme.navBg,
                    borderTopWidth: 0.5,
                    borderTopColor: previewTheme.navBorder,
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    alignItems: 'center'
                }}>
                    <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: previewTheme.primary }} />
                    <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: previewTheme.navInactive }} />
                    <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: previewTheme.navInactive }} />
                </View>
            </View>
        );
    };

    return (
        <View>
            <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                gap: spacing.md,
            }}>
                {THEME_OPTIONS.map((themeOption) => {
                    const isActive = current === themeOption.key;
                    return (
                        <TouchableOpacity
                            key={themeOption.key}
                            onPress={() => onChange(themeOption.key)}
                            activeOpacity={0.8}
                            style={{
                                flex: 1,
                                alignItems: 'center',
                                gap: spacing.sm,
                            }}
                        >
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Text style={{
                                    fontSize: typography.fontSize.sm,
                                    fontWeight: isActive ? typography.fontWeight.bold : typography.fontWeight.medium,
                                    color: isActive ? theme.primary : theme.textSecondary,
                                    textAlign: 'center',
                                }} numberOfLines={1}>
                                    {themeOption.label}
                                </Text>
                                {isActive && <Ionicons name="chevron-down" size={12} color={theme.primary} style={{ marginLeft: 2 }} />}
                            </View>

                            <View style={{
                                width: '100%',
                                shadowColor: isActive ? theme.primary : 'transparent',
                                shadowOffset: { width: 0, height: 4 },
                                shadowOpacity: isActive ? 0.3 : 0,
                                shadowRadius: 8,
                                elevation: isActive ? 4 : 0,
                                transform: [{ scale: isActive ? 1.05 : 1 }],
                            }}>
                                {renderPreview(themeOption.key)}
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};
