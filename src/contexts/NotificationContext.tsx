import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import Constants from 'expo-constants';
import { NotificationStorage, Notification, NotificationType } from '../utils/notificationStorage';

// Check if running in Expo Go
const isExpoGo = Constants.appOwnership === 'expo';

// Configure notification handler (only if not in Expo Go)
if (!isExpoGo) {
    try {
        Notifications.setNotificationHandler({
            handleNotification: async () => ({
                shouldShowAlert: true,
                shouldPlaySound: true,
                shouldSetBadge: true,
            }),
        });
    } catch (error) {
        // Silently handle notification setup errors in Expo Go
        console.log('Push notifications not available in current environment');
    }
}

interface NotificationContextType {
    notifications: Notification[];
    unreadCount: number;
    loading: boolean;
    addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => Promise<void>;
    markAsRead: (id: string) => Promise<void>;
    markAllAsRead: () => Promise<void>;
    deleteNotification: (id: string) => Promise<void>;
    refreshNotifications: () => Promise<void>;
    requestPermissions: () => Promise<boolean>;
    schedulePushNotification: (title: string, body: string, data?: any) => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotifications must be used within NotificationProvider');
    }
    return context;
};

interface NotificationProviderProps {
    children: ReactNode;
}

export const NotificationProvider = ({ children }: NotificationProviderProps) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [permissionGranted, setPermissionGranted] = useState(false);

    const refreshNotifications = useCallback(async () => {
        try {
            setLoading(true);

            // TEMPORARY: Force reseed with new notification data
            await NotificationStorage.clear();
            await NotificationStorage.seedMockNotifications();
            const seededData = await NotificationStorage.getAll();
            setNotifications(seededData);
            setUnreadCount(seededData.filter(n => !n.read).length);
        } catch (error) {
            console.error('Error refreshing notifications:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    const addNotification = useCallback(async (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
        try {
            await NotificationStorage.add(notification);
            await refreshNotifications();

            // Send push notification if permissions granted
            if (permissionGranted) {
                await schedulePushNotification(notification.title, notification.message, { type: notification.type });
            }
        } catch (error) {
            console.error('Error adding notification:', error);
            throw error;
        }
    }, [permissionGranted, refreshNotifications]);

    const markAsRead = useCallback(async (id: string) => {
        try {
            await NotificationStorage.markAsRead(id);
            await refreshNotifications();
        } catch (error) {
            console.error('Error marking notification as read:', error);
            throw error;
        }
    }, [refreshNotifications]);

    const markAllAsRead = useCallback(async () => {
        try {
            await NotificationStorage.markAllAsRead();
            await refreshNotifications();
        } catch (error) {
            console.error('Error marking all as read:', error);
            throw error;
        }
    }, [refreshNotifications]);

    const deleteNotification = useCallback(async (id: string) => {
        try {
            await NotificationStorage.delete(id);
            await refreshNotifications();
        } catch (error) {
            console.error('Error deleting notification:', error);
            throw error;
        }
    }, [refreshNotifications]);

    const requestPermissions = useCallback(async (): Promise<boolean> => {
        // Skip permission request in Expo Go
        if (isExpoGo) {
            setPermissionGranted(false);
            return false;
        }

        try {
            const { status: existingStatus } = await Notifications.getPermissionsAsync();
            let finalStatus = existingStatus;

            if (existingStatus !== 'granted') {
                const { status } = await Notifications.requestPermissionsAsync();
                finalStatus = status;
            }

            const granted = finalStatus === 'granted';
            setPermissionGranted(granted);

            if (granted && Platform.OS === 'android') {
                await Notifications.setNotificationChannelAsync('default', {
                    name: 'Default',
                    importance: Notifications.AndroidImportance.MAX,
                    vibrationPattern: [0, 250, 250, 250],
                    lightColor: '#2D6F54',
                });
            }

            return granted;
        } catch (error) {
            // Silently handle errors in development
            setPermissionGranted(false);
            return false;
        }
    }, []);

    const schedulePushNotification = useCallback(async (title: string, body: string, data?: any) => {
        // Skip push notifications in Expo Go
        if (isExpoGo || !permissionGranted) return;

        try {
            await Notifications.scheduleNotificationAsync({
                content: {
                    title,
                    body,
                    data,
                    sound: true,
                },
                trigger: null, // null means immediate
            });
        } catch (error) {
            // Silently handle notification errors
        }
    }, [permissionGranted]);

    // Initialize notifications on mount
    useEffect(() => {
        refreshNotifications();
        if (!isExpoGo) {
            requestPermissions();
        }
    }, []);

    // Listen for push notification responses (only if not in Expo Go)
    useEffect(() => {
        if (isExpoGo) return;

        try {
            const subscription = Notifications.addNotificationResponseReceivedListener(response => {
                const notificationId = response.notification.request.content.data?.notificationId;
                if (notificationId) {
                    markAsRead(notificationId);
                }
            });

            return () => subscription.remove();
        } catch (error) {
            // Silently handle listener setup errors
        }
    }, [markAsRead]);

    const value: NotificationContextType = {
        notifications,
        unreadCount,
        loading,
        addNotification,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        refreshNotifications,
        requestPermissions,
        schedulePushNotification,
    };

    return (
        <NotificationContext.Provider value={value}>
            {children}
        </NotificationContext.Provider>
    );
};
