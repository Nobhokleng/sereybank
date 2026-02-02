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
                            backgroundColor: theme.card,
                            padding: spacing.base,
                            borderRadius: borderRadius.xl,
                            borderWidth: 1,
                            borderColor: theme.cardBorder,
                            marginBottom: spacing.md,
                            shadowColor: theme.shadow,
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.08,
                            shadowRadius: 8,
                            elevation: 3,
                        }}
                    >
                        <View style={{
                            width: 48,
                            height: 48,
                            borderRadius: borderRadius.lg,
                            backgroundColor: theme.tabBg,
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: spacing.md,
                        }}>
                            <Ionicons name={option.icon as any} size={24} color={theme.text} />
                        </View>

                        <View style={{ flex: 1 }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                                <Text style={{ fontSize: typography.fontSize.md, fontWeight: typography.fontWeight.semibold, color: theme.text }}>
                                    {option.title}
                                </Text>
                                {option.tag && (
                                    <View style={{
                                        backgroundColor: theme.tagBg,
                                        paddingHorizontal: 6,
                                        paddingVertical: 2,
                                        borderRadius: 4,
                                    }}>
                                        <Text style={{ fontSize: 10, fontWeight: typography.fontWeight.bold, color: theme.tagText, textTransform: 'uppercase' }}>
                                            {option.tag}
                                        </Text>
                                    </View>
                                )}
                            </View>
                            <Text style={{ fontSize: typography.fontSize.sm, color: theme.textSecondary, marginTop: 2 }}>
                                {option.subtitle}
                            </Text>
                        </View>

                        <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
};
