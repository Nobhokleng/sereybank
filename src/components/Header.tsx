import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme';
import { typography, spacing } from '../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface HeaderProps {
    title: string;
    onBack?: () => void;
    right?: React.ReactNode;
}

export const Header = ({ title, onBack, right }: HeaderProps) => {
    const { theme } = useTheme();

    return (
        <LinearGradient
            colors={[theme.headerGradientStart, theme.headerGradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
                height: 56,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: spacing.base,
            }}
        >
            {onBack ? (
                <TouchableOpacity onPress={onBack} style={{ padding: 4 }}>
                    <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
                </TouchableOpacity>
            ) : (
                <View style={{ width: 32 }} />
            )}

            <Text style={{
                fontSize: typography.fontSize.xl,
                fontWeight: typography.fontWeight.semibold,
                color: '#FFFFFF',
                letterSpacing: -0.3,
            }}>
                {title}
            </Text>

            {right || <View style={{ width: 32 }} />}
        </LinearGradient>
    );
};
