import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../theme';
import { Button, SecondaryButton } from '../../components';
import { typography, spacing } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface WelcomeScreenProps {
    onActivate: () => void;
    onOpenAccount: () => void;
    onSignIn: () => void;
}

export const WelcomeScreen = ({ onActivate, onOpenAccount, onSignIn }: WelcomeScreenProps) => {
    const { theme } = useTheme();

    return (
        <LinearGradient
            colors={[theme.headerGradientStart, theme.headerGradientEnd]}
            style={{ flex: 1 }}
        >
            {/* Content */}
            <View style={{ flex: 1, paddingHorizontal: spacing['5xl'], justifyContent: 'center', alignItems: 'center' }}>
                {/* Icon */}
                <View style={{
                    width: 140,
                    height: 140,
                    borderRadius: 70,
                    marginBottom: spacing['2xl'],
                    backgroundColor: 'rgba(255,255,255,0.06)',
                    borderWidth: 1,
                    borderColor: 'rgba(255,255,255,0.1)',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    <View style={{
                        width: 100,
                        height: 100,
                        borderRadius: 50,
                        backgroundColor: 'rgba(255,255,255,0.08)',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                        <Ionicons name="phone-portrait" size={50} color="#FFFFFF" />
                    </View>
                </View>

                {/* Title */}
                <Text style={{
                    fontSize: typography.fontSize['4xl'],
                    fontWeight: typography.fontWeight.bold,
                    color: '#FFFFFF',
                    textAlign: 'center',
                    marginBottom: spacing.md,
                    lineHeight: typography.lineHeight.tight * typography.fontSize['4xl'],
                }}>
                    Welcome to SereyBank
                </Text>

                {/* Subtitle */}
                <Text style={{
                    fontSize: typography.fontSize.base,
                    color: 'rgba(255,255,255,0.6)',
                    textAlign: 'center',
                    lineHeight: typography.lineHeight.normal * typography.fontSize.base,
                    maxWidth: 300,
                }}>
                    Your money, your way. Transfer, pay, and manage with Bakong integration.
                </Text>
            </View>

            {/* Buttons */}
            <View style={{ paddingHorizontal: spacing['5xl'], paddingBottom: spacing['4xl'] }}>
                <Button
                    onPress={onActivate}
                    style={{ backgroundColor: '#FFFFFF', marginBottom: spacing.md }}
                    textColor={theme.textInverse}
                >
                    Activate Mobile Banking
                </Button>

                <SecondaryButton
                    onPress={onOpenAccount}
                    style={{ borderColor: 'rgba(255,255,255,0.3)', marginBottom: spacing.base }}
                >
                    Open New Account
                </SecondaryButton>

                {/* Sign In Link */}
                <TouchableOpacity onPress={onSignIn} style={{ paddingVertical: spacing.sm, alignItems: 'center' }}>
                    <Text style={{ fontSize: typography.fontSize.base, color: 'rgba(255,255,255,0.6)' }}>
                        Already registered? <Text style={{ fontWeight: typography.fontWeight.bold, color: '#FFFFFF' }}>Sign In</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
};
