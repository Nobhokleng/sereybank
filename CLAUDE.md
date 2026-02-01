# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Run Commands

```bash
bun install          # Install dependencies (or npm install)
npm start            # Start Expo dev server
npm run android      # Run on Android emulator/device
npm run ios          # Run on iOS simulator/device
npm run web          # Run in web browser
```

No testing or linting is currently configured.

## Architecture Overview

This is a React Native/Expo mobile banking MVP for the Cambodian market using TypeScript.

### Project Structure
- `src/screens/` - Feature-first screen organization (auth/, transfer/, payments/, qr/, home/, settings/)
- `src/components/` - Shared UI components (Button, Input, Header, PINPad, OTPInput, QRCode, Success)
- `src/theme/` - Design system (colors, spacing, typography) with ThemeProvider
- `App.tsx` - Root navigation setup with all navigator definitions

### Navigation Hierarchy
```
App.tsx (Root)
├── AuthStack
│   ├── Welcome, Login
│   └── ActivationStack (7-step onboarding flow)
└── MainApp (Bottom Tabs)
    ├── Home (Dashboard)
    ├── Transfer (TransferStack: Type → Form → Confirm → Success)
    ├── QR Pay (MyQRScreen)
    ├── Payments (PaymentStack: Home → TopUp/BillPayment)
    └── More (Settings)
```

## Theme System

The app supports 3 themes: light, dark, and midnight. Always use theme values instead of hardcoded colors.

```tsx
import { useTheme } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

const { colors } = useTheme();

// Use theme colors
backgroundColor: colors.background
color: colors.textPrimary
borderColor: colors.border

// Use spacing tokens
padding: spacing.md  // 16px
gap: spacing.sm      // 8px
borderRadius: borderRadius.lg  // 12px
```

Primary brand color is `#2D6F54` (teal green). Theme colors include semantic values (success, error, warning) and component-specific values (headerGradientStart, pinDotActive, etc.).

## Key Patterns

**State Management**: Local `useState` for forms and UI state. ThemeContext for global theme. Zustand is available but unused.

**Navigation Callbacks**: Screens receive `onBack`, `onContinue`, and similar props for navigation flow control.

**Screen Structure**: Screens compose shared components and handle their own local state. No centralized state store.

**Form Handling**: Use the Input component with label, type, and optional icons. PIN entry uses the PINPad component.

## Reference Documentation

- `/docs/Mobile_Banking_PRD_v1.0.md` - Full product requirements
- `/docs/MVP_AI_Development_Prompt.md` - MVP scope and specifications
