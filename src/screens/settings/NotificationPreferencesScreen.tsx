import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { Header } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { useNotifications } from '../../contexts/NotificationContext';

interface NotificationPreferences {
    pushEnabled: boolean;
    transactionEnabled: boolean;
    securityEnabled: boolean;
    promotionalEnabled: boolean;
    systemEnabled: boolean;
    soundEnabled: boolean;
    vibrationEnabled: boolean;
}

const PREFERENCES_KEY = '@notification_preferences';

const defaultPreferences: NotificationPreferences = {
    pushEnabled: true,
    transactionEnabled: true,
    securityEnabled: true,
    promotionalEnabled: true,
    systemEnabled: true,
    soundEnabled: true,
    vibrationEnabled: true,
};

interface NotificationPreferencesScreenProps {
    onBack: () => void;
}

export const NotificationPreferencesScreen = ({ onBack }: NotificationPreferencesScreenProps) => {
    const { theme } = useTheme();
    const { requestPermissions } = useNotifications();
    const [preferences, setPreferences] = useState<NotificationPreferences>(defaultPreferences);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPreferences();
    }, []);

    const loadPreferences = async () => {
        try {
            const stored = await AsyncStorage.getItem(PREFERENCES_KEY);
            if (stored) {
                setPreferences(JSON.parse(stored));
            }
        } catch (error) {
            console.error('Error loading preferences:', error);
        } finally {
            setLoading(false);
        }
    };

    const savePreferences = async (newPreferences: NotificationPreferences) => {
        try {
            await AsyncStorage.setItem(PREFERENCES_KEY, JSON.stringify(newPreferences));
            setPreferences(newPreferences);
        } catch (error) {
            console.error('Error saving preferences:', error);
            Alert.alert('Error', 'Failed to save preferences');
        }
    };

    const togglePreference = async (key: keyof NotificationPreferences) => {
        const newPreferences = { ...preferences, [key]: !preferences[key] };

        // If enabling push notifications, request permissions
        if (key === 'pushEnabled' && !preferences.pushEnabled) {
            const granted = await requestPermissions();
            if (!granted) {
                Alert.alert(
                    'Permission Denied',
                    'Please enable notifications in your device settings to receive push notifications.'
                );
                return;
            }
        }

        await savePreferences(newPreferences);
    };

    const PreferenceSection = ({ title, description }: { title: string; description?: string }) => (
        <View style={{ marginTop: spacing.xl, marginBottom: spacing.md }}>
            <Text
                style={{
                    fontSize: typography.fontSize.base,
                    fontWeight: typography.fontWeight.bold,
                    color: theme.text,
                    marginBottom: description ? spacing.xs : 0,
                }}
            >
                {title}
            </Text>
            {description && (
                <Text
                    style={{
                        fontSize: typography.fontSize.sm,
                        color: theme.textSecondary,
                    }}
                >
                    {description}
                </Text>
            )}
        </View>
    );

    const PreferenceItem = ({
        icon,
        title,
        description,
        value,
        onToggle,
        disabled,
    }: {
        icon: string;
        title: string;
        description: string;
        value: boolean;
        onToggle: () => void;
        disabled?: boolean;
    }) => (
        <View
            style={{
                backgroundColor: theme.card,
                borderRadius: borderRadius.lg,
                padding: spacing.base,
                marginBottom: spacing.sm,
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing.md,
                borderWidth: 1.5,
                borderColor: theme.border,
                opacity: disabled ? 0.5 : 1,
            }}
        >
            <View
                style={{
                    width: 44,
                    height: 44,
                    borderRadius: borderRadius.md,
                    backgroundColor: theme.primaryFaded,
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Ionicons name={icon as any} size={22} color={theme.primary} />
            </View>
            <View style={{ flex: 1 }}>
                <Text
                    style={{
                        fontSize: typography.fontSize.base,
                        fontWeight: typography.fontWeight.semibold,
                        color: theme.text,
                        marginBottom: 2,
                    }}
                >
                    {title}
                </Text>
                <Text
                    style={{
                        fontSize: typography.fontSize.sm,
                        color: theme.textSecondary,
                    }}
                >
                    {description}
                </Text>
            </View>
            <Switch
                value={value}
                onValueChange={onToggle}
                trackColor={{ false: theme.border, true: theme.primaryFaded }}
                thumbColor={value ? theme.primary : theme.textLight}
                disabled={disabled}
            />
        </View>
    );

    if (loading) {
        return (
            <View style={{ flex: 1, backgroundColor: theme.bg }}>
                <Header title="Notification Preferences" onBack={onBack} />
                <View
                    style={{
                        flex: 1,
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Text style={{ fontSize: typography.fontSize.base, color: theme.textSecondary }}>
                        Loading preferences...
                    </Text>
                </View>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Notification Preferences" onBack={onBack} />

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{
                    paddingHorizontal: spacing.lg,
                    paddingBottom: spacing.xl,
                }}
            >
                {/* Push Notifications */}
                <PreferenceSection
                    title="Push Notifications"
                    description="Allow the app to send you push notifications"
                />
                <PreferenceItem
                    icon="notifications"
                    title="Enable Push Notifications"
                    description="Receive notifications on your device"
                    value={preferences.pushEnabled}
                    onToggle={() => togglePreference('pushEnabled')}
                />

                {/* Notification Types */}
                <PreferenceSection
                    title="Notification Types"
                    description="Choose which types of notifications you want to receive"
                />
                <PreferenceItem
                    icon="cash"
                    title="Transactions"
                    description="Payments, transfers, and account activity"
                    value={preferences.transactionEnabled}
                    onToggle={() => togglePreference('transactionEnabled')}
                    disabled={!preferences.pushEnabled}
                />
                <PreferenceItem
                    icon="shield-checkmark"
                    title="Security Alerts"
                    description="Login attempts, password changes, and security updates"
                    value={preferences.securityEnabled}
                    onToggle={() => togglePreference('securityEnabled')}
                    disabled={!preferences.pushEnabled}
                />
                <PreferenceItem
                    icon="megaphone"
                    title="Promotions & Offers"
                    description="Special deals and promotional campaigns"
                    value={preferences.promotionalEnabled}
                    onToggle={() => togglePreference('promotionalEnabled')}
                    disabled={!preferences.pushEnabled}
                />
                <PreferenceItem
                    icon="information-circle"
                    title="System Updates"
                    description="App updates and important announcements"
                    value={preferences.systemEnabled}
                    onToggle={() => togglePreference('systemEnabled')}
                    disabled={!preferences.pushEnabled}
                />

                {/* Notification Settings */}
                <PreferenceSection
                    title="Notification Settings"
                    description="Customize how notifications appear and sound"
                />
                <PreferenceItem
                    icon="volume-high"
                    title="Sound"
                    description="Play sound when receiving notifications"
                    value={preferences.soundEnabled}
                    onToggle={() => togglePreference('soundEnabled')}
                    disabled={!preferences.pushEnabled}
                />
                <PreferenceItem
                    icon="phone-portrait"
                    title="Vibration"
                    description="Vibrate when receiving notifications"
                    value={preferences.vibrationEnabled}
                    onToggle={() => togglePreference('vibrationEnabled')}
                    disabled={!preferences.pushEnabled}
                />

                {/* Info Box */}
                <View
                    style={{
                        backgroundColor: theme.cardAlt,
                        borderRadius: borderRadius.lg,
                        padding: spacing.base,
                        marginTop: spacing.xl,
                        flexDirection: 'row',
                        gap: spacing.md,
                        borderWidth: 1,
                        borderColor: theme.border,
                    }}
                >
                    <Ionicons
                        name="information-circle"
                        size={20}
                        color={theme.primary}
                        style={{ marginTop: 2 }}
                    />
                    <Text
                        style={{
                            flex: 1,
                            fontSize: typography.fontSize.sm,
                            color: theme.textSecondary,
                            lineHeight: 20,
                        }}
                    >
                        Security alerts are highly recommended and cannot be completely disabled for
                        your account safety.
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
};
