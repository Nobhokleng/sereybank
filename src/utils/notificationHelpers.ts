import { Notification } from './notificationStorage';

export type NotificationTrigger = Omit<Notification, 'id' | 'timestamp' | 'read'>;

/**
 * Notification helper functions to trigger notifications for various banking events
 */

export const NotificationHelpers = {
    /**
     * Create a notification for a successful transfer
     */
    transferSuccess: (amount: number, recipient: string, transactionId: string): NotificationTrigger => ({
        type: 'transaction',
        title: 'Transfer Successful',
        message: `You sent $${amount.toFixed(2)} to ${recipient}`,
        icon: 'arrow-up-circle',
        amount: -amount,
        transactionId,
    }),

    /**
     * Create a notification for a failed transfer
     */
    transferFailed: (amount: number, recipient: string, reason?: string): NotificationTrigger => ({
        type: 'security',
        title: 'Transfer Failed',
        message: reason || `Failed to send $${amount.toFixed(2)} to ${recipient}`,
        icon: 'close-circle',
    }),

    /**
     * Create a notification for money received
     */
    moneyReceived: (amount: number, sender: string, transactionId: string): NotificationTrigger => ({
        type: 'transaction',
        title: 'Money Received',
        message: `You received $${amount.toFixed(2)} from ${sender}`,
        icon: 'arrow-down-circle',
        amount: amount,
        transactionId,
    }),

    /**
     * Create a notification for a successful QR payment
     */
    qrPaymentSuccess: (amount: number, merchant: string, transactionId: string): NotificationTrigger => ({
        type: 'transaction',
        title: 'QR Payment Successful',
        message: `You paid $${amount.toFixed(2)} to ${merchant}`,
        icon: 'qr-code',
        amount: -amount,
        transactionId,
    }),

    /**
     * Create a notification for a successful bill payment
     */
    billPaymentSuccess: (amount: number, biller: string, transactionId: string): NotificationTrigger => ({
        type: 'transaction',
        title: 'Bill Payment Successful',
        message: `${biller} bill of $${amount.toFixed(2)} paid successfully`,
        icon: 'receipt',
        amount: -amount,
        transactionId,
    }),

    /**
     * Create a notification for a successful top-up
     */
    topUpSuccess: (amount: number, provider: string, transactionId: string): NotificationTrigger => ({
        type: 'transaction',
        title: 'Top-Up Successful',
        message: `${provider} top-up of $${amount.toFixed(2)} completed`,
        icon: 'phone-portrait',
        amount: -amount,
        transactionId,
    }),

    /**
     * Create a notification for a new device login
     */
    newDeviceLogin: (deviceName: string, location?: string): NotificationTrigger => ({
        type: 'security',
        title: 'New Device Login',
        message: `Your account was accessed from ${deviceName}${location ? ` in ${location}` : ''}. If this wasn't you, please contact support.`,
        icon: 'phone-portrait',
    }),

    /**
     * Create a notification for a PIN change
     */
    pinChanged: (): NotificationTrigger => ({
        type: 'security',
        title: 'PIN Changed Successfully',
        message: `Your mobile PIN was changed on ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at ${new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`,
        icon: 'shield-checkmark',
    }),

    /**
     * Create a notification for a password change
     */
    passwordChanged: (): NotificationTrigger => ({
        type: 'security',
        title: 'Password Changed Successfully',
        message: `Your password was changed on ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}. If you didn't make this change, please contact support immediately.`,
        icon: 'key',
    }),

    /**
     * Create a notification for a failed login attempt
     */
    failedLoginAttempt: (attempts: number): NotificationTrigger => ({
        type: 'security',
        title: 'Failed Login Attempt',
        message: `${attempts} failed login attempt${attempts > 1 ? 's' : ''} detected on your account. If this wasn't you, please secure your account.`,
        icon: 'warning',
    }),

    /**
     * Create a notification for low balance alert
     */
    lowBalance: (balance: number, threshold: number): NotificationTrigger => ({
        type: 'system',
        title: 'Low Balance Alert',
        message: `Your account balance ($${balance.toFixed(2)}) is below $${threshold.toFixed(2)}. Consider topping up.`,
        icon: 'alert-circle',
    }),

    /**
     * Create a notification for a scheduled transfer reminder
     */
    scheduledTransferReminder: (amount: number, recipient: string, date: string): NotificationTrigger => ({
        type: 'system',
        title: 'Scheduled Transfer Reminder',
        message: `Your scheduled transfer of $${amount.toFixed(2)} to ${recipient} will be processed on ${date}`,
        icon: 'time',
    }),

    /**
     * Create a notification for app update
     */
    appUpdate: (version: string): NotificationTrigger => ({
        type: 'system',
        title: 'App Update Available',
        message: `Version ${version} is now available with bug fixes and improvements`,
        icon: 'cloud-download',
    }),

    /**
     * Create a notification for promotional offers
     */
    promotional: (title: string, message: string): NotificationTrigger => ({
        type: 'promotional',
        title,
        message,
        icon: 'pricetag',
    }),

    /**
     * Create a notification for card transaction
     */
    cardTransaction: (amount: number, merchant: string, transactionId: string): NotificationTrigger => ({
        type: 'transaction',
        title: 'Card Transaction',
        message: `Card payment of $${amount.toFixed(2)} at ${merchant}`,
        icon: 'card',
        amount: -amount,
        transactionId,
    }),

    /**
     * Create a notification for biometric setup
     */
    biometricEnabled: (): NotificationTrigger => ({
        type: 'security',
        title: 'Biometric Login Enabled',
        message: 'You can now use fingerprint/face recognition to log in to your account',
        icon: 'finger-print',
    }),

    /**
     * Create a notification for account verification
     */
    accountVerified: (): NotificationTrigger => ({
        type: 'system',
        title: 'Account Verified',
        message: 'Your account has been successfully verified. You can now access all features.',
        icon: 'checkmark-circle',
    }),
};
