# Notification System Documentation

## Overview

The Serey Bank app now has a comprehensive notification system that includes:

- **In-app notifications** with a dedicated notification center
- **Push notifications** using Expo Notifications
- **Notification preferences** with granular control
- **Real-time unread badge** on the dashboard
- **Automatic notification triggers** for banking events
- **Multiple notification types** (transaction, security, promotional, system)

## Features

### 1. Notification Center

**Location**: Dashboard → Notification Bell Icon or Settings → Notifications

**Features**:
- View all notifications with filtering by type
- Mark individual notifications as read
- Mark all notifications as read
- Delete notifications (long press)
- Visual indicators for unread notifications
- Time-based sorting (newest first)
- Rich notification cards with icons, amounts, and metadata

**File**: [NotificationCenterScreen.tsx](src/screens/notifications/NotificationCenterScreen.tsx)

### 2. Push Notifications

**Capabilities**:
- Local push notifications
- Permission management
- Sound and vibration support
- Custom notification channels (Android)
- Badge counting
- Notification tapping/response handling

**Configuration**: Automatically configured in [NotificationContext.tsx](src/contexts/NotificationContext.tsx)

### 3. Notification Preferences

**Location**: Settings → Notifications

**Controls**:
- **Master toggle**: Enable/disable all push notifications
- **Type filters**:
  - Transaction notifications
  - Security alerts
  - Promotional offers
  - System updates
- **Behavior settings**:
  - Sound
  - Vibration

**File**: [NotificationPreferencesScreen.tsx](src/screens/settings/NotificationPreferencesScreen.tsx)

### 4. Dashboard Badge

The notification bell icon on the dashboard displays:
- Unread count badge (up to 9+)
- Real-time updates
- Tappable to open notification center

**Implementation**: [DashboardScreen.tsx](src/screens/home/DashboardScreen.tsx)

## Architecture

### Core Components

#### NotificationContext
**File**: `src/contexts/NotificationContext.tsx`

Global state management for notifications using React Context API.

**Exports**:
- `NotificationProvider` - Wrap your app with this
- `useNotifications()` - Hook to access notification state and methods

**Methods**:
```typescript
interface NotificationContextType {
    notifications: Notification[];
    unreadCount: number;
    loading: boolean;
    addNotification: (notification) => Promise<void>;
    markAsRead: (id: string) => Promise<void>;
    markAllAsRead: () => Promise<void>;
    deleteNotification: (id: string) => Promise<void>;
    refreshNotifications: () => Promise<void>;
    requestPermissions: () => Promise<boolean>;
    schedulePushNotification: (title, body, data?) => Promise<void>;
}
```

#### NotificationStorage
**File**: `src/utils/notificationStorage.ts`

Persistent storage for notifications using AsyncStorage.

**Data Model**:
```typescript
interface Notification {
    id: string;
    type: 'transaction' | 'security' | 'promotional' | 'system';
    title: string;
    message: string;
    timestamp: string;
    read: boolean;
    icon?: string;
    amount?: number;
    transactionId?: string;
}
```

**Methods**:
- `getAll()` - Get all notifications
- `add(notification)` - Add a new notification
- `markAsRead(id)` - Mark notification as read
- `markAllAsRead()` - Mark all as read
- `getUnreadCount()` - Get count of unread notifications
- `delete(id)` - Delete a notification
- `clear()` - Clear all notifications
- `seedMockNotifications()` - Seed demo data

#### NotificationHelpers
**File**: `src/utils/notificationHelpers.ts`

Pre-built notification templates for common banking events.

**Available Helpers**:
```typescript
NotificationHelpers.transferSuccess(amount, recipient, transactionId)
NotificationHelpers.transferFailed(amount, recipient, reason?)
NotificationHelpers.moneyReceived(amount, sender, transactionId)
NotificationHelpers.qrPaymentSuccess(amount, merchant, transactionId)
NotificationHelpers.billPaymentSuccess(amount, biller, transactionId)
NotificationHelpers.topUpSuccess(amount, provider, transactionId)
NotificationHelpers.newDeviceLogin(deviceName, location?)
NotificationHelpers.pinChanged()
NotificationHelpers.passwordChanged()
NotificationHelpers.failedLoginAttempt(attempts)
NotificationHelpers.lowBalance(balance, threshold)
NotificationHelpers.scheduledTransferReminder(amount, recipient, date)
NotificationHelpers.appUpdate(version)
NotificationHelpers.promotional(title, message)
NotificationHelpers.cardTransaction(amount, merchant, transactionId)
NotificationHelpers.biometricEnabled()
NotificationHelpers.accountVerified()
```

## Usage Examples

### Triggering a Notification

