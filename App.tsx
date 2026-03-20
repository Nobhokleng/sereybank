import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as SecureStore from 'expo-secure-store';
import { useTheme, ThemeProvider } from './src/theme';
import { NotificationProvider } from './src/contexts/NotificationContext';

// Auth Screens
import { SplashScreen } from './src/screens/auth/SplashScreen';
import { WelcomeScreen } from './src/screens/auth/WelcomeScreen';
import { LoginScreen } from './src/screens/auth/LoginScreen';
import { AccountVerificationScreen } from './src/screens/auth/activation/AccountVerificationScreen';
import { OTPVerificationScreen } from './src/screens/auth/activation/OTPVerificationScreen';
import { CreateCredentialsScreen } from './src/screens/auth/activation/CreateCredentialsScreen';
import { CreatePINScreen } from './src/screens/auth/activation/CreatePINScreen';
import { ConfirmPINScreen } from './src/screens/auth/activation/ConfirmPINScreen';
import { BiometricSetupScreen } from './src/screens/auth/activation/BiometricSetupScreen';
import { ActivationSuccessScreen } from './src/screens/auth/activation/ActivationSuccessScreen';

// Main Screens
import { DashboardScreen } from './src/screens/home/DashboardScreen';
import { ScanPayScreen } from './src/screens/qr/ScanPayScreen';
import { MyQRScreen } from './src/screens/qr/MyQRScreen';
import { QRPaymentDetailsScreen } from './src/screens/qr/QRPaymentDetailsScreen';
import { TransferTypeScreen } from './src/screens/transfer/TransferTypeScreen';
import { TransferFormScreen } from './src/screens/transfer/TransferFormScreen';
import { TransferConfirmScreen } from './src/screens/transfer/TransferConfirmScreen';
import { TransferSuccessScreen } from './src/screens/transfer/TransferSuccessScreen';
import { PaymentsHomeScreen } from './src/screens/payments/PaymentsHomeScreen';
import { TopUpScreen } from './src/screens/payments/TopUpScreen';
import { BillPaymentScreen } from './src/screens/payments/BillPaymentScreen';
import { SettingsScreen } from './src/screens/settings/SettingsScreen';
import { CardManagementScreen } from './src/screens/cards';
import { AccountDetailsScreen, TransactionHistoryScreen, ProfileManagementScreen } from './src/screens/account';
import { ThemeSelectionScreen } from './src/screens/settings/ThemeSelectionScreen';
import { NotificationPreferencesScreen } from './src/screens/settings/NotificationPreferencesScreen';
import { NotificationCenterScreen } from './src/screens/notifications';
import { Success } from './src/components';
import { useNotifications } from './src/contexts/NotificationContext';
import { NotificationHelpers } from './src/utils/notificationHelpers';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const AuthStack = createStackNavigator();
const ActivationStack = createStackNavigator();
const TransferStack = createStackNavigator();
const PaymentStack = createStackNavigator();

const AUTH_STORAGE_KEY = 'AUTH_LOGGED_IN';

const PENDING_PIN_KEY = 'PENDING_PIN_SETUP';

// --- Activation Flow ---
const ActivationNavigator = () => {
    const pendingPinRef = React.useRef<string>('');

    return (
        <ActivationStack.Navigator screenOptions={{ headerShown: false, cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS }}>
            <ActivationStack.Screen name="AccountVerification">
                {(props) => <AccountVerificationScreen onBack={() => props.navigation.goBack()} onContinue={() => props.navigation.navigate('OTPVerification')} />}
            </ActivationStack.Screen>
            <ActivationStack.Screen name="OTPVerification">
                {(props) => <OTPVerificationScreen onBack={() => props.navigation.goBack()} onVerify={() => props.navigation.navigate('CreateCredentials')} />}
            </ActivationStack.Screen>
            <ActivationStack.Screen name="CreateCredentials">
                {(props) => <CreateCredentialsScreen onBack={() => props.navigation.goBack()} onContinue={() => props.navigation.navigate('CreatePIN')} />}
            </ActivationStack.Screen>
            <ActivationStack.Screen name="CreatePIN">
                {(props) => <CreatePINScreen onBack={() => props.navigation.goBack()} onContinue={(pin) => {
                    pendingPinRef.current = pin;
                    props.navigation.navigate('ConfirmPIN');
                }} />}
            </ActivationStack.Screen>
            <ActivationStack.Screen name="ConfirmPIN">
                {(props) => <ConfirmPINScreen onBack={() => { pendingPinRef.current = ''; props.navigation.goBack(); }} originalPin={pendingPinRef.current} onConfirm={() => { pendingPinRef.current = ''; props.navigation.navigate('BiometricSetup'); }} />}
            </ActivationStack.Screen>
            <ActivationStack.Screen name="BiometricSetup">
                {(props) => <BiometricSetupScreen onEnable={() => props.navigation.navigate('ActivationSuccess')} onSkip={() => props.navigation.navigate('ActivationSuccess')} />}
            </ActivationStack.Screen>
            <ActivationStack.Screen name="ActivationSuccess">
                {(props) => <ActivationSuccessScreen onDone={() => props.navigation.reset({ index: 0, routes: [{ name: 'Login' }] })} />}
            </ActivationStack.Screen>
        </ActivationStack.Navigator>
    );
};

