import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../../theme';
import { Header } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { Notification, NotificationStorage, NotificationType } from '../../utils/notificationStorage';

interface NotificationCenterScreenProps {
    onBack: () => void;
}

export const NotificationCenterScreen = ({ onBack }: NotificationCenterScreenProps) => {
    const { theme } = useTheme();
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [filter, setFilter] = useState<NotificationType | 'all'>('all');
    const [loading, setLoading] = useState(true);

    const loadNotifications = useCallback(async () => {
        try {
            setLoading(true);
            let data = await NotificationStorage.getAll();

            // Seed mock data if empty
            if (data.length === 0) {
                await NotificationStorage.seedMockNotifications();
                data = await NotificationStorage.getAll();
            }

            setNotifications(data);
        } catch (error) {
            Alert.alert('Error', 'Failed to load notifications');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadNotifications();
    }, [loadNotifications]);

    const handleMarkAsRead = async (id: string) => {
        try {
            await NotificationStorage.markAsRead(id);
            await loadNotifications();
        } catch (error) {
            Alert.alert('Error', 'Failed to mark notification as read');
        }
    };

    const handleMarkAllAsRead = async () => {
        try {
            await NotificationStorage.markAllAsRead();
            await loadNotifications();
        } catch (error) {
            Alert.alert('Error', 'Failed to mark all as read');
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await NotificationStorage.delete(id);
            await loadNotifications();
        } catch (error) {
            Alert.alert('Error', 'Failed to delete notification');
        }
    };

    const getNotificationIcon = (type: NotificationType, customIcon?: string) => {
        if (customIcon) return customIcon;
        switch (type) {
            case 'transaction': return 'cash-outline';
            case 'security': return 'shield-checkmark-outline';
            case 'promotional': return 'megaphone-outline';
            case 'system': return 'information-circle-outline';
            default: return 'notifications-outline';
        }
    };

    const getNotificationColor = (type: NotificationType) => {
        switch (type) {
            case 'transaction': return theme.primary;
            case 'security': return theme.warning;
            case 'promotional': return theme.accent;
            case 'system': return theme.textSecondary;
            default: return theme.textSecondary;
        }
    };

    const formatTimestamp = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffInMs = now.getTime() - date.getTime();
        const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
        const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
        const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

        if (diffInMinutes < 1) return 'Just now';
        if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
        if (diffInHours < 24) return `${diffInHours}h ago`;
        if (diffInDays < 7) return `${diffInDays}d ago`;
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const filteredNotifications = filter === 'all'
        ? notifications
        : notifications.filter(n => n.type === filter);

    const unreadCount = notifications.filter(n => !n.read).length;

    const FilterButton = ({ label, value, count }: { label: string; value: NotificationType | 'all'; count: number }) => (
        <TouchableOpacity
            onPress={() => setFilter(value)}
            style={{
                paddingVertical: spacing.sm,
                paddingHorizontal: spacing.base,
                borderRadius: borderRadius.md,
                backgroundColor: filter === value ? theme.primaryFaded : theme.cardAlt,
                borderWidth: 1.5,
                borderColor: filter === value ? theme.primary : theme.border,
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing.xs,
            }}
        >
            <Text style={{
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.semibold,
                color: filter === value ? theme.primary : theme.text,
            }}>
                {label}
            </Text>
            {count > 0 && (
                <View style={{
                    backgroundColor: filter === value ? theme.primary : theme.textLight,
                    borderRadius: 10,
                    minWidth: 20,
                    height: 20,
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingHorizontal: 6,
                }}>
                    <Text style={{
                        fontSize: typography.fontSize.xs,
                        fontWeight: typography.fontWeight.bold,
                        color: '#FFFFFF',
                    }}>
                        {count}
                    </Text>
                </View>
            )}
        </TouchableOpacity>
    );

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header
                title="Notifications"
                onBack={onBack}
                rightElement={
                    unreadCount > 0 ? (
                        <TouchableOpacity onPress={handleMarkAllAsRead}>
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                fontWeight: typography.fontWeight.semibold,
                                color: theme.primary,
                            }}>
                                Mark all read
                            </Text>
                        </TouchableOpacity>
                    ) : null
                }
            />

            <View style={{ padding: spacing.lg, gap: spacing.md }}>
                {/* Filter Buttons */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }}>
                    <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                        <FilterButton
                            label="All"
                            value="all"
                            count={notifications.length}
                        />
                        <FilterButton
                            label="Transactions"
                            value="transaction"
                            count={notifications.filter(n => n.type === 'transaction').length}
                        />
                        <FilterButton
                            label="Security"
                            value="security"
                            count={notifications.filter(n => n.type === 'security').length}
                        />
                        <FilterButton
                            label="System"
                            value="system"
                            count={notifications.filter(n => n.type === 'system').length}
                        />
                    </View>
                </ScrollView>

                {/* Results Count */}
                <Text style={{
                    fontSize: typography.fontSize.sm,
                    color: theme.textSecondary,
                }}>
                    {unreadCount > 0 ? `${unreadCount} unread • ` : ''}{filteredNotifications.length} notification{filteredNotifications.length !== 1 ? 's' : ''}
                </Text>
            </View>

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xl }}
            >
                {loading ? (
                    <View style={{ alignItems: 'center', paddingVertical: spacing['4xl'] }}>
                        <Text style={{ fontSize: typography.fontSize.base, color: theme.textSecondary }}>
                            Loading notifications...
                        </Text>
                    </View>
                ) : filteredNotifications.length === 0 ? (
                    <View style={{ alignItems: 'center', paddingVertical: spacing['4xl'] }}>
                        <Ionicons name="notifications-outline" size={64} color={theme.textLight} />
                        <Text style={{
                            fontSize: typography.fontSize.lg,
                            fontWeight: typography.fontWeight.semibold,
                            color: theme.textSecondary,
                            marginTop: spacing.md,
                        }}>
                            No Notifications
                        </Text>
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            color: theme.textLight,
                            marginTop: spacing.xs,
                            textAlign: 'center',
                        }}>
                            You're all caught up!
                        </Text>
                    </View>
                ) : (
                    filteredNotifications.map((notification) => (
                        <TouchableOpacity
                            key={notification.id}
                            onPress={() => !notification.read && handleMarkAsRead(notification.id)}
                            onLongPress={() => {
                                Alert.alert(
                                    'Delete Notification',
                                    'Are you sure you want to delete this notification?',
                                    [
                                        { text: 'Cancel', style: 'cancel' },
                                        { text: 'Delete', style: 'destructive', onPress: () => handleDelete(notification.id) },
                                    ]
                                );
                            }}
                            style={{
                                backgroundColor: notification.read ? theme.card : theme.primaryFaded,
                                borderRadius: borderRadius.lg,
                                padding: spacing.base,
                                marginBottom: spacing.sm,
                                shadowColor: theme.shadow,
                                shadowOffset: { width: 0, height: 1 },
                                shadowOpacity: 0.1,
                                shadowRadius: 4,
                                elevation: 2,
                                borderLeftWidth: 4,
                                borderLeftColor: getNotificationColor(notification.type),
                            }}
                        >
                            <View style={{ flexDirection: 'row', gap: spacing.md }}>
                                {/* Icon */}
                                <View style={{
                                    width: 44,
                                    height: 44,
                                    borderRadius: borderRadius.md,
                                    backgroundColor: notification.read ? theme.cardAlt : 'rgba(45, 111, 84, 0.1)',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}>
                                    <Ionicons
                                        name={getNotificationIcon(notification.type, notification.icon) as any}
                                        size={24}
                                        color={getNotificationColor(notification.type)}
                                    />
                                </View>

                                {/* Content */}
                                <View style={{ flex: 1 }}>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                                        <Text style={{
                                            flex: 1,
                                            fontSize: typography.fontSize.base,
                                            fontWeight: typography.fontWeight.bold,
                                            color: theme.text,
                                        }}>
                                            {notification.title}
                                        </Text>
                                        {!notification.read && (
                                            <View style={{
                                                width: 8,
                                                height: 8,
                                                borderRadius: 4,
                                                backgroundColor: theme.primary,
                                                marginLeft: spacing.xs,
                                                marginTop: 4,
                                            }} />
                                        )}
                                    </View>
                                    <Text style={{
                                        fontSize: typography.fontSize.sm,
                                        color: theme.textSecondary,
                                        marginBottom: spacing.xs,
                                        lineHeight: 20,
                                    }}>
                                        {notification.message}
                                    </Text>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                                        <Text style={{
                                            fontSize: typography.fontSize.xs,
                                            color: theme.textLight,
                                        }}>
                                            {formatTimestamp(notification.timestamp)}
                                        </Text>
                                        {notification.amount !== undefined && (
                                            <View style={{
                                                backgroundColor: theme.tagBg,
                                                paddingHorizontal: spacing.sm,
                                                paddingVertical: 2,
                                                borderRadius: borderRadius.sm,
                                            }}>
                                                <Text style={{
                                                    fontSize: typography.fontSize.xs,
                                                    fontWeight: typography.fontWeight.semibold,
                                                    color: notification.amount > 0 ? theme.success : theme.text,
                                                }}>
                                                    {notification.amount > 0 ? '+' : ''}${Math.abs(notification.amount).toFixed(2)}
                                                </Text>
                                            </View>
                                        )}
                                    </View>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))
                )}
            </ScrollView>
        </View>
    );
};
