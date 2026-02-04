# SereyBank

A modern mobile banking application built with React Native and Expo, designed for the Cambodian market. SereyBank provides seamless financial services including transfers, payments, QR code scanning, and Bakong integration.

![SereyBank](https://img.shields.io/badge/React_Native-0.81.5-blue) ![Expo](https://img.shields.io/badge/Expo-54.0.33-000000.svg) ![TypeScript](https://img.shields.io/badge/TypeScript-5.1.3-blue)

## Project Status

**MVP / Prototype Only** - This project is an early-stage proof of concept intended to validate product ideas and user flows. It is not production-ready and may contain incomplete features, placeholder data, or unstable behavior.

## Features

### Core Banking
- **Account Activation** - Complete 7-step onboarding flow with OTP verification, PIN setup, and biometric authentication
- **Secure Login** - PIN-based login with biometric support (Face ID / Fingerprint)
- **Account Dashboard** - Real-time balance overview, transaction history, and quick actions

### Transfer Services
- **Own Account Transfers** - Move funds between your own accounts
- **Same Bank Transfers** - Send money to other SereyBank accounts
- **Bakong Interbank** - Transfer to any Cambodian bank via Bakong network
- **Bakong Wallet** - Send to Bakong wallet users
- **Scheduled Transfers** - Set up recurring transfers

### Payments
- **QR Code Payments** - Scan KHQR codes for instant payments
- **My QR Code** - Generate and share your personal QR code
- **Bill Payments** - Pay utility bills and services
- **Top Up** - Mobile top-up services

### User Experience
- **Multi-Theme Support** - Light, Dark, and Midnight themes
- **Bilingual Ready** - Architecture supports multiple languages
- **Biometric Authentication** - Face ID and fingerprint support
- **Smooth Animations** - iOS-style navigation transitions

## Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React Native 0.81.5, Expo 54 |
| **Language** | TypeScript 5.1.3 |
| **Navigation** | React Navigation 6 (Stack & Bottom Tabs) |
| **State Management** | React Hooks (useState, useEffect), Zustand (available) |
| **Storage** | AsyncStorage, Secure Store |
| **QR Code** | expo-barcode-scanner, react-native-qrcode-svg |
| **Styling** | Custom design system with theme support |
| **Authentication** | expo-local-authentication |
| **Icons** | @expo/vector-icons (Ionicons) |

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or bun package manager
- Expo Go app on your device (or Android/iOS simulator)
- Expo CLI: `npm install -g expo-cli` or `bun install -g expo-cli`

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd sereybank

# Install dependencies
npm install or bun install
```

### Running the App

#### Option 1: Using Expo Go (Recommended - Easiest)

1. Install the **Expo Go** app on your mobile device:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Start the development server:
   ```bash
   npm start or bun start
   ```

3. On your device, open Expo Go and scan the QR code displayed in the terminal

4. The app will reload automatically when you save code changes

#### Option 2: Web Browser

First, install required web dependencies:

```bash
npx expo install react-dom react-native-web
```

Then run the app:

```bash
npm run web
```

The app will open in your default web browser. Note that some features (camera, biometrics) won't work in web mode.

#### Option 3: Android Emulator (Advanced)

Requires Android Studio and Android SDK setup:

```bash
# Set Android SDK location (adjust path as needed)
# Windows: Set environment variable ANDROID_HOME
# Or run:
set ANDROID_HOME=C:\Path\To\Your\Android\Sdk

# Then run
npm run android
```

**Prerequisites for Android:**
- Install [Android Studio](https://developer.android.com/studio)
- Install Android SDK (API level 34+)
- Create an Android Virtual Device (AVD) in Android Studio
- Ensure ADB is in your PATH: `%ANDROID_HOME%\platform-tools`

#### Option 4: iOS Simulator (Advanced)

Requires macOS and Xcode:

```bash
npm run ios
```

**Prerequisites for iOS:**
- macOS with Xcode Command Line Tools installed
- CocoaPods installed: `sudo gem install cocoapods`

## Project Structure

```
sereybank/
├── src/
│   ├── screens/           # Feature-first screen organization
│   │   ├── auth/         # Authentication screens (Splash, Welcome, Login)
│   │   │   └── activation/ # 7-step onboarding flow
│   │   ├── home/         # Dashboard screen
│   │   ├── transfer/     # Transfer flow (Type → Form → Confirm → Success)
│   │   ├── payments/     # Payments flow (Top Up, Bill Payment)
│   │   ├── qr/           # QR code screens (Scan, My QR, Payment Details)
│   │   └── settings/     # Settings screen
│   ├── components/       # Shared UI components
│   │   ├── Button.tsx
│   │   ├── Header.tsx
│   │   ├── Input.tsx
│   │   ├── PINPad.tsx
│   │   ├── OTPInput.tsx
│   │   ├── QRCode.tsx
│   │   ├── Success.tsx
│   │   └── ThemeSwitch.tsx
│   └── theme/           # Design system
│       ├── colors.ts     # Theme definitions (light, dark, midnight)
│       ├── spacing.ts    # Spacing & border radius tokens
│       ├── typography.ts # Font sizes, weights, line heights
│       └── index.tsx     # ThemeProvider & useTheme hook
├── App.tsx              # Root navigation & navigator definitions
├── app.json             # Expo configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies and scripts
```

## Navigation Structure

```
App
├── AuthStack
│   ├── Welcome
│   ├── Login
│   └── ActivationStack
│       ├── AccountVerification
│       ├── OTPVerification
│       ├── CreateCredentials
│       ├── CreatePIN
│       ├── ConfirmPIN
│       ├── BiometricSetup
│       └── ActivationSuccess
└── MainApp (Bottom Tabs)
    ├── Home (Dashboard)
    │   └── QRScanPay (Modal)
    ├── Transfer (TransferStack)
    ├── QR Pay (MyQRScreen)
    ├── Payments (PaymentStack)
    └── More (Settings)
```

## Theme System

SereyBank supports 3 themes that can be switched from the settings screen:

- **Light** - Clean, bright interface (#2D6F54 primary color)
- **Dark** - Dark mode with reduced eye strain
- **Midnight** - Ultra-dark OLED-friendly theme

All colors are defined in `src/theme/colors.ts` and accessed via the `useTheme()` hook:

```tsx
import { useTheme } from '../theme';

const { theme } = useTheme();
<View style={{ backgroundColor: theme.bg }}>
  <Text style={{ color: theme.text }}>Hello SereyBank</Text>
</View>
```

### Design Tokens

```tsx
import { spacing, borderRadius, typography } from '../theme/spacing';

// Spacing: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64
spacing.md        // 12px
spacing.base      // 16px

// Border Radius: 8, 12, 14, 16, 20, 24, 9999
borderRadius.lg   // 14px

// Typography
typography.fontSize.md  // 15px
typography.fontWeight.semibold  // 600
```

## Key Architecture Principles

1. **Component Composition** - Screens compose shared components and handle their own local state
2. **Theme-First Design** - All UI elements use theme tokens, never hardcoded colors
3. **Navigation Callbacks** - Screens receive `onBack`, `onContinue`, `onSelect` props for flow control
4. **Type Safety** - All components use TypeScript interfaces for props
5. **Minimal Dependencies** - Uses React Native libraries with Expo compatibility

## Development

### Code Style

See [AGENTS.md](./AGENTS.md) for comprehensive code style guidelines including:
- Import organization
- Naming conventions
- Component structure
- Error handling patterns
- TypeScript best practices

### Adding New Features

1. Create screen in appropriate feature folder (e.g., `src/screens/transfer/`)
2. Define props interface
3. Use `useTheme()` hook for styling
4. Compose existing components (Button, Input, Header, etc.)
5. Add to appropriate navigator in `App.tsx`

### Building for Production

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

Note: Configure `eas.json` and app signing certificates before building.

### Mobile Deployment (Team Testing)

To generate an installable APK for Android (no laptop required for testing):

```bash
# Build Android APK (Preview Profile)
npx eas-cli build --profile preview --platform android
```

1. Run the command above
2. Log in to your Expo account if prompted
3. Wait for the cloud build to finish (~10-15 mins)
4. Use the provided link to download the `.apk` file
5. Share the file with your team to install on their devices


## Bakong Integration

SereyBank integrates with Cambodia's Bakong payment system, enabling:
- Instant interbank transfers
- KHQR code scanning and generation
- Wallet-to-wallet transfers

The app displays Bakong branding where applicable and uses Cambodia's currency (KHR) alongside USD.

## License

This project is proprietary software. All rights reserved.

## Support

For technical support or questions, please contact the development team.

---

**SereyBank** - Your money, your way. លុយរបស់អ្នក តាមរបៀបរបស់អ្នក

---

## Troubleshooting

### Common Issues

#### Expo Go can't connect to development server

- Make sure your phone and computer are on the same WiFi network
- Try using **LAN** mode instead of **Tunnel** mode (press 'w' in the Expo terminal)
- Check your firewall settings

#### Metro bundler errors

```bash
# Clear cache and restart
npm start -- --clear
```

#### TypeScript errors

```bash
# Check TypeScript configuration
npx tsc --noEmit
```

#### Dependencies issues

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

#### Android: "Failed to resolve Android SDK path"

Install Android Studio, then:
1. Open Android Studio → Settings → Appearance & Behavior → System Settings → Android SDK
2. Note the SDK Location path
3. Set environment variable `ANDROID_HOME` to that path
4. Add `%ANDROID_HOME%\platform-tools` to your PATH

#### iOS: Command failed: xcodebuild

- Install Xcode from the App Store
- Open Xcode and agree to the license terms
- Install command line tools: `xcode-select --install`
- Install CocoaPods: `sudo gem install cocoapods`
- Navigate to `ios` folder and run: `pod install`