// --- Transfer Flow ---
const TransferNavigator = () => {
    return (
        <TransferStack.Navigator screenOptions={{ headerShown: false, cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS }}>
            <TransferStack.Screen name="TransferType">
                {(props) => <TransferTypeScreen onSelectType={(type) => props.navigation.navigate('TransferForm', { type })} />}
            </TransferStack.Screen>
            <TransferStack.Screen name="TransferForm">
                {(props) => <TransferFormScreen type={(props.route.params as any)?.type || ''} onBack={() => props.navigation.goBack()} onContinue={(amount, dest) => props.navigation.navigate('TransferConfirm', { amount, destination: dest, type: (props.route.params as any)?.type || '' })} />}
            </TransferStack.Screen>
            <TransferStack.Screen name="TransferConfirm">
                {(props) => <TransferConfirmScreen amount={(props.route.params as any)?.amount || '0'} destination={(props.route.params as any)?.destination || ''} type={(props.route.params as any)?.type || ''} onBack={() => props.navigation.goBack()} onConfirm={() => props.navigation.reset({ index: 0, routes: [{ name: 'TransferSuccess', params: props.route.params }] })} />}
            </TransferStack.Screen>
            <TransferStack.Screen name="TransferSuccess">
                {(props) => <TransferSuccessScreen amount={(props.route.params as any)?.amount || '0'} onDone={() => props.navigation.navigate('TransferType')} />}
            </TransferStack.Screen>
        </TransferStack.Navigator>
    );
};

// --- Payments Flow ---
const PaymentNavigator = () => {
    return (
        <PaymentStack.Navigator screenOptions={{ headerShown: false }}>
            <PaymentStack.Screen name="PaymentsHome">
                {(props) => <PaymentsHomeScreen onSelectCategory={(cat) => cat === 'topup' ? props.navigation.navigate('TopUp') : props.navigation.navigate('BillPayment')} />}
            </PaymentStack.Screen>
            <PaymentStack.Screen name="TopUp">
                {(props) => <TopUpScreen onBack={() => props.navigation.goBack()} onContinue={() => props.navigation.goBack()} />}
            </PaymentStack.Screen>
            <PaymentStack.Screen name="BillPayment">
                {() => <BillPaymentScreen />}
            </PaymentStack.Screen>
        </PaymentStack.Navigator>
    );
};

// --- Auth Flow ---
interface AuthNavigatorProps {
    onLoginSuccess: () => Promise<void>;
}

const AuthNavigator = ({ onLoginSuccess }: AuthNavigatorProps) => {
    return (
        <AuthStack.Navigator screenOptions={{ headerShown: false, cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS }}>
            <AuthStack.Screen name="Welcome">
                {(props) => <WelcomeScreen onActivate={() => props.navigation.navigate('Activation')} onOpenAccount={() => { }} onSignIn={() => props.navigation.navigate('Login')} />}
            </AuthStack.Screen>
            <AuthStack.Screen name="Activation" component={ActivationNavigator} />
            <AuthStack.Screen name="Login">
                {(props) => <LoginScreen onLogin={async () => {
                    await onLoginSuccess();
                    props.navigation.replace('MainApp');
                }} onForgotPIN={() => { }} />}
            </AuthStack.Screen>
        </AuthStack.Navigator>
    );
};

