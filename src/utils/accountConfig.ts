export const ACCOUNT_PROFILE = {
    fullName: 'Nob Hokleng',
    firstName: 'Nob',
    lastName: 'Hokleng',
    phone: '+855 12 998 877',
    email: 'nob.hokleng@gmail.com',
    address: 'St. 123, Sangkat Tonle Bassac, Khan Chamkarmon, Phnom Penh',
    dateOfBirth: 'January 15, 1990',
    nationalId: '********1234',
    customerSince: 'January 2024',
} as const;

export const ACCOUNT_INFO = {
    type: 'Savings',
    number: '001234567890',
    shortNumber: '4821',
    display: 'Savings \u2022\u2022 4821',
    displayCompact: 'Savings \u2022 4821',
    khqrName: 'NobHokleng',
} as const;

export const ACCOUNT_CARDHOLDER = ACCOUNT_PROFILE.fullName.toUpperCase();
