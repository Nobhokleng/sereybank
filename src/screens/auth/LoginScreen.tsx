import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { PINPad, FeaturedCard } from '../../components';
import { useTheme } from '../../theme';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

interface LoginScreenProps {
    onLogin: () => void;
    onForgotPIN: () => void;
}

export const LoginScreen = ({ onLogin, onForgotPIN }: LoginScreenProps) => {
    const { theme } = useTheme();
    const [pin, setPin] = useState('');
    const pinLength = 4; // Default to 4 digits

    React.useEffect(() => {
        if (pin.length === pinLength) {
            // Simulate PIN verification
            setTimeout(() => {
                setPin('');
                onLogin();
            }, 500);
        }
    }, [pin, pinLength]);

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            {/* Header */}
            <LinearGradient
                colors={[theme.headerGradientStart, theme.headerGradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                    padding: spacing['2xl'],
                    paddingTop: spacing['3xl'],
                    paddingBottom: spacing['3xl'],
                    alignItems: 'center',
                    borderBottomLeftRadius: spacing['2xl'],
                    borderBottomRightRadius: spacing['2xl'],
                }}
            >
                {/* Icon */}
                <View style={{
                    width: 64,
                    height: 64,
                    borderRadius: borderRadius.xl,
                    backgroundColor: theme.dashboardCardAlt,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: spacing.md,
                }}>
                    <Ionicons name="wallet" size={32} color={theme.featuredCardTitle} />
                </View>

                <Text style={{
                    fontSize: typography.fontSize['3xl'],
                    fontWeight: typography.fontWeight.bold,
                    color: theme.featuredCardTitle,
                }}>
                    Welcome Back
                </Text>

                <Text style={{
                    fontSize: typography.fontSize.sm,
                    color: theme.featuredCardSubtitle,
                    marginTop: 4,
                }}>
                    Enter PIN to continue
                </Text>
            </LinearGradient>

            {/* PIN Pad */}
            <View style={{ flex: 1, padding: spacing['2xl'], justifyContent: 'center' }}>
                <FeaturedCard>
                    <PINPad value={pin} onChange={setPin} pinLength={pinLength} />
                </FeaturedCard>
            </View>

            {/* Footer */}
            <View style={{ paddingBottom: spacing['3xl'], alignItems: 'center' }}>
                <Text
                    onPress={onForgotPIN}
                    style={{
                        color: theme.primary,
                        fontSize: typography.fontSize.base,
                        fontWeight: typography.fontWeight.semibold,
                    }}
                >
                    Forgot PIN?
                </Text>
            </View>
        </View>
    );
};
