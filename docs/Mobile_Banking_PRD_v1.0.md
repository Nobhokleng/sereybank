# PRODUCT REQUIREMENTS DOCUMENT

# Mobile Banking Application

**Prototype Design & Feature Specification**

---

| Field | Detail |
|---|---|
| **Version** | 1.0 |
| **Date** | February 2026 |
| **Status** | Draft |
| **Classification** | Confidential |
| **Prepared by** | [Product Team / Author Name] |
| **Approved by** | [Stakeholder Name] |

---

## Document Control

### Revision History

| Version | Date | Author | Reviewer | Change Summary |
|---|---|---|---|---|
| 0.1 | [DD/MM/YYYY] | [Author] | [Reviewer] | Initial draft |
| 0.2 | [DD/MM/YYYY] | [Author] | [Reviewer] | Stakeholder feedback incorporated |
| 1.0 | [DD/MM/YYYY] | [Author] | [Reviewer] | Approved for development |

### Approval Sign-Off

| Role | Name | Signature | Date |
|---|---|---|---|
| Product Owner | | | |
| Engineering Lead | | | |
| Design Lead | | | |
| QA Lead | | | |
| Business Stakeholder | | | |

### Distribution List

This document is distributed to the following stakeholders for review and reference:

- Product Management Team
- Engineering & Development Team
- UI/UX Design Team
- Quality Assurance Team
- Information Security Team
- Compliance & Legal Team
- Business Operations / Banking Operations
- Executive Sponsors

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Product Overview](#2-product-overview)
3. [Scope & Assumptions](#3-scope--assumptions)
4. [User Personas](#4-user-personas)
5. [Feature Requirements](#5-feature-requirements)
   - 5.1 [Onboarding & Access](#51-onboarding--access)
   - 5.2 [Account Management](#52-account-management)
   - 5.3 [Transfers (Real-Time)](#53-transfers-real-time)
   - 5.4 [Payments](#54-payments)
   - 5.5 [Cards & Wallet](#55-cards--wallet)
   - 5.6 [Security](#56-security)
   - 5.7 [Notifications & Alerts](#57-notifications--alerts)
   - 5.8 [Settings & Personalization](#58-settings--personalization)
   - 5.9 [Other Services](#59-other-services)
   - 5.10 [Compliance & Support](#510-compliance--support)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Technical Architecture Overview](#7-technical-architecture-overview)
8. [UI/UX Design Guidelines](#8-uiux-design-guidelines)
9. [Release Strategy & MVP Prioritization](#9-release-strategy--mvp-prioritization)
10. [Success Metrics & KPIs](#10-success-metrics--kpis)
11. [Risk Assessment & Mitigation](#11-risk-assessment--mitigation)
12. [Appendix](#12-appendix)

---

## 1. Executive Summary

This Product Requirements Document (PRD) defines the comprehensive requirements for the design and development of a Mobile Banking Application prototype. The application aims to provide a secure, intuitive, and feature-rich digital banking experience for retail customers, enabling them to perform financial transactions, manage accounts, and access banking services from their mobile devices.

The mobile banking application is built around three core pillars: seamless onboarding, comprehensive financial transactions, and robust security. Targeting the Cambodian market, the application integrates with the National Bank of Cambodia's Bakong payment system, supports KHQR payments, and connects with the National Clearing System (NCS), ensuring full interoperability within Cambodia's financial ecosystem.

### 1.1 Product Vision

To deliver a best-in-class mobile banking experience that empowers customers to manage their finances anytime, anywhere, with the highest standards of security, accessibility, and user experience, while supporting Cambodia's digital payment transformation.

### 1.2 Key Objectives

- Enable new customer acquisition through a fully digital onboarding process (account opening without branch visit)
- Provide existing customers a seamless activation pathway to mobile banking
- Support real-time fund transfers across multiple rails (internal, Bakong, NCS, interbank)
- Deliver a comprehensive payment ecosystem covering QR payments, bill payments, and merchant payments
- Ensure enterprise-grade security with multi-factor authentication and biometric verification
- Achieve regulatory compliance with NBC (National Bank of Cambodia) guidelines
- Deliver the prototype as a foundation for iterative development across phased releases

### 1.3 Success Criteria

- Achieve 60% digital onboarding conversion rate within 6 months of launch
- Process 80% of retail transactions through mobile channel within 12 months
- Maintain transaction failure rate below 0.5%
- Achieve app store rating of 4.5+ stars
- Achieve average session time under 3 minutes for standard transactions
- Zero critical security incidents in the first year

---

## 2. Product Overview

### 2.1 Product Description

The Mobile Banking Application is a native mobile application (iOS and Android) that provides retail banking customers with a full suite of digital banking services. The application serves both new and existing customers, offering digital account opening, account management, money transfers, bill payments, QR-based payments, and card management capabilities.

### 2.2 Target Users

#### 2.2.1 Primary Users

- Retail banking customers (existing account holders) seeking mobile access to their accounts
- New customers who want to open accounts digitally without visiting a branch
- Small business owners and freelancers who need quick payment and transfer capabilities

#### 2.2.2 Secondary Users

- Bank operations staff monitoring digital channel activity
- Customer support agents assisting mobile banking users
- Compliance officers reviewing transaction patterns

### 2.3 Market Context

Cambodia's digital payments landscape is rapidly evolving, driven by the National Bank of Cambodia's Bakong initiative and the widespread adoption of KHQR codes. The mobile banking application must position itself within this ecosystem by supporting:

- Bakong interbank transfer and wallet integration
- KHQR (Cambodia's standardized QR payment) for merchant and P2P payments
- NCS for batch clearing and settlement
- Real-time payments with sub-second transaction processing

### 2.4 Competitive Landscape

The application competes with established digital banking apps in Cambodia such as ABA Mobile, ACLEDA Unity, and Wing. Key differentiators should include superior UX, faster onboarding, comprehensive bill payment categories, and seamless Bakong integration.

### 2.5 Platform Requirements

- **iOS:** Version 14.0 and above
- **Android:** Version 8.0 (API level 26) and above
- **Supported languages:** Khmer (primary), English
- **Supported currencies:** KHR (Cambodian Riel), USD (US Dollar)

---

## 3. Scope & Assumptions

### 3.1 In Scope

- Complete onboarding flow (new account opening and existing account activation)
- Account management features (balance, statements, profile, beneficiaries)
- Real-time transfers (own account, other accounts, Bakong, NCS)
- Payment services (KHQR, QR scan & pay, bill payments, loan repayment, mobile top-up)
- Card management (debit card controls, virtual card)
- Security features (MFA, biometrics, PIN, session management)
- Notifications and alerts
- Settings and personalization
- Supplementary services (exchange rate, ATM locator, support)

### 3.2 Out of Scope (for Prototype / Phase 1)

- Wealth management and investment products
- Credit card application and management
- International wire transfers (SWIFT)
- Chatbot / AI-powered customer support
- Open banking / third-party API integrations
- Tablet-optimized layouts
- Wearable device support (smartwatch)
- Advanced analytics dashboard for end users

### 3.3 Assumptions

- The bank has existing core banking system (CBS) APIs available for integration
- Bakong API and NCS connectivity are available and documented
- The bank holds necessary NBC licenses for digital account opening
- KYC/eKYC services (OCR, liveness detection) are provided by a third-party vendor
- SMS gateway is available for OTP delivery
- Push notification infrastructure (FCM/APNs) is established
- The bank's IT security policies and data protection guidelines are documented

### 3.4 Dependencies

- Core Banking System (CBS) for account operations and transaction processing
- Bakong API for interbank transfers and wallet operations
- NCS gateway for clearing system transactions
- eKYC vendor SDK for identity verification
- Payment switch for card transactions
- SMS gateway for OTP delivery
- Biller aggregator APIs for utility and bill payments
- Mobile top-up aggregator APIs

---

## 4. User Personas

The following personas represent the primary user segments for the mobile banking application. These personas guide feature prioritization, UX design decisions, and acceptance criteria throughout the product lifecycle.

### Persona 1: Sokha – The Digital-First Young Professional

| Attribute | Detail |
|---|---|
| **Age / Occupation** | 24 years old / Marketing Associate at an NGO in Phnom Penh |
| **Tech Proficiency** | High – daily smartphone user, familiar with digital payments |
| **Banking Needs** | Salary account, peer-to-peer transfers, QR payments at shops and restaurants, mobile top-up |
| **Pain Points** | Long branch queues, slow onboarding, apps that feel outdated or unintuitive |
| **Goals** | Open a new account digitally, send money to friends instantly via KHQR, pay bills from phone |
| **Preferred Features** | Digital account opening, KHQR scan & pay, Bakong wallet, push notifications, dark mode |

### Persona 2: Dara – The Small Business Owner

| Attribute | Detail |
|---|---|
| **Age / Occupation** | 38 years old / Runs a small electronics shop in Siem Reap |
| **Tech Proficiency** | Medium – uses smartphone daily for social media and basic transactions |
| **Banking Needs** | Receive payments from customers, pay suppliers, check daily sales balance, loan repayment |
| **Pain Points** | Cannot easily track business income vs expenses, cumbersome transfer process to pay suppliers |
| **Goals** | Generate KHQR code for his shop, transfer funds to suppliers quickly, check balance multiple times a day |
| **Preferred Features** | My KHQR (generate QR), real-time balance, transfer templates, mini statement, exchange rate |

### Persona 3: Channary – The Rural Existing Customer

| Attribute | Detail |
|---|---|
| **Age / Occupation** | 52 years old / Rice farmer in Battambang province |
| **Tech Proficiency** | Low – basic smartphone user, prefers Khmer language |
| **Banking Needs** | Check savings balance, receive remittances from children in Phnom Penh, pay electricity bills |
| **Pain Points** | Branch is far away, uncomfortable with complex interfaces, worried about security |
| **Goals** | Activate mobile banking on existing account, check balance easily, pay utility bills without travel |
| **Preferred Features** | Simple activation flow, Khmer language, large text, fingerprint login, utility bill payment |

---

## 5. Feature Requirements

This section provides detailed functional requirements for each feature module. Features are prioritized using the following scale:

| Priority | Definition |
|---|---|
| **P0 - Critical** | Must-have for MVP launch. Blocking if not delivered. |
| **P1 - High** | Essential for competitive parity. Should be in Phase 1 release. |
| **P2 - Medium** | Important for user experience. Target for Phase 2. |
| **P3 - Low** | Nice-to-have enhancement. Phase 3 or backlog. |

---

### 5.1 Onboarding & Access

The onboarding module handles two distinct user journeys: (1) new customer digital account opening (self-registration), and (2) existing customer mobile banking activation. Both flows must be seamless, secure, and compliant with NBC regulations for digital identity verification.

| ID | Feature | Description | Acceptance Criteria | Priority | Phase |
|---|---|---|---|---|---|
| ONB-01 | Activate Mobile Banking (Existing Account) | Allow existing account holders to activate mobile banking using their account number, registered phone number, and OTP verification. System validates customer data against CBS records. | User completes activation in under 3 minutes. OTP delivered within 30 seconds. Account linked successfully and viewable on dashboard. | **P0 - Critical** | 1 |
| ONB-02 | Open Instant Digital Account | New customers can open a savings account digitally via the app. Includes phone number registration, eKYC (ID document capture + liveness detection), and personal information collection. | User can complete end-to-end registration without branch visit. eKYC passes NID/passport validation. Account created in CBS within 60 seconds of approval. | **P0 - Critical** | 1 |
| ONB-03 | Secure Login (Username & Password) | Standard login with username (or phone number) and password. Enforce password complexity rules (min 8 chars, uppercase, lowercase, digit, special character). | Login succeeds with valid credentials within 2 seconds. Account locks after 5 consecutive failed attempts. Password complexity enforced at registration and change. | **P0 - Critical** | 1 |
| ONB-04 | First-Time Login Activation | On first login after registration/activation, guide the user through: setting a mobile PIN, enabling biometrics, reviewing terms & conditions, and setting notification preferences. | User completes first-time setup in under 2 minutes. PIN set and encrypted. Biometric enrollment prompted. T&C acceptance recorded. | **P0 - Critical** | 1 |
| ONB-05 | Quick Access Login (PIN / Face ID / Fingerprint) | After initial setup, allow quick re-entry via 6-digit mobile PIN, Face ID, or fingerprint. Biometric fallback to PIN if biometric fails. | Biometric login succeeds within 1 second. PIN login validates within 1 second. Fallback to PIN after 3 failed biometric attempts. | **P0 - Critical** | 1 |
| ONB-06 | Device Binding & Trusted Device Management | Bind the app to a specific device during activation. Allow users to view and remove trusted devices. New device login requires re-verification via OTP. | Only one active device per account (configurable). Device change triggers OTP verification. User can view device list and remove old devices. | **P1 - High** | 1 |
| ONB-07 | Forgot Password / PIN Recovery | Self-service recovery flow: verify identity via registered phone (OTP) + security questions or eKYC re-verification, then reset password/PIN. | User can reset password within 3 minutes. PIN reset requires OTP + identity verification. Old sessions invalidated after reset. | **P0 - Critical** | 1 |

#### 5.1.1 User Flow: Digital Account Opening (Self-Registration)

The following describes the step-by-step user journey for new customer account opening:

- **Step 1:** User downloads app and taps 'Open New Account'
- **Step 2:** User enters phone number and receives OTP for verification
- **Step 3:** User selects account type (Individual Savings / Current)
- **Step 4:** eKYC process – User captures ID document (NID or Passport) front and back
- **Step 5:** Liveness detection – selfie capture with anti-spoofing checks
- **Step 6:** OCR extracts data from ID; user confirms/corrects personal information
- **Step 7:** User sets username, password, and agrees to terms & conditions
- **Step 8:** System performs AML/KYC screening and creates account in CBS
- **Step 9:** User receives confirmation with account number and proceeds to first-time login setup

#### 5.1.2 User Flow: Existing Account Activation

- **Step 1:** User downloads app and taps 'Activate Mobile Banking'
- **Step 2:** User enters account number and registered phone number
- **Step 3:** System validates against CBS records and sends OTP to registered phone
- **Step 4:** User enters OTP for verification
- **Step 5:** User creates username and password
- **Step 6:** User proceeds to first-time login setup (PIN, biometrics, T&C)

---

### 5.2 Account Management

Account management features provide customers with visibility into their financial position, access to transaction history, and the ability to manage their banking profile and beneficiaries.

| ID | Feature | Description | Acceptance Criteria | Priority | Phase |
|---|---|---|---|---|---|
| ACC-01 | Real-Time Account Balance Inquiry | Display current available and ledger balance for all linked accounts (savings, current, loan). Support multi-currency display (KHR/USD). Pull-to-refresh functionality. | Balance refreshes within 2 seconds. Multi-currency display accurate to 2 decimal places. Shows last updated timestamp. | **P0 - Critical** | 1 |
| ACC-02 | Mini Statement | Show the last 10-20 transactions with date, description, amount, and running balance. Quick filter by credit/debit. | Mini statement loads within 3 seconds. Shows at least last 10 transactions. Credit/debit filter works correctly. | **P0 - Critical** | 1 |
| ACC-03 | Full Transaction History | Searchable transaction history with date range filter, amount filter, and transaction type filter. Pagination for large datasets. | Search returns results within 3 seconds. Date range, amount range, and type filters functional. Pagination loads next page in under 2 seconds. | **P1 - High** | 1 |
| ACC-04 | E-Statement Download (PDF) | Generate and download monthly account statements in PDF format. Option to share via email or messaging apps. | PDF generated within 5 seconds. Contains all transactions for selected month. Formatted with bank branding. Share function works correctly. | **P1 - High** | 1 |
| ACC-05 | Customer Profile Management | View and update personal information: email, phone number (with OTP verification), address, profile photo. Read-only fields for name, DOB, NID. | Profile loads within 2 seconds. Email/phone update triggers OTP verification. Address update saved within 3 seconds. Photo upload under 5MB. | **P1 - High** | 1 |
| ACC-06 | Multiple Account View | Dashboard view showing all accounts (savings, current, fixed deposit, loan) with balances. Tap to switch between accounts. | All linked accounts visible on dashboard. Tap to expand shows account details. Total portfolio value calculated correctly. | **P0 - Critical** | 1 |
| ACC-07 | Manage Beneficiaries | Add, edit, and delete saved beneficiaries for transfers. Store: name, bank, account number, nickname. Validate account before saving. | Beneficiary addition validates account in real-time. Edit and delete with confirmation dialog. Maximum 50 beneficiaries. Search by nickname functional. | **P1 - High** | 1 |
| ACC-08 | Account Alias / Nickname | Allow users to assign custom nicknames to their accounts for easy identification (e.g., 'Daily Expenses' for savings account). | Nickname saved and displayed on dashboard. Max 30 characters. Special characters restricted. Editable at any time. | **P3 - Low** | 2 |

---

### 5.3 Transfers (Real-Time)

The transfer module is a core banking function enabling real-time money movement across multiple rails. All transfers must be confirmed via OTP or biometric authentication before execution. The module supports own-account transfers, intra-bank transfers, Bakong-based interbank transfers, and NCS clearing.

| ID | Feature | Description | Acceptance Criteria | Priority | Phase |
|---|---|---|---|---|---|
| TRF-01 | Transfer Between Own Accounts | Move funds between user's own accounts (e.g., savings to current). No additional verification beyond login. Support KHR and USD with auto-conversion display. | Transfer completes within 3 seconds. Balance updated in real-time on both accounts. Transaction receipt generated. Cross-currency display shows exchange rate. | **P0 - Critical** | 1 |
| TRF-02 | Transfer to Other Account (Intra-bank) | Transfer funds to another account within the same bank. Require account number or phone number lookup. Display beneficiary name confirmation before proceeding. | Beneficiary name displayed for confirmation. Transfer completes within 5 seconds. OTP/biometric required. Daily and per-transaction limits enforced. | **P0 - Critical** | 1 |
| TRF-03 | Transfer to Bakong Wallet | Transfer from bank account to a Bakong wallet using phone number. Integration with Bakong API for real-time transfer. | Wallet holder name resolved from Bakong. Transfer completes in real-time. Confirmation receipt generated with Bakong reference number. | **P0 - Critical** | 1 |
| TRF-04 | Interbank Transfer via Bakong | Transfer funds to accounts at other banks through the Bakong payment switch. Support by account number + bank selection or Bakong ID. | Destination bank list dynamically loaded. Transfer completes within 10 seconds. Failure handling with clear error messages. Bakong transaction reference returned. | **P0 - Critical** | 1 |
| TRF-05 | Transfer via NCS | Batch clearing transfers via National Clearing System for large or non-urgent transfers. Display expected settlement time. | NCS transfer submitted with settlement date displayed (T+1 or same-day for fast track). Status tracking available. Confirmation with NCS reference. | **P1 - High** | 1 |
| TRF-06 | Scheduled Transfers | Set up recurring transfers: one-time future-dated, weekly, or monthly. View, edit, and cancel scheduled transfers. | Scheduled transfer executes at specified date/time. User receives notification on execution. Edit/cancel available up to cutoff time. Failed scheduled transfers retry and notify. | **P1 - High** | 1 |
| TRF-07 | Transfer Templates (Quick Repeat) | Save frequently used transfer details as templates for quick re-use. Auto-populate amount, recipient, and notes. | Template saved with one tap after successful transfer. Quick access from transfer screen. Edit/delete template available. Maximum 20 templates. | **P2 - Medium** | 2 |

---

### 5.4 Payments

The payment module covers all non-transfer payment activities including QR-based payments, bill payments across multiple categories, mobile top-up, and loan repayments. Payment categories follow industry standards aligned with major Cambodian banking apps.

| ID | Feature | Description | Acceptance Criteria | Priority | Phase |
|---|---|---|---|---|---|
| PAY-01 | KHQR / EMV QR Code Payment | Scan merchant KHQR or EMV-standard QR codes to make payments. Support static and dynamic QR codes. Display merchant name and amount before confirmation. | QR scanner opens within 1 second. Merchant name and amount displayed for static/dynamic QR. Payment completes within 5 seconds. Receipt generated with transaction reference. | **P0 - Critical** | 1 |
| PAY-02 | Scan & Pay KHQR | Dedicated KHQR scanning feature accessible from home screen shortcut. Support camera-based scanning and image import from gallery. | Camera scanner activates instantly. Gallery image import supported. Invalid QR shows clear error message. Supports all KHQR format versions. | **P0 - Critical** | 1 |
| PAY-03 | Generate My KHQR | Generate personal KHQR code for receiving payments. Support static QR (fixed account) and dynamic QR (with specific amount). Share via screenshot or direct share. | QR generated within 2 seconds. Static QR shows account info. Dynamic QR includes specified amount. Share functionality works across messaging apps. QR conforms to KHQR specification. | **P0 - Critical** | 1 |
| PAY-04 | Mobile Top-Up | Top up prepaid mobile credit for all major Cambodian telcos (Cellcard, Smart, Metfone, and others). Pre-set denomination selection and custom amount. | All major telcos listed. Denomination options displayed. Custom amount supported. Top-up completes within 10 seconds. Confirmation SMS received by recipient. | **P1 - High** | 1 |
| PAY-05 | Internet & TV Bill Payment | Pay internet and cable TV bills from service providers. Support account number / subscriber ID lookup. | Major ISPs and TV providers listed. Bill amount fetched automatically where available. Payment completes within 10 seconds. Receipt generated. | **P1 - High** | 2 |
| PAY-06 | Utility Bill Payments | Pay electricity (EDC, EAC), water supply, and waste management bills. Support bill reference number lookup and auto-fetch outstanding amount. | Utility providers listed by category. Bill amount auto-fetched via reference number. Partial payment supported where applicable. Payment receipt generated. | **P0 - Critical** | 1 |
| PAY-07 | Governance Payments | Payments to government entities: taxes, fines, license fees, visa/passport fees. | Government billers listed. Payment reference validation. Receipt with official reference number. | **P2 - Medium** | 2 |
| PAY-08 | Real Estate Payments | Payments for rent, property management fees, and real estate installments. | Real estate billers/agents listed. Scheduled payments supported. Receipt generated. | **P2 - Medium** | 2 |
| PAY-09 | Insurance Payments | Pay insurance premiums for health, life, auto, and property insurance. | Insurance providers listed. Policy number lookup supported. Payment confirmation with policy reference. | **P2 - Medium** | 2 |
| PAY-10 | Education Payments | Pay school fees, university tuition, and education-related fees. | Educational institutions listed. Student ID / invoice number lookup. Payment receipt for record keeping. | **P2 - Medium** | 2 |
| PAY-11 | Charity & Donations | Donate to registered charities and NGOs. Support one-time and recurring donations. | Registered organizations listed. Custom amount supported. Tax receipt generated where applicable. Recurring donation scheduling available. | **P3 - Low** | 3 |
| PAY-12 | Loan Repayment | View outstanding loan balance, next payment due date, and make full or partial repayments. Support early repayment calculations. | Loan details display correctly. Payment applied to correct loan account. Updated balance reflected within 5 seconds. Payment schedule recalculated for early repayment. | **P0 - Critical** | 1 |
| PAY-13 | Scheduled Payments | Set up recurring bill payments: one-time, weekly, monthly, or yearly. Manage all scheduled payments from a central view. | Recurring payments execute on schedule. Notification sent before and after execution. Edit/cancel available. Failed payments trigger alert and retry. | **P1 - High** | 2 |

---

### 5.5 Cards & Wallet

Card management features empower customers to control their debit cards and linked wallets directly from the app, reducing dependency on branch or call center support.

| ID | Feature | Description | Acceptance Criteria | Priority | Phase |
|---|---|---|---|---|---|
| CRD-01 | Debit Card Management | View linked debit card details (masked card number, expiry, card status). View card transaction history. | Card details display with masked number. Transaction history loads within 3 seconds. Multiple cards supported per account. | **P1 - High** | 1 |
| CRD-02 | Card Activation / Deactivation | Activate new cards received from bank. Temporarily block (freeze) and unblock cards instantly for security. | Activation completes within 5 seconds. Block/unblock takes effect immediately. Blocked card declines all POS/ATM transactions. Notification sent on status change. | **P1 - High** | 1 |
| CRD-03 | Set Spending Limits | Set daily ATM withdrawal limit and POS/online spending limit. Separate limits for domestic and international transactions. | Limits update within 3 seconds. Transactions exceeding limits are declined. Minimum and maximum limit ranges enforced. User notified when approaching limit. | **P2 - Medium** | 2 |
| CRD-04 | Card PIN Change | Change debit card PIN from within the app. Require current PIN or biometric verification. | PIN change takes effect immediately at ATM and POS. Old PIN invalidated. Verification required before change. | **P1 - High** | 1 |
| CRD-05 | Virtual Card | Issue a virtual debit card for online purchases. Display full card details in-app with copy functionality. Set separate limits. | Virtual card issued within 10 seconds. Card details viewable with authentication. Separate spending limits configurable. Card works for online transactions. | **P2 - Medium** | 2 |
| CRD-06 | Link / Unlink Bakong Account | Link the user's bank account to their Bakong wallet for seamless transfers. Allow unlinking at any time. | Linking completes with Bakong verification. Linked status visible in app. Unlink requires confirmation. Bakong transfers work after linking. | **P1 - High** | 1 |

---

### 5.6 Security

Security is foundational to the mobile banking application. The security module implements defense-in-depth with multiple authentication layers, encrypted data storage, and real-time threat detection. All security features must comply with NBC cybersecurity guidelines and international standards (PCI-DSS, OWASP Mobile).

| ID | Feature | Description | Acceptance Criteria | Priority | Phase |
|---|---|---|---|---|---|
| SEC-01 | Username & Password Authentication | Primary authentication using username/phone and password. Enforce password complexity, expiry policies, and brute-force protection. | Password complexity: min 8 chars, mixed case, digit, special char. Account locks after 5 failed attempts for 30 minutes. Password expiry after 90 days (configurable). | **P0 - Critical** | 1 |
| SEC-02 | Mobile PIN Authentication | 6-digit numeric PIN for quick app access and transaction confirmation. PIN stored using one-way hashing (bcrypt/PBKDF2). | PIN validates within 1 second. Locked after 5 failed attempts. PIN stored as irreversible hash. Different from card PIN. | **P0 - Critical** | 1 |
| SEC-03 | Two-Factor Authentication (OTP) | SMS OTP, Email OTP, or In-app OTP for high-risk actions (login from new device, high-value transfers, profile changes). OTP expires in 3 minutes. | OTP delivered via SMS within 30 seconds. Email OTP within 60 seconds. OTP expires after 3 minutes. One-time use only. Resend available after 60 seconds. | **P0 - Critical** | 1 |
| SEC-04 | Biometric Authentication | Face ID and fingerprint authentication using device hardware. Biometric data never leaves device (OS-level security). Fallback to PIN. | Biometric prompt appears within 0.5 seconds. Authentication completes within 1 second. Fallback to PIN after 3 failures. Works with device OS biometric APIs. | **P0 - Critical** | 1 |
| SEC-05 | Encrypted Storage | All sensitive data (passwords, PINs, tokens) encrypted using one-way hashing for credentials and AES-256 for data at rest. Secure keychain/keystore for token storage. | No plaintext credentials stored on device. Session tokens stored in secure keychain. Database encrypted with AES-256. Encryption validated in security audit. | **P0 - Critical** | 1 |
| SEC-06 | Auto Logout & Session Timeout | Automatic session timeout after configurable inactivity period (default 5 minutes). Force re-authentication on return. | Session expires after 5 minutes inactivity. Background app timeout after 3 minutes. Re-authentication required to resume. Configurable by admin. | **P0 - Critical** | 1 |
| SEC-07 | Transaction Confirmation | All financial transactions require explicit confirmation via OTP or biometric verification. Display transaction summary before confirmation. | Confirmation screen shows all transaction details. OTP or biometric required. Transaction cannot proceed without confirmation. Timeout after 2 minutes on confirmation screen. | **P0 - Critical** | 1 |
| SEC-08 | Root/Jailbreak Detection | Detect rooted (Android) or jailbroken (iOS) devices and prevent app usage on compromised devices. | App detects rooted/jailbroken status on launch. Blocks app with clear message. Cannot be bypassed with common tools. Admin can whitelist for testing. | **P1 - High** | 1 |
| SEC-09 | SSL Certificate Pinning | Pin SSL certificates to prevent man-in-the-middle attacks. Reject connections to servers with untrusted certificates. | App only connects to pinned certificates. MITM attempts are blocked. Certificate rotation process documented. Backup pins configured. | **P0 - Critical** | 1 |
| SEC-10 | Anti-Screenshot / Screen Recording | Prevent screenshots and screen recording on sensitive screens (balance, card details, OTP). Platform-specific implementation. | Screenshot blocked on sensitive screens (Android: FLAG_SECURE). Screen recording detection on iOS. User notified if screenshot attempted. | **P1 - High** | 1 |

---

### 5.7 Notifications & Alerts

The notification system provides real-time alerts for account activity, security events, and promotional content. Notifications serve both informational and security purposes.

| ID | Feature | Description | Acceptance Criteria | Priority | Phase |
|---|---|---|---|---|---|
| NTF-01 | Real-Time Transaction Notifications | Push notification for every debit and credit transaction. Include: amount, currency, balance after transaction, merchant/sender name, timestamp. | Notification delivered within 5 seconds of transaction. Contains all required fields. Tappable to view transaction detail. Works when app is closed. | **P0 - Critical** | 1 |
| NTF-02 | Payment & Transfer Alerts | Notifications for scheduled payment execution, failed payments, upcoming bill due dates, and transfer status updates. | Scheduled payment notification sent before and after execution. Failed payment alert within 1 minute. Due date reminder 3 days before. | **P1 - High** | 1 |
| NTF-03 | Security Alerts | Alerts for: new device login attempt, multiple failed login attempts, password/PIN change, profile updates, suspicious activity. | Security alerts delivered immediately. New device login requires confirmation. Failed attempt alerts include device info. Cannot be disabled by user. | **P0 - Critical** | 1 |
| NTF-04 | Promotional Notifications | Marketing and promotional notifications for new products, offers, and bank announcements. User can opt in/out. | Promotional notifications respect user preferences. Opt-out available in settings. Maximum 2 promotional notifications per day. Rich media support (images). | **P3 - Low** | 2 |
| NTF-05 | In-App Notification Center | Centralized notification inbox within the app. Shows all past notifications with read/unread status. Filter by category. | Notification center loads within 2 seconds. Unread count badge on app icon. Mark as read/mark all read. Filter by transaction/security/promotional. | **P1 - High** | 1 |

---

### 5.8 Settings & Personalization

Settings allow users to customize their banking experience and manage their security preferences.

| ID | Feature | Description | Acceptance Criteria | Priority | Phase |
|---|---|---|---|---|---|
| SET-01 | Change PIN | Allow users to change their 6-digit mobile banking PIN. Require current PIN or biometric verification before change. | PIN change effective immediately. Old PIN invalidated. Verification required. Cannot reuse last 3 PINs. | **P0 - Critical** | 1 |
| SET-02 | Change Password | Allow users to change their login password. Enforce complexity rules. Require current password. | Password change effective on next login. Complexity rules enforced. Cannot reuse last 5 passwords. All other sessions terminated. | **P0 - Critical** | 1 |
| SET-03 | Language Selection | Switch between Khmer and English language throughout the app. Language preference persisted across sessions. | Language switches instantly without app restart. All screens translated. Preference saved and loaded on next launch. Default based on device language. | **P0 - Critical** | 1 |
| SET-04 | Notification Preferences | Granular control over notification types: transaction alerts (always on), promotional (toggle), email statements (toggle). | Transaction and security notifications cannot be disabled. Promotional preferences saved. Changes take effect immediately. | **P1 - High** | 1 |
| SET-05 | Dark / Light Mode | Toggle between dark and light theme. Option to follow system setting. | Theme switches instantly. All screens render correctly in both modes. Preference persisted. System setting option available. | **P3 - Low** | 3 |
| SET-06 | Biometric Settings | Enable/disable biometric login and transaction confirmation. Re-enrollment option if device biometrics change. | Toggle enables/disables biometric auth. Re-enrollment triggered if device biometrics updated. Fallback to PIN when disabled. | **P1 - High** | 1 |

---

### 5.9 Other Services

Supporting services enhance the overall banking experience by providing utility features, customer support access, and informational content.

| ID | Feature | Description | Acceptance Criteria | Priority | Phase |
|---|---|---|---|---|---|
| OTH-01 | Exchange Rate Display | Show real-time exchange rates for KHR/USD and other major currencies. Updated from bank's treasury rates. Historical rate chart. | Rates update in real-time or at minimum every 15 minutes. Buy/sell rates displayed. At least 5 major currencies shown. Historical chart for past 30 days. | **P1 - High** | 1 |
| OTH-02 | Bank & ATM Locator | Map-based locator showing branches and ATMs. Filter by services (deposit, withdrawal, forex). Show operating hours and contact details. | Map loads within 3 seconds. User location detected (with permission). Filter functional. Branch details include hours, phone, services. Directions integration with Google/Apple Maps. | **P2 - Medium** | 2 |
| OTH-03 | Contact Us | Multiple support channels: direct call to hotline, email, and in-app message/chat. Display hotline number, email, social media links. | Call button initiates phone call. Email opens mail client. In-app message sends to support queue. Response acknowledgment within 1 minute. | **P1 - High** | 1 |
| OTH-04 | Advertising & Promotions | In-app banner and interstitial ads for bank products and partner offers. Targeted based on user segment. Dismissible. | Ads load without blocking user actions. Dismissible with single tap. Maximum 1 interstitial per session. Banners do not cover critical UI elements. | **P3 - Low** | 2 |
| OTH-05 | FAQ & Help Center | Searchable knowledge base with FAQs organized by category. Step-by-step guides with screenshots for common tasks. | FAQ loads within 2 seconds. Search returns relevant results. Categories: account, transfers, payments, security, general. At least 50 FAQs at launch. | **P2 - Medium** | 2 |
| OTH-06 | Bank Marketplace / Offers | Curated marketplace showing bank products (new account types, loans, insurance) and partner deals (merchant discounts). | Products load from CMS. Tap to view details. Apply/inquire button redirects appropriately. Offers personalized by segment. | **P3 - Low** | 3 |

---

### 5.10 Compliance & Support

Compliance features ensure the application meets regulatory requirements and provides adequate customer support mechanisms for dispute resolution and issue management.

| ID | Feature | Description | Acceptance Criteria | Priority | Phase |
|---|---|---|---|---|---|
| CMP-01 | In-App Customer Support Chat | Live chat with customer support agents during business hours. Asynchronous messaging outside hours with response commitment. | Chat initiates within 3 seconds. Agent connected within 2 minutes during business hours. Chat history persisted. File attachment supported. | **P2 - Medium** | 2 |
| CMP-02 | Dispute & Transaction Inquiry | Submit dispute for unauthorized or incorrect transactions. Track dispute status. Upload supporting documents. | Dispute form with pre-populated transaction details. Reference number generated. Status tracking (submitted, under review, resolved). Document upload up to 10MB. | **P1 - High** | 2 |
| CMP-03 | App Version & Device Management | Display current app version. Force update for critical patches. View and manage linked devices. | Version displayed in settings. Force update blocks app until updated. Soft update shows reminder. Device list shows last login time. | **P1 - High** | 1 |
| CMP-04 | Terms & Privacy Policy | In-app access to terms of service, privacy policy, and data processing agreement. Version tracking for policy updates. | Documents load within 3 seconds. User notified of policy updates. Re-acceptance required for material changes. PDF download available. | **P0 - Critical** | 1 |
| CMP-05 | Transaction Audit Trail | All user actions logged with timestamps for regulatory audit. Includes login events, transactions, profile changes, and settings modifications. | All actions logged with timestamp, device ID, IP address. Logs tamper-proof. Retention period: minimum 5 years. Available for regulatory inquiry. | **P0 - Critical** | 1 |

---

## 6. Non-Functional Requirements

### 6.1 Performance

- App cold start time: under 3 seconds on mid-range devices
- API response time: 95th percentile under 2 seconds for read operations, under 5 seconds for write operations
- Concurrent user support: minimum 10,000 simultaneous active sessions
- Transaction processing throughput: 500 transactions per second at peak
- QR code scanning: recognition within 1 second under normal lighting
- Offline capability: display cached balance and transaction history when offline
- App size: under 80MB (download), under 150MB (installed with data)

### 6.2 Reliability & Availability

- System uptime: 99.9% availability (maximum 8.76 hours downtime per year)
- Planned maintenance window: Saturday 2:00 AM - 4:00 AM (with advance notification)
- Transaction recovery: automatic retry with idempotency for failed transactions
- Data consistency: eventual consistency within 5 seconds for balance updates
- Disaster recovery: RPO (Recovery Point Objective) of 1 hour, RTO (Recovery Time Objective) of 4 hours

### 6.3 Security

- All data in transit encrypted with TLS 1.2 or higher
- All data at rest encrypted with AES-256
- OWASP Mobile Top 10 compliance
- PCI-DSS compliance for card-related operations
- Annual penetration testing by third-party security firm
- Code obfuscation and anti-tampering measures
- Certificate pinning for all API communications
- Secure coding practices following OWASP guidelines

### 6.4 Scalability

- Horizontal scaling for backend services (microservices architecture)
- Database sharding strategy for transaction data beyond 10 million records
- CDN for static content delivery (images, documents, exchange rates)
- Auto-scaling based on traffic patterns (peak hours, salary days, holidays)

### 6.5 Accessibility

- Font size: minimum 14sp for body text, scalable with device accessibility settings
- Color contrast: WCAG 2.1 AA compliance (4.5:1 ratio for text)
- Screen reader compatibility (VoiceOver on iOS, TalkBack on Android)
- Touch target size: minimum 44x44 points (iOS) / 48x48 dp (Android)
- Support for both left-to-right (English) and right-to-left aware layouts

### 6.6 Compatibility

- iOS 14.0+ (iPhone 8 and later)
- Android 8.0+ (API level 26) with minimum 2GB RAM
- Screen sizes: 4.7 inches to 6.9 inches (responsive layout)
- Network: functional on 3G connections (minimum 384 kbps), optimized for 4G/5G/WiFi

### 6.7 Localization

- Full localization for Khmer (primary) and English
- Khmer Unicode font support (Khmer OS, Battambang)
- Date format: DD/MM/YYYY (Khmer calendar awareness optional)
- Currency format: KHR (no decimals), USD (2 decimals), with proper thousand separators
- Phone number format: +855 XX XXX XXXX

---

## 7. Technical Architecture Overview

This section provides a high-level technical architecture to guide the engineering team. Detailed technical design documents (TDD) should be developed based on this overview.

### 7.1 Architecture Pattern

The application follows a layered architecture with clear separation of concerns:

- **Presentation Layer:** Native mobile UI (Swift/Kotlin or cross-platform framework such as Flutter/React Native)
- **Business Logic Layer:** Application services handling validation, orchestration, and business rules
- **API Gateway:** Centralized entry point for all mobile API calls with rate limiting, authentication, and routing
- **Microservices Layer:** Domain-specific services (Account, Transfer, Payment, Notification, Security)
- **Integration Layer:** Adapters for external systems (CBS, Bakong, NCS, SMS gateway, biller APIs)
- **Data Layer:** Primary database (PostgreSQL/Oracle), cache (Redis), and message queue (RabbitMQ/Kafka)

### 7.2 Key Integration Points

| System | Purpose | Protocol | Direction |
|---|---|---|---|
| Core Banking System | Account operations, balances, statements | REST API / ISO 8583 | Bidirectional |
| Bakong Payment System | Interbank transfers, wallet operations | Bakong API (REST) | Bidirectional |
| NCS Gateway | National Clearing System transfers | ISO 20022 / MX | Outbound |
| eKYC Provider | Identity verification, liveness detection | REST API + SDK | Outbound |
| SMS Gateway | OTP delivery, notifications | SMPP / REST API | Outbound |
| Push Notification (FCM/APNs) | Real-time push notifications | FCM/APNs SDK | Outbound |
| Biller Aggregator | Utility and bill payment processing | REST API | Bidirectional |
| Card Payment Switch | Card transaction processing | ISO 8583 | Bidirectional |
| Exchange Rate Feed | Real-time exchange rates | REST API / WebSocket | Inbound |

### 7.3 API Design Principles

- RESTful API design with JSON payloads
- API versioning via URL path (e.g., /api/v1/accounts)
- OAuth 2.0 + JWT for API authentication
- Request signing for transaction APIs (HMAC-SHA256)
- Idempotency keys for all financial operations
- Rate limiting: 100 requests per minute per user, 10 requests per second burst
- Pagination for list endpoints (cursor-based preferred)
- Comprehensive error codes with localized error messages

### 7.4 Data Architecture

- User credentials: hashed with bcrypt (cost factor 12) or PBKDF2 (100,000 iterations)
- Session management: JWT tokens with 15-minute expiry, refresh tokens with 30-day expiry
- Transaction data retention: 7 years (regulatory requirement)
- Audit log retention: 5 years minimum
- Data backup: hourly incremental, daily full backup
- Data masking for non-production environments

---

## 8. UI/UX Design Guidelines

### 8.1 Design Principles

- **Simplicity First:** Minimize cognitive load. Core actions (check balance, transfer, pay) accessible within 2 taps from home screen.
- **Trust & Security:** Visual security cues (lock icons, green indicators). Clear confirmation screens before financial actions.
- **Consistency:** Uniform design patterns across all modules. Follow platform conventions (iOS Human Interface Guidelines, Material Design).
- **Accessibility:** Large touch targets, readable fonts, high contrast. Support for elderly and less tech-savvy users.
- **Feedback & Transparency:** Loading indicators, success/error states, transaction receipts. Users should always know what is happening.

### 8.2 Key Screens & Wireframe Requirements

The following screens require wireframe and high-fidelity mockup design:

#### Onboarding Screens

- Splash screen and app intro (3-slide onboarding carousel)
- Registration choice screen (New Account vs. Activate Existing)
- Phone number entry + OTP verification
- eKYC: ID capture (front/back), selfie capture, data confirmation
- Account type selection
- Username & password creation
- First-time setup: PIN creation, biometric enrollment, T&C acceptance
- Success / welcome screen

#### Core Banking Screens

- Home / dashboard (account summary, quick actions, recent transactions)
- Account detail (balance, mini statement, actions)
- Full transaction history with search and filters
- Transfer flow (select type, enter details, confirm, receipt)
- Payment categories screen
- QR scanner and QR generator
- Bill payment flow (select biller, enter reference, confirm, receipt)
- Beneficiary management (list, add, edit)

#### Supporting Screens

- Login screen (username/password + biometric/PIN quick access)
- Settings screen
- Notification center
- Card management
- Exchange rates
- Branch/ATM locator (map view)
- Profile management
- Help & FAQ

### 8.3 Navigation Structure

The app uses a bottom navigation bar with 5 primary tabs:

- **Home:** Dashboard with account overview, quick actions, and recent activity
- **Transfer:** All transfer types (own account, other account, Bakong, NCS, scheduled)
- **QR Pay:** Central QR hub – scan to pay and generate QR (prominent center button)
- **Payments:** Bill payments by category, mobile top-up, loan repayment
- **More:** Settings, profile, card management, exchange rate, locator, support

### 8.4 Design Deliverables

- Low-fidelity wireframes for all screens (Figma/Sketch)
- High-fidelity mockups with design system components
- Interactive prototype for usability testing
- Design system documentation (colors, typography, spacing, components)
- Iconography set (outline style, consistent stroke width)
- Animation specifications for transitions and micro-interactions
- Khmer typography guidelines and font pairings

---

## 9. Release Strategy & MVP Prioritization

### 9.1 Phased Release Plan

The mobile banking application is delivered in three phases, with each phase building on the previous one. The MVP (Minimum Viable Product) corresponds to Phase 1.

| Phase | Focus | Key Features | Target Timeline |
|---|---|---|---|
| **Phase 1 (MVP)** | Core banking, onboarding, and essential transactions | Account opening, activation, login, balance inquiry, transfers (all rails), KHQR payments, utility bills, mobile top-up, core security, notifications | 4-6 months |
| **Phase 2** | Enhanced payments, card management, and support features | Internet/TV bills, governance, real estate, insurance, education payments, card management, scheduled payments, FAQ, ATM locator, in-app support | 3-4 months |
| **Phase 3** | Differentiation, personalization, and advanced features | Charity & donations, dark mode, marketplace, virtual card, advertising platform, advanced analytics | 2-3 months |

### 9.2 MVP Feature Summary (Phase 1)

The MVP includes all P0 (Critical) features and selected P1 (High) features required for a competitive launch:

- **Onboarding:** Digital account opening (ONB-02), activation (ONB-01), login (ONB-03, ONB-04, ONB-05), recovery (ONB-07)
- **Account Management:** Balance (ACC-01), mini statement (ACC-02), multiple accounts (ACC-06), transaction history (ACC-03)
- **Transfers:** All transfer types (TRF-01 to TRF-05), scheduled transfers (TRF-06)
- **Payments:** KHQR scan & pay (PAY-01, PAY-02), generate KHQR (PAY-03), utility bills (PAY-06), mobile top-up (PAY-04), loan repayment (PAY-12)
- **Security:** Full authentication suite (SEC-01 to SEC-07), certificate pinning (SEC-09)
- **Notifications:** Transaction alerts (NTF-01), security alerts (NTF-03)
- **Settings:** PIN/password change (SET-01, SET-02), language (SET-03)

### 9.3 Testing Strategy

- **Unit Testing:** Minimum 80% code coverage for business logic
- **Integration Testing:** All API endpoints tested with mock and live integrations
- **UAT (User Acceptance Testing):** Conducted with 20+ real users from each persona segment
- **Security Testing:** VAPT (Vulnerability Assessment and Penetration Testing) by external firm
- **Performance Testing:** Load testing simulating 10,000 concurrent users
- **Regression Testing:** Automated test suite for all critical user journeys

---

## 10. Success Metrics & KPIs

The following key performance indicators (KPIs) will be tracked to measure the success of the mobile banking application:

| Metric | Target (6 Months) | Target (12 Months) | Measurement Method |
|---|---|---|---|
| **Digital Onboarding Conversion Rate** | >50% | >65% | Registrations started vs. completed |
| **Monthly Active Users (MAU)** | 30% of eligible customers | 50% of eligible customers | Unique logins per month |
| **Transaction Volume (Mobile)** | 40% of retail transactions | 70% of retail transactions | Mobile vs. total transactions |
| **App Store Rating** | 4.3+ stars | 4.5+ stars | App Store / Play Store |
| **Average Transaction Time** | <45 seconds | <30 seconds | Analytics: start to receipt |
| **Transaction Failure Rate** | <1.0% | <0.5% | Failed / total transactions |
| **Customer Support Tickets** | <5% of MAU | <3% of MAU | Tickets per active user |
| **Session Duration (Avg)** | <3 minutes | <2.5 minutes | App analytics |
| **NPS (Net Promoter Score)** | >40 | >55 | In-app survey |
| **Security Incidents** | 0 critical | 0 critical | Security monitoring |

---

## 11. Risk Assessment & Mitigation

The following risks have been identified and must be actively managed throughout the project lifecycle:

| Risk ID | Risk Description | Likelihood | Impact | Mitigation Strategy |
|---|---|---|---|---|
| RSK-01 | CBS API instability or downtime affecting mobile app availability | Medium | High | Implement circuit breaker pattern, cached responses for read operations, graceful degradation with user-friendly error messages |
| RSK-02 | eKYC vendor SDK compatibility issues across device models | Medium | Medium | Early POC testing on 20+ device models, maintain fallback to manual KYC process, multi-vendor strategy |
| RSK-03 | Bakong API changes breaking integration | Low | High | Version pinning, regular sync with NBC on API roadmap, abstraction layer for Bakong integration |
| RSK-04 | Security breach or data leakage | Low | Critical | Defense-in-depth security, regular penetration testing, bug bounty program, incident response plan, security monitoring 24/7 |
| RSK-05 | Low user adoption due to poor UX or complex onboarding | Medium | High | Usability testing with target personas, A/B testing onboarding flows, analytics-driven iteration, in-app guidance |
| RSK-06 | Regulatory changes from NBC affecting digital banking requirements | Medium | Medium | Regular engagement with NBC, modular architecture for quick adaptation, compliance team review cycle |
| RSK-07 | Performance degradation during peak usage (salary days) | Medium | High | Load testing for 3x normal peak, auto-scaling infrastructure, CDN for static content, database read replicas |
| RSK-08 | Third-party biller API unreliability | High | Medium | SLA agreements with billers, retry mechanisms, alternative biller aggregators, cached biller data |
| RSK-09 | Scope creep delaying MVP launch | High | High | Strict scope governance, clear P0/P1/P2/P3 prioritization, regular backlog grooming, sprint demos with stakeholders |
| RSK-10 | Talent shortage for mobile development skills | Medium | Medium | Cross-training team, partnership with development vendors, detailed documentation, consider cross-platform framework |

---

## 12. Appendix

### 12.1 Glossary

| Term | Definition |
|---|---|
| **CBS** | Core Banking System – the central system managing bank accounts, transactions, and customer data |
| **KHQR** | Cambodia's standardized QR code payment system, based on EMV QR specification, mandated by NBC |
| **Bakong** | National Bank of Cambodia's blockchain-based payment system enabling interbank transfers and digital wallets |
| **NCS** | National Clearing System – Cambodia's clearing and settlement infrastructure for interbank transactions |
| **eKYC** | Electronic Know Your Customer – digital identity verification using document scanning and liveness detection |
| **NBC** | National Bank of Cambodia – the central bank and financial regulator |
| **OTP** | One-Time Password – a temporary code used for authentication, typically sent via SMS or email |
| **MFA** | Multi-Factor Authentication – security method requiring two or more verification factors |
| **PCI-DSS** | Payment Card Industry Data Security Standard – security standard for organizations handling card payments |
| **OWASP** | Open Web Application Security Project – a foundation producing security guidelines and tools |
| **EMV** | Europay, Mastercard, Visa – global standard for chip-based payment card and QR code transactions |
| **KHR** | Cambodian Riel – the national currency of Cambodia |
| **AML** | Anti-Money Laundering – regulations and processes to prevent money laundering |
| **RPO** | Recovery Point Objective – maximum acceptable data loss measured in time |
| **RTO** | Recovery Time Objective – maximum acceptable system downtime after a disaster |
| **JWT** | JSON Web Token – a compact token format for securely transmitting information between parties |
| **MVP** | Minimum Viable Product – the version with just enough features for early adopters |

### 12.2 References

- National Bank of Cambodia – Bakong System Documentation
- KHQR Standard Specification (EMV QR Code for Payment Systems)
- NBC Prakas on Mobile/Internet Banking Services
- OWASP Mobile Application Security Verification Standard (MASVS)
- PCI-DSS v4.0 Requirements and Security Assessment Procedures
- Apple Human Interface Guidelines – iOS Design
- Google Material Design Guidelines – Android Design
- ISO 20022 Financial Messaging Standard

### 12.3 Related Documents

The following companion documents should be developed alongside or after this PRD:

- **Technical Design Document (TDD)** – Detailed API specifications, database schema, and system design
- **UI/UX Design Specification** – Wireframes, mockups, and design system
- **Test Plan & Test Cases** – Comprehensive testing strategy and case documentation
- **Security Architecture Document** – Threat model, security controls, and compliance mapping
- **Integration Specification** – API contracts for CBS, Bakong, NCS, and third-party integrations
- **Operational Runbook** – Deployment procedures, monitoring, and incident response
- **User Guide & Training Materials** – End-user documentation and support agent training

---

*— End of Document —*
