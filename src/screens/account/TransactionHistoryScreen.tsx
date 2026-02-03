import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useTheme } from '../../theme';
import { Header } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface TransactionHistoryScreenProps {
    onBack: () => void;
}

type TransactionType = 'all' | 'credit' | 'debit';

interface Transaction {
    id: string;
    date: string;
    description: string;
    amount: number;
    type: 'credit' | 'debit';
    runningBalance: number;
    category: string;
}

export const TransactionHistoryScreen = ({ onBack }: TransactionHistoryScreenProps) => {
    const { theme } = useTheme();
    const [filterType, setFilterType] = useState<TransactionType>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [dateRange, setDateRange] = useState('last30');

    const allTransactions: Transaction[] = [
        { id: 'TXN001', date: '2026-02-01', description: 'Salary - ABC Company', amount: 1500.00, type: 'credit', runningBalance: 8458.50, category: 'Salary' },
        { id: 'TXN002', date: '2026-01-31', description: 'KHQR Payment - Brown Coffee', amount: -5.50, type: 'debit', runningBalance: 6958.50, category: 'Food & Dining' },
        { id: 'TXN003', date: '2026-01-30', description: 'Transfer to Current Account', amount: -200.00, type: 'debit', runningBalance: 6964.00, category: 'Transfer' },
        { id: 'TXN004', date: '2026-01-29', description: 'Bill Payment - EDC Electricity', amount: -42.30, type: 'debit', runningBalance: 7164.00, category: 'Utilities' },
        { id: 'TXN005', date: '2026-01-28', description: 'Mobile Top-up - Smart', amount: -10.00, type: 'debit', runningBalance: 7206.30, category: 'Mobile' },
        { id: 'TXN006', date: '2026-01-27', description: 'ATM Withdrawal', amount: -100.00, type: 'debit', runningBalance: 7216.30, category: 'Cash' },
        { id: 'TXN007', date: '2026-01-26', description: 'KHQR Payment - Lucky Supermarket', amount: -45.75, type: 'debit', runningBalance: 7316.30, category: 'Shopping' },
        { id: 'TXN008', date: '2026-01-25', description: 'Online Transfer Received', amount: 250.00, type: 'credit', runningBalance: 7362.05, category: 'Transfer' },
        { id: 'TXN009', date: '2026-01-24', description: 'Bill Payment - Water Supply', amount: -15.00, type: 'debit', runningBalance: 7112.05, category: 'Utilities' },
        { id: 'TXN010', date: '2026-01-23', description: 'KHQR Payment - Pharmacy', amount: -28.50, type: 'debit', runningBalance: 7127.05, category: 'Healthcare' },
        { id: 'TXN011', date: '2026-01-22', description: 'Interest Credit', amount: 12.35, type: 'credit', runningBalance: 7155.55, category: 'Interest' },
        { id: 'TXN012', date: '2026-01-21', description: 'KHQR Payment - Restaurant', amount: -32.00, type: 'debit', runningBalance: 7143.20, category: 'Food & Dining' },
        { id: 'TXN013', date: '2026-01-20', description: 'Mobile Top-up - Cellcard', amount: -20.00, type: 'debit', runningBalance: 7175.20, category: 'Mobile' },
        { id: 'TXN014', date: '2026-01-19', description: 'Transfer from Savings', amount: 500.00, type: 'credit', runningBalance: 7195.20, category: 'Transfer' },
        { id: 'TXN015', date: '2026-01-18', description: 'Bill Payment - Internet', amount: -35.00, type: 'debit', runningBalance: 6695.20, category: 'Utilities' },
    ];

    const filteredTransactions = allTransactions.filter(txn => {
        // Filter by type
        if (filterType !== 'all' && txn.type !== filterType) return false;

        // Filter by search query
        if (searchQuery && !txn.description.toLowerCase().includes(searchQuery.toLowerCase())) {
            return false;
        }

        return true;
    });

    const FilterButton = ({ label, value, isActive }: { label: string; value: TransactionType; isActive: boolean }) => (
        <TouchableOpacity
            onPress={() => setFilterType(value)}
            style={{
                paddingVertical: spacing.sm,
                paddingHorizontal: spacing.base,
                borderRadius: borderRadius.md,
                backgroundColor: isActive ? theme.primaryFaded : theme.cardAlt,
                borderWidth: 1.5,
                borderColor: isActive ? theme.primary : theme.border,
            }}
        >
            <Text style={{
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.semibold,
                color: isActive ? theme.primary : theme.text,
            }}>
                {label}
            </Text>
        </TouchableOpacity>
    );

    const getCategoryIcon = (category: string): string => {
        switch (category) {
            case 'Salary': return 'cash-outline';
            case 'Food & Dining': return 'restaurant-outline';
            case 'Transfer': return 'swap-horizontal-outline';
            case 'Utilities': return 'flash-outline';
            case 'Mobile': return 'phone-portrait-outline';
            case 'Cash': return 'wallet-outline';
            case 'Shopping': return 'cart-outline';
            case 'Healthcare': return 'medkit-outline';
            case 'Interest': return 'trending-up-outline';
            default: return 'ellipse-outline';
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Transaction History" onBack={onBack} />

            <View style={{ padding: spacing.lg, gap: spacing.md }}>
                {/* Search Bar */}
                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: theme.inputBg,
                    borderRadius: borderRadius.md,
                    borderWidth: 1.5,
                    borderColor: theme.inputBorder,
                    paddingHorizontal: spacing.md,
                }}>
                    <Ionicons name="search" size={20} color={theme.textSecondary} />
                    <TextInput
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        placeholder="Search transactions..."
                        placeholderTextColor={theme.textLight}
                        style={{
                            flex: 1,
                            paddingVertical: spacing.md,
                            paddingHorizontal: spacing.sm,
                            fontSize: typography.fontSize.base,
                            color: theme.text,
                        }}
                    />
                    {searchQuery ? (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <Ionicons name="close-circle" size={20} color={theme.textSecondary} />
                        </TouchableOpacity>
                    ) : null}
                </View>

                {/* Date Range Filter */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }}>
                    <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                        <TouchableOpacity
                            onPress={() => setDateRange('last7')}
                            style={{
                                paddingVertical: spacing.sm,
                                paddingHorizontal: spacing.base,
                                borderRadius: borderRadius.md,
                                backgroundColor: dateRange === 'last7' ? theme.primaryFaded : theme.cardAlt,
                                borderWidth: 1.5,
                                borderColor: dateRange === 'last7' ? theme.primary : theme.border,
                            }}
                        >
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                fontWeight: typography.fontWeight.semibold,
                                color: dateRange === 'last7' ? theme.primary : theme.text,
                            }}>
                                Last 7 Days
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setDateRange('last30')}
                            style={{
                                paddingVertical: spacing.sm,
                                paddingHorizontal: spacing.base,
                                borderRadius: borderRadius.md,
                                backgroundColor: dateRange === 'last30' ? theme.primaryFaded : theme.cardAlt,
                                borderWidth: 1.5,
                                borderColor: dateRange === 'last30' ? theme.primary : theme.border,
                            }}
                        >
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                fontWeight: typography.fontWeight.semibold,
                                color: dateRange === 'last30' ? theme.primary : theme.text,
                            }}>
                                Last 30 Days
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setDateRange('last90')}
                            style={{
                                paddingVertical: spacing.sm,
                                paddingHorizontal: spacing.base,
                                borderRadius: borderRadius.md,
                                backgroundColor: dateRange === 'last90' ? theme.primaryFaded : theme.cardAlt,
                                borderWidth: 1.5,
                                borderColor: dateRange === 'last90' ? theme.primary : theme.border,
                            }}
                        >
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                fontWeight: typography.fontWeight.semibold,
                                color: dateRange === 'last90' ? theme.primary : theme.text,
                            }}>
                                Last 90 Days
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>

                {/* Transaction Type Filter */}
                <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                    <FilterButton label="All" value="all" isActive={filterType === 'all'} />
                    <FilterButton label="Credit" value="credit" isActive={filterType === 'credit'} />
                    <FilterButton label="Debit" value="debit" isActive={filterType === 'debit'} />
                </View>

                {/* Results Count */}
                <Text style={{
                    fontSize: typography.fontSize.sm,
                    color: theme.textSecondary,
                }}>
                    Showing {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''}
                </Text>
            </View>

            {/* Transaction List */}
            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xl }}
            >
                {filteredTransactions.map((txn, index) => (
                    <TouchableOpacity
                        key={txn.id}
                        style={{
                            backgroundColor: theme.featuredCardBg,
                            borderRadius: borderRadius.lg,
                            padding: spacing.base,
                            marginBottom: spacing.sm,
                            borderWidth: 1.5,
                            borderColor: theme.featuredCardBorder,
                            shadowColor: theme.featuredCardShadow,
                            shadowOffset: { width: 0, height: 6 },
                            shadowOpacity: 0.25,
                            shadowRadius: 12,
                            elevation: 6,
                        }}
                    >
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                            {/* Icon */}
                            <View style={{
                                width: 44,
                                height: 44,
                                borderRadius: borderRadius.md,
                                backgroundColor: txn.type === 'credit' ? theme.successLight : theme.featuredCardIconBg,
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}>
                                <Ionicons
                                    name={getCategoryIcon(txn.category)}
                                    size={24}
                                    color={txn.type === 'credit' ? theme.success : theme.featuredCardIconColor}
                                />
                            </View>

                            {/* Transaction Info */}
                            <View style={{ flex: 1 }}>
                                <Text style={{
                                    fontSize: typography.fontSize.base,
                                    fontWeight: typography.fontWeight.semibold,
                                    color: theme.featuredCardTitle,
                                    marginBottom: 2,
                                }}>
                                    {txn.description}
                                </Text>
                                <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
                                    <Text style={{
                                        fontSize: typography.fontSize.sm,
                                        color: theme.featuredCardSubtitle,
                                    }}>
                                        {txn.date}
                                    </Text>
                                    <Text style={{
                                        fontSize: typography.fontSize.xs,
                                        color: theme.featuredCardSubtitle,
                                    }}>
                                        •
                                    </Text>
                                    <Text style={{
                                        fontSize: typography.fontSize.xs,
                                        color: theme.featuredCardSubtitle,
                                    }}>
                                        {txn.id}
                                    </Text>
                                </View>
                            </View>

                            {/* Amount */}
                            <View style={{ alignItems: 'flex-end' }}>
                                <Text style={{
                                    fontSize: typography.fontSize.lg,
                                    fontWeight: typography.fontWeight.bold,
                                    color: txn.type === 'credit' ? theme.success : theme.featuredCardTitle,
                                    marginBottom: 2,
                                }}>
                                    {txn.type === 'credit' ? '+' : '-'}${Math.abs(txn.amount).toFixed(2)}
                                </Text>
                                <Text style={{
                                    fontSize: typography.fontSize.xs,
                                    color: theme.featuredCardSubtitle,
                                }}>
                                    Bal: ${txn.runningBalance.toFixed(2)}
                                </Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}

                {filteredTransactions.length === 0 && (
                    <View style={{
                        alignItems: 'center',
                        paddingVertical: spacing['4xl'],
                    }}>
                        <Ionicons name="receipt-outline" size={64} color={theme.textLight} />
                        <Text style={{
                            fontSize: typography.fontSize.lg,
                            fontWeight: typography.fontWeight.semibold,
                            color: theme.textSecondary,
                            marginTop: spacing.md,
                        }}>
                            No transactions found
                        </Text>
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            color: theme.textLight,
                            marginTop: spacing.xs,
                            textAlign: 'center',
                        }}>
                            Try adjusting your filters or search query
                        </Text>
                    </View>
                )}
            </ScrollView>
        </View>
    );
};
