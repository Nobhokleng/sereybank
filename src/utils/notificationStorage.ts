import AsyncStorage from '@react-native-async-storage/async-storage';

export type NotificationType = 'transaction' | 'security' | 'promotional' | 'system';

export interface Notification {
    id: string;
    type: NotificationType;
    title: string;
    message: string;
    timestamp: string;
    read: boolean;
    icon?: string;
    amount?: number;
    transactionId?: string;
}

const NOTIFICATIONS_KEY = '@notifications';

export const NotificationStorage = {
    async getAll(): Promise<Notification[]> {
        try {
            const data = await AsyncStorage.getItem(NOTIFICATIONS_KEY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error loading notifications:', error);
            return [];
        }
    },

    async add(notification: Omit<Notification, 'id' | 'timestamp' | 'read'>): Promise<Notification> {
        try {
            const notifications = await this.getAll();
            const newNotification: Notification = {
                ...notification,
                id: Date.now().toString(),
                timestamp: new Date().toISOString(),
                read: false,
            };
            notifications.unshift(newNotification); // Add to beginning
            await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
            return newNotification;
        } catch (error) {
            console.error('Error adding notification:', error);
            throw error;
        }
    },

    async markAsRead(id: string): Promise<void> {
        try {
            const notifications = await this.getAll();
            const index = notifications.findIndex(n => n.id === id);
            if (index !== -1) {
                notifications[index].read = true;
                await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
            }
        } catch (error) {
            console.error('Error marking notification as read:', error);
            throw error;
        }
    },

    async markAllAsRead(): Promise<void> {
        try {
            const notifications = await this.getAll();
            const updated = notifications.map(n => ({ ...n, read: true }));
            await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(updated));
        } catch (error) {
            console.error('Error marking all notifications as read:', error);
            throw error;
        }
    },

    async getUnreadCount(): Promise<number> {
        try {
            const notifications = await this.getAll();
            return notifications.filter(n => !n.read).length;
        } catch (error) {
            console.error('Error getting unread count:', error);
            return 0;
        }
    },

    async delete(id: string): Promise<void> {
        try {
            const notifications = await this.getAll();
            const filtered = notifications.filter(n => n.id !== id);
            await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(filtered));
        } catch (error) {
            console.error('Error deleting notification:', error);
            throw error;
        }
    },

    async clear(): Promise<void> {
        try {
            await AsyncStorage.removeItem(NOTIFICATIONS_KEY);
        } catch (error) {
            console.error('Error clearing notifications:', error);
            throw error;
        }
    },

    // Utility to seed mock notifications for demo
    async seedMockNotifications(): Promise<void> {
        const mockNotifications: Omit<Notification, 'id' | 'timestamp' | 'read'>[] = [
            {
                type: 'transaction',
                title: 'Payment Successful',
                message: 'You paid $5.50 to Brown Coffee',
                icon: 'checkmark-circle',
                amount: -5.50,
                transactionId: 'TXN002',
            },
            {
                type: 'transaction',
                title: 'Money Received',
                message: 'You received $250.00 from Dara Chan',
                icon: 'arrow-down-circle',
                amount: 250.00,
                transactionId: 'TXN008',
            },
            {
                type: 'security',
                title: 'PIN Changed Successfully',
                message: 'Your mobile PIN was changed on Feb 1, 2026 at 10:30 AM',
                icon: 'shield-checkmark',
            },
            {
                type: 'transaction',
                title: 'Bill Payment Successful',
                message: 'EDC Electricity bill of $42.30 paid successfully',
                icon: 'flash',
                amount: -42.30,
                transactionId: 'TXN004',
            },
            {
                type: 'security',
                title: 'New Device Login',
                message: 'Your account was accessed from a new device. If this wasn\'t you, please contact support.',
                icon: 'phone-portrait',
            },
            {
                type: 'system',
                title: 'App Update Available',
                message: 'Version 2.1.0 is now available with bug fixes and improvements',
                icon: 'cloud-download',
            },
            {
                type: 'transaction',
                title: 'Transfer Completed',
                message: 'Transfer of $200.00 to Current Account completed',
                icon: 'swap-horizontal',
                amount: -200.00,
                transactionId: 'TXN003',
            },
            {
                type: 'promotional',
                title: 'Special Offer',
                message: 'Get 0% interest on your first loan. Apply now!',
                icon: 'pricetag',
            },
        ];

        // Add mock notifications with delays to create realistic timestamps
        for (let i = 0; i < mockNotifications.length; i++) {
            const notification: Notification = {
                ...mockNotifications[i],
                id: `mock-${Date.now()}-${i}`,
                timestamp: new Date(Date.now() - (i * 60 * 60 * 1000)).toISOString(), // Each hour apart
                read: i > 2, // First 3 unread
            };
            const notifications = await this.getAll();
            notifications.push(notification);
            await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
        }
    },
};
