# Mobile Banking MVP - AI Development Prompt

## Overview

You are tasked with building a **Mobile Banking MVP Application** for the Cambodian market. This is a **first draft/prototype version** intended for team review before full development. Focus on core functionality, polished UI/UX, and the primary user flows outlined below.

---

## Technical Stack

| Component | Technology |
|-----------|------------|
| **Framework** | React Native (Expo) or Flutter |
| **State Management** | Redux Toolkit / Zustand (React Native) or Riverpod/Bloc (Flutter) |
| **Navigation** | React Navigation v6 / Go Router |
| **UI Components** | Custom components with the design system below |
| **Backend** | Mock API services (JSON Server or in-memory mock) |
| **Authentication** | Mock authentication with biometric simulation |
| **QR Scanning** | `react-native-camera` / `mobile_scanner` (Flutter) |
| **QR Generation** | `react-native-qrcode-svg` / `qr_flutter` |

---

## Design System

### Primary Theme

```
Primary Color: #2D6F54 (Dark Teal Green)
Primary Light: #3D8F6C
Primary Dark: #1D5F44

Secondary Color: #F5A623 (Amber/Gold)
Accent Color: #E8F5E9 (Light Mint)

Background: #FFFFFF (Light Mode)
Surface: #F8FAF9
Card Background: #FFFFFF

Text Primary: #1A1A1A
Text Secondary: #666666
Text Tertiary: #999999

Success: #2D6F54 (reuse primary)
Error: #D32F2F
Warning: #F5A623
Info: #1976D2

Border: #E0E0E0
Divider: #F0F0F0
```

### Typography

```
Font Family: Inter (English), Battambang (Khmer)

Heading 1: 28px, Bold (700)
Heading 2: 24px, SemiBold (600)
Heading 3: 20px, SemiBold (600)
Body Large: 16px, Regular (400)
Body: 14px, Regular (400)
Caption: 12px, Regular (400)
Button: 16px, SemiBold (600)
```

### Component Guidelines

- **Buttons**: Rounded corners (12px radius), minimum height 56px
- **Cards**: 16px radius, subtle shadow (elevation: 2)
- **Input Fields**: 12px radius, 56px height, border width 1.5px
- **Icons**: 24px default size, stroke width 1.5
- **Touch Targets**: Minimum 48x48dp
- **Spacing Scale**: 4, 8, 12, 16, 20, 24, 32, 40, 48

---

## MVP Scope: Features to Build

### 1. Onboarding & Activation Flow (Priority: CRITICAL)

Build the complete existing account activation flow:

#### 1.1 Splash Screen
- Display bank logo with subtle animation
- Auto-navigate to Welcome screen after 2 seconds

#### 1.2 Welcome/Landing Screen
- Bank branding and tagline
- Two primary CTAs:
  - **"Activate Mobile Banking"** (existing customers) - implement this
  - **"Open New Account"** (new customers) - show as "Coming Soon" or disabled

#### 1.3 Activation Flow (5 Steps)

**Step 1: Account Verification**
```
Screen: Enter Account Details
Fields:
  - Account Number (text input, 10-14 digits)
  - Registered Phone Number (with +855 prefix)
Validation:
  - Account number format validation
  - Phone number format validation
Action: "Continue" button → Mock API validation → OTP screen
```

**Step 2: OTP Verification**
```
Screen: Verify Your Number
UI Elements:
  - Display masked phone number (e.g., +855 *****1234)
  - 6-digit OTP input (individual boxes)
  - Countdown timer (60 seconds)
  - "Resend OTP" button (enabled after timer)
Mock Behavior:
  - Accept any 6-digit code OR specific code "123456"
  - Show loading state, then proceed
```

**Step 3: Create Credentials**
```
Screen: Set Up Your Login
Fields:
  - Username (6-20 characters, alphanumeric)
  - Password (min 8 chars, uppercase, lowercase, digit, special char)
  - Confirm Password
Validation:
  - Real-time password strength indicator
  - Match validation
  - Username availability check (mock)
```

**Step 4: Create Mobile PIN**
```
Screen: Create Your PIN
UI Elements:
  - 6-digit PIN pad
  - Dot indicators for entered digits
  - Numeric keypad with backspace
Flow:
  - Enter PIN → Confirm PIN → Validate match
```

