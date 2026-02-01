import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../theme';
import { Header } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface AccountDetailsScreenProps {
    onBack: () => void;
}

export const AccountDetailsScreen = ({ onBack }: AccountDetailsScreenProps) => {
    const { theme } = useTheme();

    const accountInfo = {
        accountNumber: '001234567890',
        type: 'Savings Account',
        status: 'Active',
        availableBalance: 8458.50,
        ledgerBalance: 8458.50,
        currency: 'USD',
        openingDate: 'January 15, 2024',
        branchCode: 'PHN001',
        branchName: 'Phnom Penh - Central Branch',
    };

    const recentTransactions = [
        { id: 1, date: '2026-02-01', description: 'Salary Deposit', amount: 1500.00, type: 'credit' },
        { id: 2, date: '2026-01-31', description: 'KHQR Payment - Coffee Shop', amount: -5.50, type: 'debit' },
        { id: 3, date: '2026-01-30', description: 'Transfer to Savings', amount: -200.00, type: 'debit' },
        { id: 4, date: '2026-01-29', description: 'Bill Payment - EDC', amount: -42.30, type: 'debit' },
        { id: 5, date: '2026-01-28', description: 'Mobile Top-up', amount: -10.00, type: 'debit' },
    ];

    const InfoRow = ({ label, value, icon }: { label: string; value: string; icon?: string }) => (
        <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: spacing.base,
            borderBottomWidth: 1,
            borderBottomColor: theme.divider,
        }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                {icon && <Ionicons name={icon as any} size={20} color={theme.textSecondary} />}
                <Text style={{
                    fontSize: typography.fontSize.sm,
                    color: theme.textSecondary,
                }}>
                    {label}
                </Text>
            </View>
            <Text style={{
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.semibold,
                color: theme.text,
                textAlign: 'right',
                flex: 1,
                marginLeft: spacing.md,
            }}>
                {value}
            </Text>
        </View>
    );

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Account Details" onBack={onBack} />

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ padding: spacing.lg }}
            >
                {/* Account Balance Card */}
                <LinearGradient
                    colors={[theme.headerGradientStart, theme.headerGradientEnd]}
                    style={{
                        borderRadius: borderRadius.xl,
                        padding: spacing.xl,
                        marginBottom: spacing.lg,
                        shadowColor: theme.primary,
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.2,
                        shadowRadius: 8,
                        elevation: 4,
                    }}
                >
                    <Text style={{
                        fontSize: typography.fontSize.sm,
                        color: 'rgba(255,255,255,0.7)',
                        marginBottom: spacing.xs,
                    }}>
                        Available Balance
                    </Text>
                    <Text style={{
                        fontSize: typography.fontSize['4xl'],
                        fontWeight: typography.fontWeight.extrabold,
                        color: '#FFFFFF',
                        marginBottom: spacing.sm,
                    }}>
                        ${accountInfo.availableBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </Text>
                    <Text style={{
                        fontSize: typography.fontSize.sm,
                        color: 'rgba(255,255,255,0.6)',
                    }}>
                        ≈ ៛{(accountInfo.availableBalance * 4080).toLocaleString()} KHR
                    </Text>
                </LinearGradient>

                {/* Account Information Card */}
                <View style={{
                    backgroundColor: theme.card,
                    borderRadius: borderRadius.xl,
                    padding: spacing.base,
                    marginBottom: spacing.lg,
                    shadowColor: theme.shadow,
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                    elevation: 2,
                }}>
                    <Text style={{
                        fontSize: typography.fontSize.lg,
                        fontWeight: typography.fontWeight.bold,
                        color: theme.text,
                        marginBottom: spacing.base,
                        paddingHorizontal: spacing.sm,
                    }}>
                        Account Information
                    </Text>

                    <View style={{ paddingHorizontal: spacing.sm }}>
                        <InfoRow icon="card-outline" label="Account Number" value={accountInfo.accountNumber} />
                        <InfoRow icon="wallet-outline" label="Account Type" value={accountInfo.type} />
                        <InfoRow icon="checkmark-circle-outline" label="Status" value={accountInfo.status} />
                        <InfoRow icon="cash-outline" label="Currency" value={accountInfo.currency} />
                        <InfoRow icon="calendar-outline" label="Opening Date" value={accountInfo.openingDate} />
                        <InfoRow icon="business-outline" label="Branch" value={accountInfo.branchName} />
                        <InfoRow icon="qr-code-outline" label="Branch Code" value={accountInfo.branchCode} />
                    </View>
                </View>

                {/* Balance Details Card */}
                <View style={{
                    backgroundColor: theme.card,
                    borderRadius: borderRadius.xl,
                    padding: spacing.base,
                    marginBottom: spacing.lg,
                    shadowColor: theme.shadow,
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                    elevation: 2,
                }}>
                    <Text style={{
                        fontSize: typography.fontSize.lg,
                        fontWeight: typography.fontWeight.bold,
                        color: theme.text,
                        marginBottom: spacing.base,
                        paddingHorizontal: spacing.sm,
                    }}>
                        Balance Details
                    </Text>

                    <View style={{ paddingHorizontal: spacing.sm }}>
                        <InfoRow label="Available Balance" value={`$${accountInfo.availableBalance.toFixed(2)}`} />
                        <InfoRow label="Ledger Balance" value={`$${accountInfo.ledgerBalance.toFixed(2)}`} />
                        <InfoRow label="Hold Amount" value="$0.00" />
                    </View>
                </View>

                {/* Recent Transactions */}
                <View style={{
                    backgroundColor: theme.card,
                    borderRadius: borderRadius.xl,
                    padding: spacing.base,
                    shadowColor: theme.shadow,
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                    elevation: 2,
                }}>
                    <View style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: spacing.base,
                        paddingHorizontal: spacing.sm,
                    }}>
                        <Text style={{
                            fontSize: typography.fontSize.lg,
                            fontWeight: typography.fontWeight.bold,
                            color: theme.text,
                        }}>
                            Recent Transactions
                        </Text>
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            color: theme.primary,
                            fontWeight: typography.fontWeight.semibold,
                        }}>
                            View All
                        </Text>
                    </View>

                    {recentTransactions.map((txn, index) => (
                        <View
                            key={txn.id}
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                paddingVertical: spacing.md,
                                paddingHorizontal: spacing.sm,
                                borderBottomWidth: index < recentTransactions.length - 1 ? 1 : 0,
                                borderBottomColor: theme.divider,
                            }}
                        >
                            <View style={{ flex: 1 }}>
                                <Text style={{
                                    fontSize: typography.fontSize.base,
                                    fontWeight: typography.fontWeight.semibold,
                                    color: theme.text,
                                    marginBottom: 2,
                                }}>
                                    {txn.description}
                                </Text>
                                <Text style={{
                                    fontSize: typography.fontSize.sm,
                                    color: theme.textSecondary,
                                }}>
                                    {txn.date}
                                </Text>
                            </View>
                            <Text style={{
                                fontSize: typography.fontSize.base,
                                fontWeight: typography.fontWeight.bold,
                                color: txn.type === 'credit' ? theme.success : theme.text,
                            }}>
                                {txn.type === 'credit' ? '+' : ''}{txn.amount > 0 ? txn.amount.toFixed(2) : txn.amount.toFixed(2).replace('-', '-$')}
                            </Text>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};
