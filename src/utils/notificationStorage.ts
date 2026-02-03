import AsyncStorage from '@react-native-async-storage/async-storage';
import { ACCOUNT_INFO } from './accountConfig';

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
        const now = Date.now();
        const mockNotifications: Notification[] = [
            // Today's notifications
            {
                id: 'notif-4',
                type: 'transaction',
                title: 'SOK CHANNIN',
                message: `4,000.00 USD is transferred from account ${ACCOUNT_INFO.number}`,
                icon: 'card-outline',
                amount: -4000,
                timestamp: new Date(now - 10 * 60 * 60 * 1000).toISOString(), // 10 hours ago
                read: true,
            },
            // Feb 2 notifications
            {
                id: 'notif-5',
                type: 'transaction',
                title: 'SOEM SAOPHORN',
                message: `10,000.00 USD is transferred from account ${ACCOUNT_INFO.number}`,
                icon: 'card-outline',
                amount: -10000,
                timestamp: new Date(now - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
                read: true,
            },
            {
                id: 'notif-6',
                type: 'transaction',
                title: 'Smart Axiata Co Ltd',
                message: `1.50 USD is paid from account ${ACCOUNT_INFO.number}`,
                icon: 'phone-portrait',
                amount: -1.50,
                timestamp: new Date(now - 26 * 60 * 60 * 1000).toISOString(),
                read: true,
            },
            {
                id: 'notif-7',
                type: 'transaction',
                title: 'Smart Axiata Co Ltd',
                message: `6.00 USD is paid from account ${ACCOUNT_INFO.number}`,
                icon: 'phone-portrait',
                amount: -6.00,
                timestamp: new Date(now - 26.5 * 60 * 60 * 1000).toISOString(),
                read: true,
            },
            {
                id: 'notif-8',
                type: 'transaction',
                title: 'SOK CHANNIN',
                message: `4,000.00 USD is transferred from account ${ACCOUNT_INFO.number}`,
                icon: 'card-outline',
                amount: -4000,
                timestamp: new Date(now - 28 * 60 * 60 * 1000).toISOString(),
                read: true,
            },
            // Jan 13 notifications (Payment Declined - My Alerts)
            {
                id: 'notif-9',
                type: 'security',
                title: 'Payment Declined',
                message: 'VISA *0573 has insufficient funds for payment of 9.00 USD at NETLIFY. Please check and try again.',
                icon: 'card-outline',
                timestamp: new Date('2026-01-13T08:27:00').toISOString(),
                read: false,
            },
            // Jan 7 notifications
            {
                id: 'notif-10',
                type: 'security',
                title: 'Verify payment on Alipay',
                message: 'You\'re paying 16.80 CNY to Alipay with Visa Card **** 0573. Tap Approve to confirm you are making this payment.',
                icon: 'shield-checkmark',
                timestamp: new Date('2026-01-07T16:47:00').toISOString(),
                read: true,
            },
            {
                id: 'notif-11',
                type: 'security',
                title: 'Payment Declined',
                message: 'VISA *0573 has insufficient funds for payment of 5.99 USD at Dramawave. Please check and try again.',
                icon: 'card-outline',
                timestamp: new Date('2026-01-07T11:02:00').toISOString(),
                read: true,
            },
            {
                id: 'notif-12',
                type: 'security',
                title: 'Payment Declined',
                message: 'VISA *0573 has insufficient funds for payment of 5.99 USD at Dramawave. Please check and try again.',
                icon: 'card-outline',
                timestamp: new Date('2026-01-07T11:02:00').toISOString(),
                read: true,
            },
            // Jan 6 notifications
            {
                id: 'notif-13',
                type: 'security',
                title: 'Payment Declined',
                message: 'VISA *0573 has insufficient funds for payment of 5.99 USD at Dramawave. Please check and try again.',
                icon: 'card-outline',
                timestamp: new Date('2026-01-06T11:42:00').toISOString(),
                read: true,
            },
            {
                id: 'notif-14',
                type: 'security',
                title: 'Payment Declined',
                message: 'VISA *0573 has insufficient funds for payment of 5.99 USD at Dramawave. Please check and try again.',
                icon: 'card-outline',
                timestamp: new Date('2026-01-06T11:42:00').toISOString(),
                read: true,
            },
            // Promotional/Announcements (from April 2025)
            {
                id: 'notif-15',
                type: 'promotional',
                title: 'Sending you our best wishes',
                message: 'Happy Khmer New Year from all of us at ABA Bank! We wish you health, happiness, and prosperity.',
                icon: 'gift-outline',
                timestamp: new Date('2025-04-12T10:00:00').toISOString(),
                read: true,
            },
            {
                id: 'notif-16',
                type: 'promotional',
                title: 'Banking with ABA KHQR at Sihanoukville',
                message: 'Celebrating this Khmer New Year in Siem Reap? Win a 40,000 KHR prize when you pay with ABA KHQR at Real province with ABA Mobile!',
                icon: 'trophy-outline',
                timestamp: new Date('2025-04-10T09:00:00').toISOString(),
                read: true,
            },
            {
                id: 'notif-17',
                type: 'promotional',
                title: 'Celebrate joy & prosperity with ABA',
                message: 'Get ready for a joyful Khmer New Year with our latest travel insurance packages!',
                icon: 'calendar-outline',
                timestamp: new Date('2025-04-03T08:00:00').toISOString(),
                read: true,
            },
            // System notifications
            {
                id: 'notif-18',
                type: 'system',
                title: 'Low Balance Alert',
                message: 'Your account balance is below $50. Please top up to avoid service interruption.',
                icon: 'warning-outline',
                timestamp: new Date(now - 48 * 60 * 60 * 1000).toISOString(),
                read: true,
            },
        ];

        await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(mockNotifications));
    },
};

