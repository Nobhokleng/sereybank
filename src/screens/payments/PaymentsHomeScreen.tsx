import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '../../theme';
import { Header } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';

interface PaymentsHomeScreenProps {
    onSelectCategory: (category: string) => void;
}

export const PaymentsHomeScreen = ({ onSelectCategory }: PaymentsHomeScreenProps) => {
    const { theme } = useTheme();

    const categories = [
        { key: 'topup', icon: '📱', label: 'Mobile\nTop-up', color: 'rgba(245,124,0,.12)' },
        { key: 'electricity', icon: '⚡', label: 'Electricity', color: 'rgba(245,158,11,.12)' },
        { key: 'water', icon: '💧', label: 'Water', color: 'rgba(37,99,235,.12)' },
        { key: 'internet', icon: '📡', label: 'Internet\n& TV', color: 'rgba(168,85,247,.12)' },
        { key: 'gov', icon: '🏛️', label: 'Governance', color: 'rgba(99,102,241,.12)' },
        { key: 're', icon: '🏠', label: 'Real Estate', color: 'rgba(20,184,166,.12)' },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Payments" />

            <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
                <Text style={{ fontSize: typography.fontSize.base, color: theme.textSecondary, marginBottom: spacing.lg }}>
                    Payment Categories
                </Text>

                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
                    {categories.map((cat, index) => (
                        <TouchableOpacity
                            key={index}
                            onPress={() => onSelectCategory(cat.key)}
                            style={{
                                width: '30%',
                                backgroundColor: theme.quickActionBg,
                                paddingVertical: spacing.lg,
                                borderRadius: borderRadius.xl,
                                alignItems: 'center',
                                gap: spacing.sm,
                                shadowColor: theme.shadow,
                                shadowOffset: { width: 0, height: 2 },
                                shadowOpacity: 0.1,
                                shadowRadius: 8,
                                elevation: 2,
                            }}
                        >
                            <View style={{
                                width: 48,
                                height: 48,
                                borderRadius: borderRadius.lg,
                                backgroundColor: cat.color,
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}>
                                <Text style={{ fontSize: 24 }}>{cat.icon}</Text>
                            </View>
                            <Text style={{
                                fontSize: 11,
                                fontWeight: typography.fontWeight.semibold,
                                color: theme.text,
                                textAlign: 'center',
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
