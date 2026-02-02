import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../theme';
import { Header, Input, Button } from '../../../components';
import { typography } from '../../../theme/typography';
import { spacing } from '../../../theme/spacing';

interface AccountVerificationScreenProps {
    onContinue: () => void;
    onBack: () => void;
}

export const AccountVerificationScreen = ({ onContinue, onBack }: AccountVerificationScreenProps) => {
    const { theme } = useTheme();
    const [accountNumber, setAccountNumber] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');

    const isValid = accountNumber.length >= 8 && phoneNumber.length >= 8;

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Activate Account" onBack={onBack} />

            <View style={{ flex: 1, padding: spacing.lg }}>
                <Text style={{
                    fontSize: typography.fontSize['xl'],
                    fontWeight: typography.fontWeight.bold,
                    color: theme.text,
                    marginBottom: spacing.sm,
                }}>
                    Activate Your Account
                </Text>

                <Text style={{
                    fontSize: typography.fontSize.base,
                    color: theme.textSecondary,
                    marginBottom: spacing['2xl'],
                    lineHeight: typography.lineHeight.normal * typography.fontSize.base,
                }}>
                    Enter your account number and registered phone number to verify your identity.
                </Text>

                <Input
                    label="Account Number"
                    value={accountNumber}
                    onChange={setAccountNumber}
                    placeholder="Enter account number"
                    keyboardType="numeric"
                    required
                />

                <Input
                    label="Phone Number"
                    value={phoneNumber}
                    onChange={setPhoneNumber}
                    placeholder="+855 XX XXX XXXX"
                    keyboardType="phone-pad"
                    required
                />

                <View style={{ marginTop: spacing.xl }}>
                    <Button onPress={onContinue} disabled={!isValid}>
                        Continue
                    </Button>
                </View>
            </View>
        </View>
    );
};
