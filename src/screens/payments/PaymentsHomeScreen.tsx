import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { Header } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { triggerLightHaptic } from '../../utils/haptics';

interface PaymentsHomeScreenProps {
    onSelectCategory: (category: string) => void;
}

export const PaymentsHomeScreen = ({ onSelectCategory }: PaymentsHomeScreenProps) => {
    const { theme } = useTheme();

    const categories = [
        { key: 'topup', icon: 'phone-portrait', label: 'Mobile\nTop-up' },
        { key: 'electricity', icon: 'flash', label: 'Electricity' },
        { key: 'water', icon: 'water', label: 'Water' },
        { key: 'internet', icon: 'wifi', label: 'Internet\n& TV' },
        { key: 'gov', icon: 'business', label: 'Governance' },
        { key: 're', icon: 'home', label: 'Real Estate' },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Payments" />

            <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
                <Text style={{ fontSize: typography.fontSize.base, color: theme.textSecondary, marginBottom: spacing.lg }}>
                    Payment Categories
                </Text>

                <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: spacing.lg }}>
                    {categories.map((cat, index) => (
                        <TouchableOpacity
                            key={index}
                            onPress={() => {
                                triggerLightHaptic();
                                onSelectCategory(cat.key);
                            }}
                            style={{
                                width: '30%',
                                alignItems: 'center',
                                gap: spacing.xs,
                            }}
                        >
                            <View style={{
                                width: 56,
                                height: 56,
                                borderRadius: 28, // Circle
                                backgroundColor: theme.primaryFaded,
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderWidth: 1,
                                borderColor: theme.glassBorder, // Subtle glass border
                            }}>
                                <Ionicons name={cat.icon as any} size={24} color={theme.primaryLight} />
                            </View>
                            <Text style={{
                                fontSize: 11,
                                fontWeight: typography.fontWeight.semibold,
                                color: theme.text,
                                textAlign: 'center',
                                lineHeight: 14,
                            }}>
                                {cat.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};