**Step 5: Biometric Setup (Optional)**
```
Screen: Enable Quick Access
Options:
  - "Enable Face ID / Fingerprint"
  - "Skip for now"
Mock Behavior:
  - Simulate biometric prompt
  - Store preference locally
```

**Step 6: Terms & Conditions**
```
Screen: Review Terms
Components:
  - Scrollable T&C text content
  - Checkbox: "I agree to the Terms & Conditions"
  - Checkbox: "I agree to the Privacy Policy"
  - "Complete Setup" button (enabled when both checked)
```

**Step 7: Success Screen**
```
Screen: You're All Set!
Elements:
  - Success animation (checkmark)
  - Welcome message with user's name
  - "Go to Dashboard" button
```

---

### 2. Login Flow (Priority: CRITICAL)

#### 2.1 Login Screen
```
Screen: Login
Fields:
  - Username or Phone Number
  - Password
  - "Remember Me" toggle
Actions:
  - "Login" button
  - "Forgot Password?" link
  - Quick Access (PIN/Biometric) if previously set up
Error Handling:
  - Invalid credentials message
  - Account lock after 5 attempts (mock)
```

#### 2.2 Quick Access Login
```
Screen: Quick Access
Options:
  - PIN pad (6 digits)
  - Biometric prompt (Face ID / Fingerprint)
  - "Use Password Instead" link
```

---

### 3. Home Dashboard (Priority: CRITICAL)

Build a comprehensive home screen:

```
Screen: Home Dashboard

Header:
  - User greeting: "Good morning, [First Name]"
  - Notification bell icon (with badge count)
  - Profile avatar (tap to go to profile)

Account Overview Card:
  - Primary account balance (large, prominent)
  - Account number (masked: ****1234)
  - Currency toggle: KHR / USD
  - Eye icon to hide/show balance
  - "View All Accounts" link

Quick Actions Grid (2x3):
  [Transfer]     [Scan Pay]
  [My QR]        [Top Up]
  [Bill Pay]     [More]

Recent Transactions List:
  - Show last 5 transactions
  - Each item: Icon, Description, Amount (+/-), Date
  - "View All" link at bottom

Promotional Banner (optional):
  - Carousel with 2-3 promotional banners
```

---

### 4. Transaction with Bakong - KHQR (Priority: CRITICAL)

This is the core feature. Implement both directions:

#### 4.1 Scan & Pay (Scan QR to Pay)

```
Screen: Scan to Pay

Camera View:
  - Full-screen camera with QR overlay frame
  - Flashlight toggle
  - "Import from Gallery" button
  - Cancel/Back button

On QR Detection:
  - Parse KHQR code
  - Navigate to Payment Confirmation screen

Payment Confirmation Screen:
  - Merchant/Recipient name (from QR)
  - Merchant ID / Account number
  - Amount (editable if dynamic QR)
  - Reference/Note field (optional)
  - Source account selector (if multiple accounts)
  - "Pay Now" button

Transaction Confirmation:
  - Require PIN or biometric
  - Show summary before final confirmation

Success Screen:
  - Transaction reference number
  - Recipient name
  - Amount paid
  - Date/Time
  - "Share Receipt" button
  - "Done" button → Return to Dashboard
```

#### 4.2 My QR (Generate QR for Receiving)

```
Screen: My QR Code

Tabs or Toggle:
  - "Static QR" (fixed account info)
  - "Request Amount" (dynamic QR with amount)

Static QR View:
  - Large QR code image
  - Account holder name below QR
  - Account number (masked)
  - Bank name/logo
  - "Share" button
  - "Save to Gallery" button

Dynamic QR View:
  - Amount input field
  - Currency selector (KHR/USD)
  - Optional note/reference
  - "Generate QR" button
  - Display generated QR with amount embedded
  - Share & Save options
```

---

### 5. Other Sample Transactions (Priority: HIGH)

Implement these as functional screens with mock data:

#### 5.1 Transfer to Other Account (Same Bank)

