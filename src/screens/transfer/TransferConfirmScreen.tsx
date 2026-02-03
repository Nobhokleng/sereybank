import React from 'react';
import { View, Text } from 'react-native';
import { Header, Button, FeaturedCard } from '../../components';
import { useTheme } from '../../theme';
import { typography, spacing } from '../../theme/spacing';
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
                <FeaturedCard style={{ padding: spacing.xl }}>
                    <View style={{ alignItems: 'center', marginBottom: spacing.xl }}>
                        <Text style={{ fontSize: typography.fontSize.sm, color: theme.featuredCardSubtitle }}>You are sending</Text>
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
                            borderTopColor: theme.featuredCardBorder,
                        }}>
                            <Text style={{ color: theme.featuredCardSubtitle }}>{label}</Text>
                            <Text style={{ fontWeight: typography.fontWeight.semibold, color: theme.featuredCardTitle }}>{value}</Text>
                        </View>
                    ))}
                </FeaturedCard>

                <View style={{ marginTop: spacing.xl }}>
                    <Button onPress={onConfirm}>
                        Confirm & Send
                    </Button>
                </View>
            </View>
        </View>
    );
};
