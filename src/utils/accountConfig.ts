// Account configuration - populate from secure backend API in production.
// Do NOT hardcode real personal information here.

export const ACCOUNT_PROFILE = {
    fullName: '',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    address: '',
    dateOfBirth: '',
    nationalId: '',
    customerSince: '',
} as const;

export const ACCOUNT_INFO = {
    type: 'Savings',
    number: '',
    shortNumber: '',
    display: 'Savings',
    displayCompact: 'Savings',
    khqrName: '',
} as const;

export const ACCOUNT_CARDHOLDER = '';
