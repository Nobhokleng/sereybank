import AsyncStorage from '@react-native-async-storage/async-storage';

export type ScheduleFrequency = 'once' | 'daily' | 'weekly' | 'monthly';
export type ScheduleStatus = 'active' | 'paused' | 'completed' | 'cancelled';

export interface ScheduledTransfer {
    id: string;
    fromAccount: string;
    fromAccountName: string;
    toAccount: string;
    toAccountName: string;
    amount: number;
    currency: string;
    frequency: ScheduleFrequency;
    startDate: string;
    endDate?: string;
    nextExecutionDate: string;
    lastExecutionDate?: string;
    status: ScheduleStatus;
    transferType: 'own' | 'intra-bank' | 'bakong' | 'interbank';
    bankName?: string;
    note?: string;
    createdAt: string;
}

const SCHEDULED_TRANSFERS_KEY = '@scheduled_transfers';

export const ScheduledTransferStorage = {
    async getAll(): Promise<ScheduledTransfer[]> {
        try {
            const data = await AsyncStorage.getItem(SCHEDULED_TRANSFERS_KEY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error loading scheduled transfers:', error);
            return [];
        }
    },

    async getActive(): Promise<ScheduledTransfer[]> {
        try {
            const all = await this.getAll();
            return all.filter(st => st.status === 'active');
        } catch (error) {
            return [];
        }
    },

    async save(transfer: Omit<ScheduledTransfer, 'id' | 'createdAt' | 'status'>): Promise<ScheduledTransfer> {
        try {
            const transfers = await this.getAll();
            const newTransfer: ScheduledTransfer = {
                ...transfer,
                id: Date.now().toString(),
                createdAt: new Date().toISOString(),
                status: 'active',
            };
            transfers.push(newTransfer);
            await AsyncStorage.setItem(SCHEDULED_TRANSFERS_KEY, JSON.stringify(transfers));
            return newTransfer;
        } catch (error) {
            console.error('Error saving scheduled transfer:', error);
            throw error;
        }
    },

    async update(id: string, updates: Partial<Omit<ScheduledTransfer, 'id' | 'createdAt'>>): Promise<void> {
        try {
            const transfers = await this.getAll();
            const index = transfers.findIndex(t => t.id === id);
            if (index !== -1) {
                transfers[index] = { ...transfers[index], ...updates };
                await AsyncStorage.setItem(SCHEDULED_TRANSFERS_KEY, JSON.stringify(transfers));
            }
        } catch (error) {
            console.error('Error updating scheduled transfer:', error);
            throw error;
        }
    },

    async updateStatus(id: string, status: ScheduleStatus): Promise<void> {
        await this.update(id, { status });
    },

    async pause(id: string): Promise<void> {
        await this.updateStatus(id, 'paused');
    },

    async resume(id: string): Promise<void> {
        await this.updateStatus(id, 'active');
    },

    async cancel(id: string): Promise<void> {
        await this.updateStatus(id, 'cancelled');
    },

    async delete(id: string): Promise<void> {
        try {
            const transfers = await this.getAll();
            const filtered = transfers.filter(t => t.id !== id);
            await AsyncStorage.setItem(SCHEDULED_TRANSFERS_KEY, JSON.stringify(filtered));
        } catch (error) {
            console.error('Error deleting scheduled transfer:', error);
            throw error;
        }
    },

    async clear(): Promise<void> {
        try {
            await AsyncStorage.removeItem(SCHEDULED_TRANSFERS_KEY);
        } catch (error) {
            console.error('Error clearing scheduled transfers:', error);
            throw error;
        }
    },

    // Utility to calculate next execution date
    calculateNextExecutionDate(currentDate: Date, frequency: ScheduleFrequency): Date {
        const next = new Date(currentDate);
        switch (frequency) {
            case 'daily':
                next.setDate(next.getDate() + 1);
                break;
            case 'weekly':
                next.setDate(next.getDate() + 7);
                break;
            case 'monthly':
                next.setMonth(next.getMonth() + 1);
                break;
            default:
                // 'once' - no next date
                break;
        }
        return next;
    },

    // Seed mock data
    async seedMockData(): Promise<void> {
        const mockTransfers: ScheduledTransfer[] = [
            {
                id: 'st-001',
                fromAccount: '001234567890',
                fromAccountName: 'Savings Account',
                toAccount: '001234567891',
                toAccountName: 'Current Account',
                amount: 500.00,
                currency: 'USD',
                frequency: 'monthly',
                startDate: '2026-02-01',
                nextExecutionDate: '2026-03-01',
                lastExecutionDate: '2026-02-01',
                status: 'active',
                transferType: 'own',
                note: 'Monthly savings transfer',
                createdAt: '2026-01-15T10:00:00Z',
            },
            {
                id: 'st-002',
                fromAccount: '001234567890',
                fromAccountName: 'Savings Account',
                toAccount: '+855123456789',
                toAccountName: 'Mom',
                amount: 200.00,
                currency: 'USD',
                frequency: 'weekly',
                startDate: '2026-01-15',
                nextExecutionDate: '2026-02-08',
                lastExecutionDate: '2026-02-01',
                status: 'active',
                transferType: 'bakong',
                note: 'Weekly allowance',
                createdAt: '2026-01-10T10:00:00Z',
            },
        ];

        await AsyncStorage.setItem(SCHEDULED_TRANSFERS_KEY, JSON.stringify(mockTransfers));
    },
};
