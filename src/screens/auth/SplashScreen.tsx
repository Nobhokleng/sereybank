import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../theme';
import { typography, spacing } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface SplashScreenProps {
    onComplete: () => void;
}

export const SplashScreen = ({ onComplete }: SplashScreenProps) => {
    const { theme } = useTheme();

    useEffect(() => {
        const timer = setTimeout(onComplete, 2200);
        return () => clearTimeout(timer);
    }, []);

    return (
        <LinearGradient
            colors={[theme.headerGradientStart, theme.headerGradientEnd, theme.primaryDark]}
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
        >
            {/* Logo Container */}
            <View style={{
                width: 88,
                height: 88,
                borderRadius: 22,
                backgroundColor: theme.dashboardCardAlt,
                borderWidth: 1,
                borderColor: theme.featuredCardBorder,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: spacing.lg,
            }}>
                <Ionicons name="wallet" size={44} color={theme.featuredCardTitle} />
            </View>

            {/* App Name */}
            <Text style={{
                fontSize: typography.fontSize['5xl'],
                fontWeight: typography.fontWeight.bold,
                color: theme.featuredCardTitle,
                letterSpacing: -0.5,
                marginBottom: 4,
            }}>
                SereyBank
            </Text>

            <Text style={{
                fontSize: typography.fontSize.sm,
                color: theme.featuredCardChevron,
                letterSpacing: 2,
                fontWeight: typography.fontWeight.medium,
                textTransform: 'uppercase',
                marginBottom: spacing['4xl'],
            }}>
                Mobile Banking
            </Text>

            {/* Loading Indicator */}
            <ActivityIndicator size="large" color={theme.featuredCardTitle} />
        </LinearGradient>
    );
};
