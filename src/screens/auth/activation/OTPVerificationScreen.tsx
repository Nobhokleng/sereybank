import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../../../theme';
import { Header, OTPInput } from '../../../components';
import { typography } from '../../../theme/typography';
import { spacing } from '../../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface OTPVerificationScreenProps {
    onVerify: () => void;
    onBack: () => void;
    phoneNumber?: string;
}

export const OTPVerificationScreen = ({ onVerify, onBack, phoneNumber = '+855 12 345 678' }: OTPVerificationScreenProps) => {
    const { theme } = useTheme();
    const [otp, setOtp] = useState('');

    useEffect(() => {
        if (otp.length === 6) {
            setTimeout(onVerify, 600);
        }
    }, [otp]);

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Verification" onBack={onBack} />

            <View style={{ flex: 1, padding: spacing.lg, alignItems: 'center' }}>
                <View style={{
                    width: 64,
                    height: 64,
                    borderRadius: 16,
                    backgroundColor: theme.primaryFaded,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: spacing.xl,
                    marginTop: spacing.xl,
                }}>
                    <Ionicons name="shield-checkmark" size={32} color={theme.primary} />
                </View>

                <Text style={{
                    fontSize: typography.fontSize['xl'],
                    fontWeight: typography.fontWeight.bold,
                    color: theme.text,
                    marginBottom: spacing.sm,
                    textAlign: 'center',
                }}>
                    Verify Your Number
                </Text>

                <Text style={{
                    fontSize: typography.fontSize.base,
                    color: theme.textSecondary,
                    marginBottom: spacing['2xl'],
                    textAlign: 'center',
                    lineHeight: typography.lineHeight.normal * typography.fontSize.base,
                }}>
                    We sent a 6-digit code to{'\n'}
                    <Text style={{ fontWeight: typography.fontWeight.bold, color: theme.text }}>{phoneNumber}</Text>
                </Text>

                <OTPInput value={otp} onChange={setOtp} />

                <TouchableOpacity style={{ marginTop: spacing['2xl'] }}>
                    <Text style={{ fontSize: typography.fontSize.sm, color: theme.textLight }}>
                        Didn't receive? <Text style={{ color: theme.primary, fontWeight: typography.fontWeight.semibold }}>Resend 0:45</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};
