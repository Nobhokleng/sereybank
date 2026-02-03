import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../../theme';
import { Header } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { NotificationType } from '../../utils/notificationStorage';
import { useNotifications } from '../../contexts/NotificationContext';

interface NotificationCenterScreenProps {
    onBack: () => void;
}

export const NotificationCenterScreen = ({ onBack }: NotificationCenterScreenProps) => {
    const { theme } = useTheme();
    const { notifications, unreadCount, loading, markAllAsRead, refreshNotifications } = useNotifications();
    const [filter, setFilter] = useState<'my-alert' | 'transaction' | 'announcements'>('my-alert');

    useEffect(() => {
        refreshNotifications();
    }, []);

    const handleMarkAllAsRead = async () => {
        try {
            await markAllAsRead();
        } catch (error) {
            Alert.alert('Error', 'Failed to mark all as read');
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

    const getNotificationColor = (_type: NotificationType) => theme.primary;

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

    const formatDateHeader = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const notificationDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const diffInDays = Math.floor((today.getTime() - notificationDate.getTime()) / (1000 * 60 * 60 * 24));

        if (diffInDays === 0) return 'TODAY';
        if (diffInDays === 1) return 'YESTERDAY';
        return date.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase().replace(',', '');
    };

    const formatTimeOnly = (timestamp: string) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    };

    const groupNotificationsByDate = (notifications: Notification[]) => {
        const groups: { [key: string]: Notification[] } = {};

        notifications.forEach(notification => {
            const dateKey = formatDateHeader(notification.timestamp);
            if (!groups[dateKey]) {
                groups[dateKey] = [];
            }
            groups[dateKey].push(notification);
        });

        return groups;
    };

    const filteredNotifications = filter === 'my-alert'
        ? notifications.filter(n => n.type === 'security' || n.type === 'system')
        : filter === 'announcements'
            ? notifications.filter(n => n.type === 'promotional')
            : notifications.filter(n => n.type === 'transaction');

    const FilterButton = ({ label, value }: { label: string; value: 'my-alert' | 'transaction' | 'announcements' }) => (
        <TouchableOpacity
            onPress={() => setFilter(value)}
            style={{
                flex: 1,
                paddingVertical: spacing.sm,
                paddingHorizontal: spacing.xs,
                borderRadius: borderRadius.lg,
                backgroundColor: filter === value ? theme.primaryFaded : theme.dashboardCardAlt,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <Text style={{
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.semibold,
                color: filter === value ? theme.primary : theme.featuredCardSubtitle,
            }}>
                {label}
            </Text>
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
                <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                    <FilterButton
                        label="My Alert"
                        value="my-alert"
                    />
                    <FilterButton
                        label="Transactions"
                        value="transaction"
                    />
                    <FilterButton
                        label="Announcements"
                        value="announcements"
                    />
                </View>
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
                    Object.entries(groupNotificationsByDate(filteredNotifications)).map(([dateHeader, notifications]) => (
                        <View key={dateHeader} style={{ marginBottom: spacing.lg }}>
                            {/* Date Header */}
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                fontWeight: typography.fontWeight.bold,
                                color: theme.textSecondary,
                                marginBottom: spacing.md,
                                letterSpacing: 0.5,
                            }}>
                                {dateHeader}
                            </Text>

                            {/* Notifications for this date */}
                            {notifications.map((notification) => (
                                <View
                                    key={notification.id}
                                    style={{
                                        backgroundColor: theme.featuredCardBg,
                                        borderRadius: borderRadius.xl,
                                        padding: spacing.lg,
                                        marginBottom: spacing.sm,
                                        borderWidth: 1.5,
                                        borderColor: theme.featuredCardBorder,
                                        shadowColor: theme.featuredCardShadow,
                                        shadowOffset: { width: 0, height: 6 },
                                        shadowOpacity: 0.25,
                                        shadowRadius: 12,
                                        elevation: 6,
                                    }}
                                >
                                    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md }}>
                                        {/* Icon */}
                                        <View style={{
                                            width: 44,
                                            height: 44,
                                            borderRadius: 22,
                                            backgroundColor: getNotificationColor(notification.type) + '20',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}>
                                            <Ionicons
                                                name={getNotificationIcon(notification.type, notification.icon) as any}
                                                size={22}
                                                color={getNotificationColor(notification.type)}
                                            />
                                        </View>

                                        {/* Content */}
                                        <View style={{ flex: 1 }}>
                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.xs }}>
                                                <Text style={{
                                                    flex: 1,
                                                    fontSize: typography.fontSize.base,
                                                    fontWeight: typography.fontWeight.bold,
                                                    color: theme.featuredCardTitle,
                                                    marginRight: spacing.sm,
                                                }}>
                                                    {notification.title}
                                                </Text>
                                                <Text style={{
                                                    fontSize: typography.fontSize.xs,
                                                    color: theme.featuredCardSubtitle,
                                                }}>
                                                    {formatTimeOnly(notification.timestamp)}
                                                </Text>
                                            </View>
                                            <Text style={{
                                                fontSize: typography.fontSize.sm,
                                                color: theme.featuredCardSubtitle,
                                                lineHeight: 18,
                                            }}>
                                                {notification.message}
                                            </Text>
                                        </View>

                                        {/* Unread indicator */}
                                        {!notification.read && (
                                            <View style={{
                                                width: 8,
                                                height: 8,
                                                borderRadius: 4,
                                                backgroundColor: theme.primary,
                                                marginTop: 6,
                                            }} />
                                        )}
                                    </View>
                                </View>
                            ))}
                        </View>
                    ))
                )}
            </ScrollView>
        </View>
    );
};

