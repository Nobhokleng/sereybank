import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../../../theme';
import { Button } from '../../../components';
import { typography } from '../../../theme/typography';
import { spacing } from '../../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface BiometricSetupScreenProps {
    onEnable: () => void;
    onSkip: () => void;
}

export const BiometricSetupScreen = ({ onEnable, onSkip }: BiometricSetupScreenProps) => {
    const { theme } = useTheme();

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg, padding: spacing['2xl'] }}>
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <View style={{
                    width: 100,
                    height: 100,
                    borderRadius: 50,
                    backgroundColor: theme.primaryFaded,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: spacing['2xl'],
                }}>
                    <Ionicons name="finger-print" size={56} color={theme.primary} />
                </View>

                <Text style={{
                    fontSize: typography.fontSize['3xl'],
                    fontWeight: typography.fontWeight.bold,
                    color: theme.text,
                    marginBottom: spacing.md,
                    textAlign: 'center',
                }}>
                    Enable Biometric Login
                </Text>

                <Text style={{
                    fontSize: typography.fontSize.base,
                    color: theme.textSecondary,
                    textAlign: 'center',
                    lineHeight: typography.lineHeight.normal * typography.fontSize.base,
                    marginBottom: spacing['2xl'],
                }}>
                    Use your fingerprint or Face ID for quick and secure access to your account.
                </Text>

                <Button onPress={onEnable} style={{ marginBottom: spacing.md }}>
                    Enable Biometrics
                </Button>

                <TouchableOpacity onPress={onSkip} style={{ padding: spacing.md }}>
                    <Text style={{ fontSize: typography.fontSize.base, color: theme.textSecondary }}>
                        Skip for now
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};