```
Screen: Transfer

Transfer Type Selection:
  - Own Account
  - Other Account (same bank) ← Implement this
  - Bakong Wallet
  - Other Banks

Transfer Form:
  - Source Account (dropdown if multiple)
  - Recipient Account Number
  - Recipient Name (auto-populated after lookup)
  - Amount
  - Currency (KHR/USD)
  - Note/Reference (optional)

Confirmation Flow:
  - Summary screen
  - PIN/Biometric verification
  - Processing animation
  - Success/Receipt screen
```

#### 5.2 Mobile Top-Up

```
Screen: Mobile Top-Up

Operator Selection:
  - Cellcard (logo + name)
  - Smart (logo + name)
  - Metfone (logo + name)

Top-Up Form:
  - Phone number input (pre-fill user's number option)
  - Amount selection (preset denominations: $1, $2, $5, $10, $20)
  - Custom amount option

Confirmation & Receipt:
  - Standard confirmation flow
  - Success screen with top-up details
```

#### 5.3 Utility Bill Payment

```
Screen: Pay Bills

Categories:
  - Electricity (EDC, EAC)
  - Water Supply
  - Internet
  - (Show as list or grid)

Bill Payment Form:
  - Select provider
  - Customer ID / Bill Reference
  - "Check Amount" button (mock fetch)
  - Display bill amount
  - "Pay Now" button

Standard confirmation and receipt flow
```

---

### 6. Account & Profile Screens (Priority: MEDIUM)

#### 6.1 Account Details
```
Screen: Account Details
- Full account number
- Account type (Savings/Current)
- Account status
- Balance (Available / Ledger)
- Account opening date
- Recent transactions (condensed list)
```

#### 6.2 Transaction History
```
Screen: Transaction History
- Date range filter
- Transaction type filter (All/Credit/Debit)
- Search by amount or description
- Infinite scroll list
- Each item: Date, Description, Amount, Running Balance
- Tap to view transaction detail
```

#### 6.3 Profile Management
```
Screen: Profile
- Profile photo
- Full name (read-only)
- Phone number (editable with OTP verification)
- Email (editable)
- Address (editable)
- Date of Birth (read-only)
- Edit button for editable fields
```

---

### 7. Settings (Priority: MEDIUM)

```
Screen: Settings

Security:
  - Change PIN
  - Change Password
  - Biometric Login (toggle)
  - Device Management (list, remove)

Preferences:
  - Language (Khmer / English)
  - Notification Settings

Support:
  - Contact Us
  - FAQ & Help
  - Terms & Conditions
  - Privacy Policy

App Info:
  - Version number
  - Logout button
```

---

### 8. Navigation Structure

```
Bottom Navigation Bar (5 tabs):

[Home]     [Transfer]    [QR Pay*]    [Payments]    [More]
  🏠          💸           📷           📄           ⋮

* QR Pay is the center prominent button (larger, raised style)

Tab Behavior:
- Home → Dashboard
- Transfer → Transfer type selection
- QR Pay → Opens Scan & Pay with tab to switch to My QR
- Payments → Bill payment categories
- More → Settings, Profile, Support, etc.
```

---

## Mock Data Requirements

### User Data
```json
{
  "userId": "USR001",
  "fullName": "Sokha Chan",
  "firstName": "Sokha",
  "phone": "+85512345678",
  "email": "sokha.chan@email.com",
  "accounts": [
    {
      "accountId": "ACC001",
      "accountNumber": "001234567890",
      "type": "SAVINGS",
      "currency": "USD",
      "balance": 2450.75,
      "balanceKHR": 10003062.50
    },
    {
      "accountId": "ACC002",
      "accountNumber": "001234567891",
      "type": "CURRENT",
      "currency": "KHR",
      "balance": 5000000,
      "balanceUSD": 1225.49
    }
  ]
}
```

### Transaction Data
```json
[
  {
    "id": "TXN001",
    "type": "CREDIT",
    "description": "Salary - ABC Company",
    "amount": 1500.00,
    "currency": "USD",
    "date": "2026-02-01T09:30:00",
    "balance": 2450.75
  },
  {
    "id": "TXN002",
    "type": "DEBIT",
    "description": "KHQR Payment - Coffee Shop",
    "amount": 5.50,
    "currency": "USD",
    "date": "2026-01-31T14:22:00",
    "balance": 950.75
  }
]
```

