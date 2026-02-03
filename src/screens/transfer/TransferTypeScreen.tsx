import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '../../theme';
import { Header } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface TransferTypeScreenProps {
    onSelectType: (type: string) => void;
}

export const TransferTypeScreen = ({ onSelectType }: TransferTypeScreenProps) => {
    const { theme } = useTheme();

    const transferOptions = [
        { key: 'own', icon: 'sync', title: 'Own Account', subtitle: 'Between your accounts' },
        { key: 'intra', icon: 'business', title: 'Same Bank', subtitle: 'To another SereyBank account' },
        { key: 'bakong', icon: 'globe', title: 'Bakong Interbank', subtitle: 'Transfer via Bakong', tag: 'Bakong' },
        { key: 'bakong-wallet', icon: 'wallet', title: 'Bakong Wallet', subtitle: 'Send to Bakong wallet', tag: 'Bakong' },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Real Time Transfer" />

            <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
                <Text style={{
                    fontSize: typography.fontSize.base,
                    color: theme.textSecondary,
                    marginBottom: spacing.lg,
                }}>
                    Select transfer type
                </Text>

                {transferOptions.map((option, index) => (
                    <TouchableOpacity
                        key={index}
                        onPress={() => onSelectType(option.key)}
                        activeOpacity={0.7}
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            backgroundColor: theme.featuredCardBg,
                            padding: spacing.lg,
                            borderRadius: borderRadius['2xl'],
                            borderWidth: 1.5,
                            borderColor: theme.featuredCardBorder,
                            marginBottom: spacing.md,
                            shadowColor: theme.featuredCardShadow,
                            shadowOffset: { width: 0, height: 6 },
                            shadowOpacity: 0.25,
                            shadowRadius: 12,
                            elevation: 6,
                        }}
                    >
                        <View style={{
                            width: 56,
                            height: 56,
                            borderRadius: borderRadius.lg,
                            backgroundColor: theme.featuredCardIconBg,
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: spacing.lg,
                            borderWidth: 2,
                            borderColor: theme.primary,
                        }}>
                            <Ionicons name={option.icon as any} size={28} color={theme.featuredCardIconColor} />
                        </View>

                        <View style={{ flex: 1 }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                                <Text style={{ fontSize: typography.fontSize.lg, fontWeight: typography.fontWeight.bold, color: theme.featuredCardTitle }}>
                                    {option.title}
                                </Text>
                                {option.tag && (
                                    <View style={{
                                        backgroundColor: theme.featuredCardTagBg,
                                        paddingHorizontal: 8,
                                        paddingVertical: 2,
                                        borderRadius: 6,
                                    }}>
                                        <Text style={{ fontSize: 10, fontWeight: typography.fontWeight.bold, color: theme.featuredCardTagText, textTransform: 'uppercase', letterSpacing: 0.4 }}>
                                            {option.tag}
                                        </Text>
                                    </View>
                                )}
                            </View>
                            <Text style={{ fontSize: typography.fontSize.sm, color: theme.featuredCardSubtitle, marginTop: 4 }}>
                                {option.subtitle}
                            </Text>
                        </View>

                        <Ionicons name="chevron-forward" size={24} color={theme.featuredCardChevron} />
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
};