```typescript
import { useNotifications } from '../contexts/NotificationContext';
import { NotificationHelpers } from '../utils/notificationHelpers';

function MyComponent() {
    const { addNotification } = useNotifications();

    const handleTransfer = async () => {
        // ... perform transfer ...

        // Trigger notification
        await addNotification(
            NotificationHelpers.transferSuccess(
                250.00,
                'John Doe',
                'TXN123456'
            )
        );
    };

    return (
        // ...
    );
}
```

### Custom Notification

```typescript
await addNotification({
    type: 'system',
    title: 'Custom Notification',
    message: 'This is a custom notification message',
    icon: 'star',
    // Optional fields:
    amount: 100.00,
    transactionId: 'TXN789',
});
```

### Checking Unread Count

```typescript
const { unreadCount } = useNotifications();

return (
    <View>
        {unreadCount > 0 && (
            <Badge count={unreadCount} />
        )}
    </View>
);
```

## Integration Points

### Existing Integration

The notification system is already integrated in:

1. **App.tsx**
   - NotificationProvider wraps the entire app
   - Navigation routes for NotificationCenter and NotificationPreferences

2. **DashboardScreen**
   - Notification bell with unread badge
   - Taps navigate to NotificationCenter

3. **SettingsScreen**
   - "Notifications" menu item navigates to preferences

4. **TransferSuccessScreen**
   - Automatically triggers transfer success notification

5. **QR Payment Success**
   - Automatically triggers QR payment notification

### Adding to Other Screens

To add notification triggers to other screens:

```typescript
import { useNotifications } from '../../contexts/NotificationContext';
import { NotificationHelpers } from '../../utils/notificationHelpers';

export const YourScreen = () => {
    const { addNotification } = useNotifications();

    useEffect(() => {
        // Trigger on mount or after action
        addNotification(NotificationHelpers.yourEvent(...));
    }, []);

    return (
        // ...
    );
};
```

## Testing

### Test the Notification System

1. **View Notifications**:
   - Tap the bell icon on Dashboard
   - Check Settings → Notifications

2. **Create Notifications**:
   - Complete a transfer
   - Complete a QR payment
   - Mock data is auto-seeded on first load

3. **Mark as Read**:
   - Tap an unread notification
   - Use "Mark all read" button

4. **Delete**:
   - Long-press a notification
   - Confirm deletion

5. **Filter**:
   - Use filter chips to show specific types

6. **Preferences**:
   - Toggle notification types
   - Adjust sound/vibration settings

## Mobile Configuration

### iOS

Add to `app.json`:
```json
{
  "expo": {
    "plugins": [
      [
        "expo-notifications",
        {
          "sounds": ["./assets/notification.wav"]
        }
      ]
    ],
    "ios": {
      "infoPlist": {
        "UIBackgroundModes": ["remote-notification"]
      }
    }
  }
}
```

### Android

Notification channels are automatically configured. Custom sounds can be added via `app.json`.

## Best Practices

1. **Always use NotificationHelpers** for common events to maintain consistency
2. **Check preferences** before sending notifications (handled automatically by context)
3. **Provide transactionId** for transaction-related notifications for tracking
4. **Use appropriate notification types** for proper filtering and categorization
5. **Test on real devices** for push notification behavior
6. **Handle permission denials** gracefully in the UI

## Future Enhancements

Potential improvements:

- [ ] Remote push notifications (requires backend)
- [ ] Notification grouping/threading
- [ ] Rich notifications with images
- [ ] Action buttons on notifications
- [ ] Scheduled notifications
- [ ] Notification analytics
- [ ] Deep linking from notifications
- [ ] Email/SMS notification fallback

## Dependencies

- `expo-notifications` - Push notification functionality
- `@react-native-async-storage/async-storage` - Persistent storage
- `@expo/vector-icons` - Icons

## File Structure

```
src/
├── contexts/
│   └── NotificationContext.tsx          # Global state management
├── screens/
│   ├── notifications/
│   │   ├── NotificationCenterScreen.tsx # Main notification UI
│   │   └── index.ts
│   ├── settings/
│   │   └── NotificationPreferencesScreen.tsx # Preferences UI
│   └── home/
│       └── DashboardScreen.tsx          # Bell icon with badge
└── utils/
    ├── notificationStorage.ts           # Storage layer
    └── notificationHelpers.ts           # Notification templates
```

## Troubleshooting

**Notifications not appearing?**
- Check if permissions are granted
- Verify NotificationProvider is wrapping the app
- Check notification preferences settings

**Badge not updating?**
- Ensure refreshNotifications() is called
- Check if context is properly connected

**Push notifications not working?**
- Test on a physical device (simulators have limitations)
- Verify expo-notifications is installed
- Check permission status

## Support

For issues or questions about the notification system, refer to:
- [Expo Notifications Documentation](https://docs.expo.dev/versions/latest/sdk/notifications/)
- Project CLAUDE.md file
- This documentation
