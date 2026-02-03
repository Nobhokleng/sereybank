import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useTheme } from '../../theme';
import { Header } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { ACCOUNT_PROFILE } from '../../utils/accountConfig';

interface SettingsScreenProps {
    onSignOut?: () => void;
    onViewProfile?: () => void;
    onViewAccount?: () => void;
    onViewTransactions?: () => void;
    onViewThemes?: () => void;
    onNotifications?: () => void;
}

export const SettingsScreen = ({ onSignOut, onViewProfile, onViewAccount, onViewTransactions, onViewThemes, onNotifications }: SettingsScreenProps) => {
    const { theme, themeKey, setTheme } = useTheme();

    const sections = [
        {
            title: 'Account',
            items: [
                { icon: 'eye-outline', label: 'Account Details', action: onViewAccount },
                { icon: 'bar-chart-outline', label: 'Transaction History', action: onViewTransactions },
                { icon: 'people-outline', label: 'Manage Beneficiaries' },
            ],
        },
        {
            title: 'Security',
            items: [
                { icon: 'key-outline', label: 'Change PIN' },
                { icon: 'lock-closed-outline', label: 'Change Password' },
                { icon: 'phone-portrait-outline', label: 'Device Management' },
            ],
        },
        {
            title: 'Settings',
            items: [
                { icon: 'color-palette-outline', label: 'Themes', action: onViewThemes },
                { icon: 'globe-outline', label: 'Language (English)' },
                { icon: 'notifications-outline', label: 'Notifications', action: onNotifications },
                { icon: 'cash-outline', label: 'Exchange Rate' },
            ],
        },
        {
            title: 'Support',
            items: [
                { icon: 'location-outline', label: 'ATM Locator' },
                { icon: 'chatbubble-outline', label: 'Contact Us' },
                { icon: 'help-circle-outline', label: 'FAQ & Help' },
                { icon: 'document-text-outline', label: 'Terms & Privacy' },
            ],
        },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="More" />

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ padding: spacing.lg, paddingBottom: 100 }}
            >
                {/* User Profile Card */}
                <TouchableOpacity
                    onPress={onViewProfile}
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: spacing.base,
                        padding: spacing.lg,
                        borderRadius: borderRadius.xl,
                        backgroundColor: theme.card,
                        marginBottom: spacing.lg,
                        shadowColor: theme.shadow,
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 8,
                        elevation: 2,
                    }}
                >
                    <Image
                        source={require('../../../assets/profile.png')}
                        style={{
                            width: 52,
                            height: 52,
                            borderRadius: 26,
                        }}
                    />
                    <View style={{ flex: 1 }}>
                        <Text style={{
                            fontSize: typography.fontSize.lg,
                            fontWeight: typography.fontWeight.bold,
                            color: theme.text,
                        }}>
                            {ACCOUNT_PROFILE.fullName}
                        </Text>
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            color: theme.textSecondary,
                        }}>
                            {ACCOUNT_PROFILE.phone}
                        </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={theme.textLight} />
                </TouchableOpacity>



                {/* Settings Sections */}
                {sections.map((section, sectionIndex) => (
                    <View key={sectionIndex} style={{ marginBottom: spacing.lg }}>
                        <Text style={{
                            fontSize: typography.fontSize.xs,
                            fontWeight: typography.fontWeight.bold,
                            color: theme.textSecondary,
                            textTransform: 'uppercase',
                            letterSpacing: 1,
                            marginBottom: spacing.sm,
                            paddingLeft: 4,
                        }}>
                            {section.title}
                        </Text>
                        <View style={{
                            backgroundColor: theme.card,
                            borderRadius: borderRadius.xl,
                            overflow: 'hidden',
                            shadowColor: theme.shadow,
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.1,
                            shadowRadius: 8,
                            elevation: 2,
                        }}>
                            {section.items.map((item, itemIndex) => (
                                <TouchableOpacity
                                    key={itemIndex}
                                    onPress={(item as any).action}
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        gap: spacing.md,
                                        padding: spacing.base,
                                        paddingHorizontal: spacing.lg,
                                        borderBottomWidth: itemIndex < section.items.length - 1 ? 1 : 0,
                                        borderBottomColor: theme.divider,
                                    }}
                                >
                                    <Ionicons name={item.icon as any} size={20} color={theme.textSecondary} />
                                    <Text style={{
                                        flex: 1,
                                        fontSize: typography.fontSize.base,
                                        fontWeight: typography.fontWeight.medium,
                                        color: theme.text,
                                    }}>
                                        {item.label}
                                    </Text>
                                    <Ionicons name="chevron-forward" size={16} color={theme.textLight} />
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                ))}

                {/* Sign Out Button */}
                <TouchableOpacity
                    onPress={onSignOut}
                    style={{
                        padding: spacing.base,
                        borderRadius: borderRadius.lg,
                        backgroundColor: theme.logoutBg,
                        alignItems: 'center',
                        marginBottom: spacing.lg,
                    }}
                >
                    <Text style={{
                        fontSize: typography.fontSize.md,
                        fontWeight: typography.fontWeight.semibold,
                        color: theme.logoutText,
                    }}>
                        Sign Out
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};
