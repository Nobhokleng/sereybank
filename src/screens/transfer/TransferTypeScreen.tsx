import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '../../theme';
import { Badge, FeaturedCardRow, Header } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { triggerLightHaptic } from '../../utils/haptics';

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
                    <FeaturedCardRow
                        key={index}
                        title={option.title}
                        subtitle={option.subtitle}
                        onPress={() => {
                            triggerLightHaptic();
                            onSelectType(option.key);
                        }}
                        icon={<Ionicons name={option.icon as any} size={28} color={theme.featuredCardIconColor} />}
                        iconBg={theme.featuredCardIconBg}
                        showChevron={false}
                        right={(
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                                {option.tag ? <Badge label={option.tag} /> : null}
                                <Ionicons name="chevron-forward" size={24} color={theme.featuredCardChevron} />
                            </View>
                        )}
                        style={{ marginBottom: spacing.md, padding: spacing.lg, borderRadius: borderRadius['2xl'] }}
                    />
                ))}
            </ScrollView>
        </View>
    );
};
