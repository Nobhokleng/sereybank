import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme';
import { Header, Input, Button } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';

interface BillPaymentScreenProps {
    onBack?: () => void;
    onPaymentSuccess?: () => void;
}

export const BillPaymentScreen = ({ onBack, onPaymentSuccess }: BillPaymentScreenProps) => {
    const { theme } = useTheme();
    const [provider, setProvider] = useState('EDC');
    const [reference, setReference] = useState('');
    const [amount, setAmount] = useState('');

    // Simulate bill lookup
    const showBillDetails = reference.length > 3;
    const outstandingAmount = 42.30;
    const dueDate = 'Feb 15, 2026';

    const providers = ['EDC', 'EAC'];

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Electricity Bill" onBack={onBack} />

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ padding: spacing.lg, paddingBottom: 100 }}
            >
                {/* Icon */}
                <View style={{ alignItems: 'center', marginBottom: spacing.xl }}>
                    <Text style={{ fontSize: 48 }}>⚡</Text>
                </View>

                {/* Provider Selection */}
                <View style={{ marginBottom: spacing.lg }}>
                    <Text style={{
                        fontSize: typography.fontSize.sm,
                        fontWeight: typography.fontWeight.semibold,
                        color: theme.textSecondary,
                        marginBottom: spacing.sm,
                    }}>
                        Provider
                    </Text>
                    <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                        {providers.map((p) => {
                            const isActive = provider === p;
                            return (
                                <TouchableOpacity
                                    key={p}
                                    onPress={() => setProvider(p)}
                                    style={{
                                        flex: 1,
                                        padding: spacing.md,
                                        borderRadius: borderRadius.md,
                                        borderWidth: 2,
                                        borderColor: isActive ? theme.primary : theme.border,
                                        backgroundColor: isActive ? theme.primaryFaded : theme.card,
                                    }}
                                >
                                    <Text style={{
                                        fontSize: typography.fontSize.sm,
                                        fontWeight: typography.fontWeight.semibold,
                                        color: isActive ? theme.primary : theme.text,
                                        textAlign: 'center',
                                    }}>
                                        {p}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>

                {/* Bill Reference */}
                <Input
                    label="Bill Reference"
                    value={reference}
                    onChange={setReference}
                    placeholder="Enter reference number"
                    required
                />

                {/* Bill Details (shown when reference is entered) */}
                {showBillDetails && (
                    <View style={{
                        backgroundColor: theme.cardAlt,
                        borderRadius: borderRadius.md,
                        padding: spacing.base,
                        marginBottom: spacing.lg,
                        borderWidth: 1,
                        borderColor: theme.border,
                    }}>
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            color: theme.textSecondary,
                            marginBottom: 4,
                        }}>
                            Outstanding
                        </Text>
                        <Text style={{
                            fontSize: typography.fontSize['4xl'],
                            fontWeight: typography.fontWeight.extrabold,
                            color: theme.text,
                            marginBottom: 4,
                        }}>
                            ${outstandingAmount.toFixed(2)}
                        </Text>
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            color: theme.textSecondary,
                        }}>
                            Due: {dueDate}
                        </Text>
                    </View>
                )}

                {/* Amount Input */}
                <Input
                    label="Amount (USD)"
                    value={amount || (showBillDetails ? outstandingAmount.toString() : '')}
                    onChange={setAmount}
                    placeholder="0.00"
                    keyboardType="decimal-pad"
                    required
                />

                {/* Pay Button */}
                <View style={{ marginTop: spacing.xl }}>
                    <Button
                        onPress={() => onPaymentSuccess?.()}
                        disabled={!amount && !showBillDetails}
                    >
                        Pay Now
                    </Button>
                </View>
            </ScrollView>
        </View>
    );
};
