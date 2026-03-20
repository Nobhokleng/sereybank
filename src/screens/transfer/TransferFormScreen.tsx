import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useTheme } from '../../theme';
import { Header, Input, Button } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface TransferFormScreenProps {
    onBack: () => void;
    onContinue: (amount: string, dest: string) => void;
    type: string;
}

export const TransferFormScreen = ({ onBack, onContinue, type }: TransferFormScreenProps) => {
    const { theme } = useTheme();
    const [destination, setDestination] = useState('');
    const [amount, setAmount] = useState('');
    const [amountError, setAmountError] = useState('');
    const [note, setNote] = useState('');

    const validateAmount = (value: string): boolean => {
        const num = parseFloat(value);
        if (!value || isNaN(num)) {
            setAmountError('Please enter a valid amount.');
            return false;
        }
        if (num <= 0) {
            setAmountError('Amount must be greater than zero.');
            return false;
        }
        if (!/^\d+(\.\d{1,2})?$/.test(value)) {
            setAmountError('Amount can have at most 2 decimal places.');
            return false;
        }
        setAmountError('');
        return true;
    };

    const isBakong = type.includes('bakong');
    const title = type === 'own' ? 'Own Account' : isBakong ? 'Bakong Transfer' : 'Transfer';
    const label = isBakong ? 'Bakong ID / Phone' : 'Recipient Account';
    const placeholder = isBakong ? '+855 12 345 678' : 'Enter account number';

    const showRecipient = isBakong && destination.length > 8;

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title={title} onBack={onBack} />

            <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
                <Input
                    label={label}
                    value={destination}
                    onChange={setDestination}
                    placeholder={placeholder}
                    keyboardType={isBakong ? 'phone-pad' : 'numeric'}
                    required
                />

                {showRecipient && (
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        backgroundColor: theme.primaryFaded,
                        padding: spacing.md,
                        borderRadius: borderRadius.xl,
                        marginBottom: spacing.base,
                        gap: spacing.md,
                        shadowColor: theme.primary,
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 6,
                        elevation: 2,
                    }}>
                        <View style={{
                            width: 36,
                            height: 36,
                            borderRadius: borderRadius.sm,
                            backgroundColor: theme.primary,
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <Text style={{ color: theme.featuredCardTitle, fontWeight: typography.fontWeight.bold }}>DS</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={{ fontWeight: typography.fontWeight.semibold, color: theme.text }}>Dara Sok</Text>
                            <Text style={{ fontSize: typography.fontSize.sm, color: theme.textSecondary }}>
                                {type === 'bakong' ? 'ACLEDA Bank' : 'Bakong Wallet'}
                            </Text>
                        </View>
                        <Ionicons name="checkmark-circle" size={20} color={theme.primary} />
                    </View>
                )}

                <Input
                    label="Amount (USD)"
                    value={amount}
                    onChange={(val) => { setAmount(val); if (amountError) validateAmount(val); }}
                    placeholder="0.00"
                    keyboardType="numeric"
                    required
                />

                {amountError ? (
                    <Text style={{ fontSize: typography.fontSize.sm, color: theme.error, marginTop: -8, marginBottom: spacing.base }}>
                        {amountError}
                    </Text>
                ) : amount ? (
                    <Text style={{ fontSize: typography.fontSize.sm, color: theme.textSecondary, marginTop: -8, marginBottom: spacing.base }}>
                        ≈ ៛{(parseFloat(amount) * 4080).toLocaleString()} KHR
                    </Text>
                ) : null}

                <Input
                    label="Note (Optional)"
                    value={note}
                    onChange={setNote}
                    placeholder="Add a note"
                />

                <View style={{ marginTop: spacing.xl }}>
                    <Button onPress={() => { if (validateAmount(amount)) onContinue(amount, destination); }} disabled={!amount || !destination}>
                        Continue
                    </Button>
                </View>
            </ScrollView>
        </View>
    );
};
