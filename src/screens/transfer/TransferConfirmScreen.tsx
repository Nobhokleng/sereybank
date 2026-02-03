import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../theme';
import { Header, Button } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { ACCOUNT_INFO } from '../../utils/accountConfig';

interface TransferConfirmScreenProps {
    onBack: () => void;
    onConfirm: () => void;
    amount: string;
    destination: string;
    type: string;
}

export const TransferConfirmScreen = ({ onBack, onConfirm, amount, destination, type }: TransferConfirmScreenProps) => {
    const { theme } = useTheme();

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Confirm Transfer" onBack={onBack} />

            <View style={{ flex: 1, padding: spacing.lg }}>
                <View style={{
                    backgroundColor: theme.card,
                    borderRadius: borderRadius['2xl'],
                    padding: spacing.xl,
                    borderWidth: 1,
                    borderColor: theme.cardBorder,
                    shadowColor: theme.shadow,
                    shadowOffset: { width: 0, height: 6 },
                    shadowOpacity: 0.12,
                    shadowRadius: 16,
                    elevation: 6,
                }}>
                    <View style={{ alignItems: 'center', marginBottom: spacing.xl }}>
                        <Text style={{ fontSize: typography.fontSize.sm, color: theme.textSecondary }}>You are sending</Text>
                        <Text style={{ fontSize: typography.fontSize['6xl'], fontWeight: typography.fontWeight.extrabold, color: theme.primary, marginTop: 4 }}>
                            ${parseFloat(amount).toFixed(2)}
                        </Text>
                    </View>

                    {[
                        ['From', ACCOUNT_INFO.display],
                        ['To', destination],
                        ['Recipient', 'Dara Sok'],
                        ['Channel', type.toUpperCase()],
                        ['Fee', 'Free'],
                    ].map(([label, value], i) => (
                        <View key={i} style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            paddingVertical: spacing.md,
                            borderTopWidth: 1,
                            borderTopColor: theme.divider,
                        }}>
                            <Text style={{ color: theme.textSecondary }}>{label}</Text>
                            <Text style={{ fontWeight: typography.fontWeight.semibold, color: theme.text }}>{value}</Text>
                        </View>
                    ))}
                </View>

                <View style={{ marginTop: spacing.xl }}>
                    <Button onPress={onConfirm}>
                        Confirm & Send
                    </Button>
                </View>
            </View>
        </View>
    );
};
