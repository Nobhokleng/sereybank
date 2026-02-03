import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '../../theme';
import { Header, Input, Button } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { ACCOUNT_INFO } from '../../utils/accountConfig';

interface QRPaymentDetailsScreenProps {
    onBack: () => void;
    onPay: (amount: string) => void;
    merchantData?: {
        name: string;
        id: string;
        emoji: string;
    };
}

export const QRPaymentDetailsScreen = ({
    onBack,
    onPay,
    merchantData = { name: 'Brown Coffee Sen Sok', id: 'MC-20241205-0034', emoji: '☕' }
}: QRPaymentDetailsScreenProps) => {
    const { theme } = useTheme();
    const [amount, setAmount] = useState('');

    const khrAmount = parseFloat(amount || '0') * 4080;

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Payment Details" onBack={onBack} />

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ padding: spacing.lg }}
            >
                {/* Merchant Info */}
                <View style={{ alignItems: 'center', marginBottom: spacing.xl }}>
                    <View style={{
                        width: 64,
                        height: 64,
                        borderRadius: borderRadius.xl,
                        backgroundColor: theme.primaryFaded,
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: spacing.md,
                    }}>
                        <Text style={{ fontSize: 32 }}>{merchantData.emoji}</Text>
                    </View>

                    <Text style={{
                        fontSize: typography.fontSize.xl,
                        fontWeight: typography.fontWeight.bold,
                        color: theme.text,
                        textAlign: 'center',
                        marginBottom: spacing.xs,
                    }}>
                        {merchantData.name}
                    </Text>

                    <Text style={{
                        fontSize: typography.fontSize.sm,
                        color: theme.textSecondary,
                        marginBottom: spacing.sm,
                    }}>
                        {merchantData.id}
                    </Text>

                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        backgroundColor: theme.tagBg,
                        paddingVertical: 4,
                        paddingHorizontal: spacing.sm,
                        borderRadius: borderRadius.sm,
                    }}>
                        <Ionicons name="shield-checkmark" size={14} color={theme.tagText} style={{ marginRight: 4 }} />
                        <Text style={{
                            fontSize: typography.fontSize.xs,
                            fontWeight: typography.fontWeight.semibold,
                            color: theme.tagText,
                        }}>
                            KHQR Verified
                        </Text>
                    </View>
                </View>

                {/* Amount Input */}
                <View style={{ marginBottom: spacing.lg }}>
                    <Input
                        label="Amount (USD)"
                        value={amount}
                        onChange={setAmount}
                        placeholder="0.00"
                        keyboardType="decimal-pad"
                    />
                    {amount && (
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            color: theme.textSecondary,
                            marginTop: spacing.xs,
                            marginLeft: 4,
                        }}>
                            ≈ ៛{khrAmount.toLocaleString()} KHR
                        </Text>
                    )}
                </View>

                {/* Pay From Account */}
                <View style={{ marginBottom: spacing.xl }}>
                    <Text style={{
                        fontSize: typography.fontSize.sm,
                        fontWeight: typography.fontWeight.semibold,
                        color: theme.textSecondary,
                        marginBottom: spacing.sm,
                    }}>
                        Pay From
                    </Text>
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        padding: spacing.base,
                        borderRadius: borderRadius.md,
                        backgroundColor: theme.cardAlt,
                        borderWidth: 1.5,
                        borderColor: theme.border,
                    }}>
                        <View style={{
                            width: 36,
                            height: 36,
                            borderRadius: borderRadius.md,
                            backgroundColor: theme.primaryFaded,
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: spacing.md,
                        }}>
                            <Ionicons name="wallet" size={20} color={theme.primary} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={{
                                fontSize: typography.fontSize.base,
                                fontWeight: typography.fontWeight.semibold,
                                color: theme.text,
                            }}>
                                {ACCOUNT_INFO.displayCompact}
                            </Text>
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                color: theme.textSecondary,
                            }}>
                                $8,458.50
                            </Text>
                        </View>
                        <Ionicons name="checkmark-circle" size={24} color={theme.primary} />
                    </View>
                </View>

                {/* Pay Button */}
                <Button
                    onPress={() => onPay(amount)}
                    disabled={!amount || parseFloat(amount) <= 0}
                >
                    Pay Now
                </Button>
            </ScrollView>
        </View>
    );
};
