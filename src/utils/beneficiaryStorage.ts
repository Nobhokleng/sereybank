import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Beneficiary {
    id: string;
    name: string;
    accountNumber: string;
    bankName: string;
    bankCode?: string;
    nickname?: string;
    type: 'own-bank' | 'other-bank' | 'bakong';
    createdAt: string;
}

const BENEFICIARIES_KEY = '@beneficiaries';

export const BeneficiaryStorage = {
    async getAll(): Promise<Beneficiary[]> {
        try {
            const data = await AsyncStorage.getItem(BENEFICIARIES_KEY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error loading beneficiaries:', error);
            return [];
        }
    },

    async save(beneficiary: Omit<Beneficiary, 'id' | 'createdAt'>): Promise<Beneficiary> {
        try {
            const beneficiaries = await this.getAll();
            const newBeneficiary: Beneficiary = {
                ...beneficiary,
                id: Date.now().toString(),
                createdAt: new Date().toISOString(),
            };
            beneficiaries.push(newBeneficiary);
            await AsyncStorage.setItem(BENEFICIARIES_KEY, JSON.stringify(beneficiaries));
            return newBeneficiary;
        } catch (error) {
            console.error('Error saving beneficiary:', error);
            throw error;
        }
    },

    async update(id: string, updates: Partial<Omit<Beneficiary, 'id' | 'createdAt'>>): Promise<void> {
        try {
            const beneficiaries = await this.getAll();
            const index = beneficiaries.findIndex(b => b.id === id);
            if (index !== -1) {
                beneficiaries[index] = { ...beneficiaries[index], ...updates };
                await AsyncStorage.setItem(BENEFICIARIES_KEY, JSON.stringify(beneficiaries));
            }
        } catch (error) {
            console.error('Error updating beneficiary:', error);
            throw error;
        }
    },

    async delete(id: string): Promise<void> {
        try {
            const beneficiaries = await this.getAll();
            const filtered = beneficiaries.filter(b => b.id !== id);
            await AsyncStorage.setItem(BENEFICIARIES_KEY, JSON.stringify(filtered));
        } catch (error) {
            console.error('Error deleting beneficiary:', error);
            throw error;
        }
    },

    async clear(): Promise<void> {
        try {
            await AsyncStorage.removeItem(BENEFICIARIES_KEY);
        } catch (error) {
            console.error('Error clearing beneficiaries:', error);
            throw error;
        }
    }
};