### Exchange Rate
```json
{
  "USDKHR": {
    "buy": 4080,
    "sell": 4100,
    "mid": 4090,
    "lastUpdated": "2026-02-01T09:00:00"
  }
}
```

---

## KHQR Mock Specification

Sample KHQR payload for parsing:
```
Format: EMV QR Code Specification
Key Fields to Parse:
- Merchant Name
- Terminal/Account ID
- Transaction Amount (if dynamic)
- Currency Code
- Merchant Category Code (MCC)

Mock Behavior:
- Validate QR format on scan
- Extract merchant info
- If amount present, pre-fill; otherwise, show amount input
```

---

## UI/UX Polish Requirements

1. **Loading States**: Skeleton loaders for lists, spinners for actions
2. **Error States**: Clear error messages, retry options
3. **Empty States**: Friendly illustrations and messages
4. **Animations**:
   - Page transitions (slide horizontal)
   - Button press feedback (scale down slightly)
   - Success checkmark animation
   - Balance count-up animation
5. **Haptic Feedback**: On button press, PIN entry, biometric success
6. **Pull-to-Refresh**: On dashboard and transaction list

---

## Deliverables for MVP

1. **Functional Prototype** with all screens above implemented
2. **Theme Applied** using #2D6F54 primary color
3. **Mock API Layer** simulating real responses with delays
4. **Navigation Flow** fully wired up
5. **Basic Error Handling** and validation
6. **Responsive Layout** for various phone sizes

---

## What to Skip for MVP

- ❌ Real backend integration
- ❌ eKYC / New account opening flow
- ❌ International transfers (NCS, SWIFT)
- ❌ Card management
- ❌ Dark mode
- ❌ Push notifications
- ❌ Multi-language (focus on English first)
- ❌ Offline mode
- ❌ Scheduled/recurring transfers

---

## Project Structure (React Native Example)

```
src/
├── components/
│   ├── Button/
│   ├── Card/
│   ├── Input/
│   ├── Header/
│   ├── BottomSheet/
│   └── ...
├── screens/
│   ├── auth/
│   │   ├── SplashScreen.tsx
│   │   ├── WelcomeScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   └── activation/
│   │       ├── AccountVerificationScreen.tsx
│   │       ├── OTPVerificationScreen.tsx
│   │       ├── CreateCredentialsScreen.tsx
│   │       ├── CreatePINScreen.tsx
│   │       ├── BiometricSetupScreen.tsx
│   │       └── SuccessScreen.tsx
│   ├── home/
│   │   └── DashboardScreen.tsx
│   ├── transfer/
│   │   ├── TransferTypeScreen.tsx
│   │   └── TransferFormScreen.tsx
│   ├── qr/
│   │   ├── ScanPayScreen.tsx
│   │   └── MyQRScreen.tsx
│   ├── payments/
│   │   ├── PaymentsHomeScreen.tsx
│   │   ├── TopUpScreen.tsx
│   │   └── BillPaymentScreen.tsx
│   ├── account/
│   │   ├── AccountDetailScreen.tsx
│   │   └── TransactionHistoryScreen.tsx
│   └── settings/
│       └── SettingsScreen.tsx
├── navigation/
│   ├── AppNavigator.tsx
│   ├── AuthNavigator.tsx
│   └── MainNavigator.tsx
├── services/
│   ├── api/
│   │   └── mockApi.ts
│   └── storage/
│       └── secureStorage.ts
├── store/
│   └── (state management files)
├── theme/
│   ├── colors.ts
│   ├── typography.ts
│   └── spacing.ts
├── utils/
│   └── validators.ts
└── App.tsx
```

---

## Success Criteria for MVP Review

- [ ] Complete activation flow from start to dashboard
- [ ] Login with PIN and password works
- [ ] Dashboard displays mock account data
- [ ] Scan & Pay flow works end-to-end (with mock QR)
- [ ] My QR generates valid-looking QR code
- [ ] Transfer to other account works with confirmation
- [ ] Mobile top-up flow works
- [ ] Basic bill payment flow works
- [ ] Settings screen accessible
- [ ] Theme color #2D6F54 applied consistently
- [ ] No crashes or broken navigation
- [ ] UI is polished and professional

---

*This prompt provides complete specifications for building an MVP mobile banking application prototype. Use this as the definitive guide for development.*