// Custom Components for Tabs & Logic
const CustomQRButton = ({ onPress, theme }: any) => (
    <TouchableOpacity onPress={onPress} style={{ top: -20, justifyContent: 'center', alignItems: 'center' }}>
        <View style={{
            width: 56, height: 56, borderRadius: 16, backgroundColor: theme.primary,
            justifyContent: 'center', alignItems: 'center',
            shadowColor: theme.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4
        }}>
            <Ionicons name="qr-code" size={24} color="#FFFFFF" />
        </View>
        <Text style={{ fontSize: 10, color: theme.primary, marginTop: 4, fontWeight: '700' }}>QR Pay</Text>
    </TouchableOpacity>
);

const DashboardComponent = ({ navigation }: any) => (
    <DashboardScreen
        onScan={() => navigation.navigate('QRScanPay')}
        onTransfer={() => navigation.navigate('Transfer')}
        onTopUp={() => navigation.navigate('Payments', { screen: 'TopUp' })}
        onPay={() => navigation.navigate('Payments')}
        onViewAccount={() => navigation.navigate('AccountDetails')}
        onViewTransactions={() => navigation.navigate('TransactionHistory')}
        onShowQR={() => navigation.navigate('MyQR')}
        onViewProfile={() => navigation.navigate('ProfileManagement')}
        onManageCard={() => navigation.navigate('CardManagement')}
        onNotifications={() => navigation.navigate('NotificationCenter')}
        onViewThemes={() => navigation.navigate('ThemeSelection')}
    />
);

const QRComponent = ({ navigation }: any) => <MyQRScreen onBack={() => navigation.goBack()} />;

const QRPaymentSuccessComponent = ({ route, navigation }: any) => {
    const { addNotification } = useNotifications();
    const amount = route.params?.amount || '0';

    React.useEffect(() => {
        const triggerNotification = async () => {
            try {
                await addNotification(
                    NotificationHelpers.qrPaymentSuccess(
                        parseFloat(amount),
                        'Brown Coffee',
                        'KHQR20260201094522'
                    )
                );
            } catch (error) {
                console.error('Failed to create notification:', error);
            }
        };
        triggerNotification();
    }, [amount, addNotification]);

    return (
        <Success
            title="Payment Successful!"
            subtitle="KHQR payment processed."
            details={[
                ['Merchant', 'Brown Coffee'],
                ['Amount', `$${parseFloat(amount).toFixed(2)}`],
                ['From', 'Savings •4821'],
                ['Ref', 'KHQR20260201094522'],
                ['Date', '01 Feb 2026']
            ]}
            onDone={() => navigation.reset({ index: 0, routes: [{ name: 'MainApp' }] })}
            buttonText="Back to Home"
        />
    );
};

interface SettingsComponentProps {
    navigation: any;
    onLogout: (navigation: any) => Promise<void>;
}

const SettingsComponent = ({ navigation, onLogout }: SettingsComponentProps) => (
    <SettingsScreen
        onSignOut={() => onLogout(navigation)}
        onViewProfile={() => navigation.navigate('ProfileManagement')}
        onViewAccount={() => navigation.navigate('AccountDetails')}
        onViewTransactions={() => navigation.navigate('TransactionHistory')}
        onViewThemes={() => navigation.navigate('ThemeSelection')}
        onNotifications={() => navigation.navigate('NotificationPreferences')}
    />
);

// --- Main Tabs ---
interface TabNavigatorProps {
    onLogout: (navigation: any) => Promise<void>;
}

const TabNavigator = ({ onLogout }: TabNavigatorProps) => {
    const { theme } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: theme.navBg,
                    borderTopColor: theme.navBorder,
                    height: 80,
                    paddingBottom: 20,
                    paddingTop: 8,
                },
                tabBarActiveTintColor: theme.primary,
                tabBarInactiveTintColor: theme.navInactive,
                tabBarLabelStyle: { fontSize: 10, fontWeight: '500' },
            }}
        >
            <Tab.Screen name="Home" component={DashboardComponent}
                options={{ tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} /> }}
            />
            <Tab.Screen name="Transfer" component={TransferNavigator}
                options={{ tabBarIcon: ({ color }) => <Ionicons name="paper-plane" size={24} color={color} /> }}
            />
            <Tab.Screen name="QR Pay" component={QRComponent}
                listeners={({ navigation }) => ({
                    tabPress: (e) => {
                        e.preventDefault();
                        navigation.navigate('QRScanPay');
                    },
                })}
                options={{
                    tabBarIcon: () => <Ionicons name="qr-code" size={24} color="#FFFFFF" />,
                    tabBarButton: (props) => (
                        <CustomQRButton {...props} theme={theme} />
                    ),
                    tabBarLabel: () => null,
                }}
            />
            <Tab.Screen name="Payments" component={PaymentNavigator}
                options={{ tabBarIcon: ({ color }) => <Ionicons name="receipt" size={24} color={color} /> }}
            />
            <Tab.Screen
                name="More"
                options={{ tabBarIcon: ({ color }) => <Ionicons name="ellipsis-horizontal" size={24} color={color} /> }}
            >
                {(props) => <SettingsComponent {...props} onLogout={onLogout} />}
            </Tab.Screen>
        </Tab.Navigator>
    );
};

