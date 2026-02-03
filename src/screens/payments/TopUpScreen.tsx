import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '../../theme';
import { Header, Input, Button } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { triggerLightHaptic } from '../../utils/haptics';

interface TopUpScreenProps {
    onBack: () => void;
    onContinue: (amount: string, phone: string) => void;
}

export const TopUpScreen = ({ onBack, onContinue }: TopUpScreenProps) => {
    const { theme } = useTheme();
    const [phone, setPhone] = useState('');
    const [amount, setAmount] = useState('');

    const amounts = ['1', '2', '5', '10', '20', '50'];

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Mobile Top-Up" onBack={onBack} />

            <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
                <Input
                    label="Phone Number"
                    value={phone}
                    onChange={setPhone}
                    placeholder="+855 XX XXX XXXX"
                    keyboardType="phone-pad"
                    required
                />

                <Text style={{
                    fontSize: typography.fontSize.sm,
                    fontWeight: typography.fontWeight.semibold,
                    color: theme.textSecondary,
                    marginTop: spacing.md,
                    marginBottom: spacing.sm,
                }}>
                    Select Amount
                </Text>

                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
                    {amounts.map((val) => (
                        <TouchableOpacity
                            key={val}
                            onPress={() => {
                                triggerLightHaptic();
                                setAmount(val);
                            }}
                            style={{
                                width: '30%',
                                paddingVertical: spacing.md,
                                borderRadius: borderRadius.md,
                                borderWidth: 2,
                                borderColor: amount === val ? theme.primary : theme.featuredCardBorder,
                                backgroundColor: amount === val ? theme.primaryFaded : theme.featuredCardBg,
                                alignItems: 'center',
                            }}
                        >
                            <Text style={{
                                fontWeight: typography.fontWeight.bold,
                                color: amount === val ? theme.primary : theme.featuredCardTitle,
                                fontSize: typography.fontSize.lg,
                            }}>
                                ${val}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={{ marginTop: spacing.xl }}>
                    <Button onPress={() => onContinue(amount, phone)} disabled={!amount || !phone}>
                        Top Up Now
                    </Button>
                </View>
            </ScrollView>
        </View>
    );
};
