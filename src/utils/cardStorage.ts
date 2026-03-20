import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { ACCOUNT_CARDHOLDER, ACCOUNT_INFO } from './accountConfig';

export interface Card {
    id: string;
    cardNumber: string; // Last 4 digits only
    fullCardNumber: string; // Masked full number
    cardType: 'debit' | 'credit';
    cardNetwork: 'VISA' | 'Mastercard' | 'UnionPay';
    expiryDate: string;
    cardholderName: string;
    status: 'active' | 'blocked' | 'expired';
    isVirtual: boolean;
    linkedAccountNumber: string;
}

export interface CardTransaction {
    id: string;
    cardId: string;
    date: string;
    merchant: string;
    amount: number;
    currency: string;
    type: 'purchase' | 'withdrawal' | 'refund';
    status: 'completed' | 'pending' | 'declined';
}

const CARDS_KEY = '@cards';
const CARD_STATUS_KEY = '@card_status_';
const CARD_PIN_KEY = '@card_pin_';

export const CardStorage = {
    // Get all cards
    async getAll(): Promise<Card[]> {
        try {
            const data = await AsyncStorage.getItem(CARDS_KEY);
            if (data) {
                return JSON.parse(data);
            }
            // Return mock cards if empty
            return this.getMockCards();
        } catch (error) {
            console.error('Error loading cards:', error);
            return this.getMockCards();
        }
    },

    // Get mock cards for demo
    getMockCards(): Card[] {
        return [
            {
                id: 'card-001',
                cardNumber: '4532',
                fullCardNumber: '**** **** **** 4532',
                cardType: 'debit',
                cardNetwork: 'VISA',
                expiryDate: '12/28',
                cardholderName: ACCOUNT_CARDHOLDER,
                status: 'active',
                isVirtual: false,
                linkedAccountNumber: ACCOUNT_INFO.number,
            },
        ];
    },

    // Get card status
    async getCardStatus(cardId: string): Promise<'active' | 'blocked'> {
        try {
            const status = await AsyncStorage.getItem(CARD_STATUS_KEY + cardId);
            return (status as 'active' | 'blocked') || 'active';
        } catch (error) {
            return 'active';
        }
    },

    // Get card PIN
    async getCardPin(cardId: string): Promise<string | null> {
        try {
            return await SecureStore.getItemAsync(CARD_PIN_KEY + cardId);
        } catch (error) {
            console.error('Error reading card PIN:', error);
            return null;
        }
    },

    // Set card PIN
    async setCardPin(cardId: string, pin: string): Promise<void> {
        try {
            await SecureStore.setItemAsync(CARD_PIN_KEY + cardId, pin);
        } catch (error) {
            console.error('Error setting card PIN:', error);
            throw error;
        }
    },

    // Toggle card freeze status
    async toggleCardStatus(cardId: string): Promise<'active' | 'blocked'> {
        try {
            const currentStatus = await this.getCardStatus(cardId);
            const newStatus = currentStatus === 'active' ? 'blocked' : 'active';
            await AsyncStorage.setItem(CARD_STATUS_KEY + cardId, newStatus);
            return newStatus;
        } catch (error) {
            console.error('Error toggling card status:', error);
            throw error;
        }
    },

    // Get card transactions
    async getTransactions(cardId: string): Promise<CardTransaction[]> {
        // Mock transaction data
        return [
            {
                id: 'ctx-001',
                cardId,
                date: '2026-02-01',
                merchant: 'Brown Coffee',
                amount: -5.50,
                currency: 'USD',
                type: 'purchase',
                status: 'completed',
            },
            {
                id: 'ctx-002',
                cardId,
                date: '2026-01-31',
                merchant: 'Lucky Supermarket',
                amount: -45.75,
                currency: 'USD',
                type: 'purchase',
                status: 'completed',
            },
            {
                id: 'ctx-003',
                cardId,
                date: '2026-01-30',
                merchant: 'ATM Withdrawal',
                amount: -100.00,
                currency: 'USD',
                type: 'withdrawal',
                status: 'completed',
            },
            {
                id: 'ctx-004',
                cardId,
                date: '2026-01-29',
                merchant: 'Amazon Online',
                amount: -28.50,
                currency: 'USD',
                type: 'purchase',
                status: 'completed',
            },
            {
                id: 'ctx-005',
                cardId,
                date: '2026-01-28',
                merchant: 'Restaurant',
                amount: -32.00,
                currency: 'USD',
                type: 'purchase',
                status: 'completed',
            },
            {
                id: 'ctx-006',
                cardId,
                date: '2026-01-27',
                merchant: 'Gas Station',
                amount: -40.00,
                currency: 'USD',
                type: 'purchase',
                status: 'completed',
            },
            {
                id: 'ctx-007',
                cardId,
                date: '2026-01-26',
                merchant: 'Refund - Online Store',
                amount: 15.00,
                currency: 'USD',
                type: 'refund',
                status: 'completed',
            },
        ];
    },
};