// Root Stack
const AppNavigation = () => {
    const [isSplashVisible, setIsSplashVisible] = useState(true);
    const [isAuthReady, setIsAuthReady] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    React.useEffect(() => {
        const loadAuthState = async () => {
            try {
                const stored = await SecureStore.getItemAsync(AUTH_STORAGE_KEY);
                setIsLoggedIn(stored === 'true');
            } catch (error) {
                console.log('Failed to load auth state:', error);
            } finally {
                setIsAuthReady(true);
            }
        };
        loadAuthState();
    }, []);

    const handleLoginSuccess = async () => {
        try {
            await SecureStore.setItemAsync(AUTH_STORAGE_KEY, 'true');
        } catch (error) {
            console.log('Failed to persist auth state:', error);
        } finally {
            setIsLoggedIn(true);
        }
    };

    const handleLogout = async (navigation: any) => {
        try {
            await SecureStore.deleteItemAsync(AUTH_STORAGE_KEY);
        } catch (error) {
            console.log('Failed to clear auth state:', error);
        } finally {
            setIsLoggedIn(false);
            navigation.reset({ index: 0, routes: [{ name: 'Auth' }] });
        }
    };

    if (isSplashVisible || !isAuthReady) return <SplashScreen onComplete={() => setIsSplashVisible(false)} />;

    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName={isLoggedIn ? 'MainApp' : 'Auth'} screenOptions={{ headerShown: false, cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS }}>
                <Stack.Screen name="Auth">
                    {() => <AuthNavigator onLoginSuccess={handleLoginSuccess} />}
                </Stack.Screen>
                <Stack.Screen name="MainApp">
                    {() => <TabNavigator onLogout={handleLogout} />}
                </Stack.Screen>
                <Stack.Screen name="QRScanPay">
                    {(props) => <ScanPayScreen onBack={() => props.navigation.goBack()} onScan={(data) => props.navigation.navigate('QRPaymentDetails', { qrData: data })} />}
                </Stack.Screen>
                <Stack.Screen name="MyQR">
                    {(props) => <MyQRScreen onBack={() => props.navigation.goBack()} />}
                </Stack.Screen>
                <Stack.Screen name="QRPaymentDetails">
                    {(props) => (
                        <QRPaymentDetailsScreen
                            onBack={() => props.navigation.goBack()}
                            onPay={(amount) => props.navigation.navigate('QRPaymentSuccess', { amount })}
                        />
                    )}
                </Stack.Screen>
                <Stack.Screen name="QRPaymentSuccess" component={QRPaymentSuccessComponent} />
                <Stack.Screen name="AccountDetails">
                    {(props) => <AccountDetailsScreen onBack={() => props.navigation.goBack()} />}
                </Stack.Screen>
                <Stack.Screen name="TransactionHistory">
                    {(props) => <TransactionHistoryScreen onBack={() => props.navigation.goBack()} />}
                </Stack.Screen>
                <Stack.Screen name="ProfileManagement">
                    {(props) => <ProfileManagementScreen onBack={() => props.navigation.goBack()} />}
                </Stack.Screen>
                <Stack.Screen name="ThemeSelection">
                    {(props) => <ThemeSelectionScreen onBack={() => props.navigation.goBack()} />}
                </Stack.Screen>
                <Stack.Screen name="CardManagement">
                    {(props) => <CardManagementScreen onBack={() => props.navigation.goBack()} />}
                </Stack.Screen>
                <Stack.Screen name="NotificationPreferences">
                    {(props) => <NotificationPreferencesScreen onBack={() => props.navigation.goBack()} />}
                </Stack.Screen>
                <Stack.Screen name="NotificationCenter">
                    {(props) => <NotificationCenterScreen onBack={() => props.navigation.goBack()} />}
                </Stack.Screen>
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default function App() {
    return (
        <ThemeProvider>
            <NotificationProvider>
                <AppNavigation />
            </NotificationProvider>
        </ThemeProvider>
    );
}
