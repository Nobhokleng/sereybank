import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../theme';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components';

interface DashboardScreenProps {
    onScan: () => void;
    onTransfer: () => void;
    onTopUp: () => void;
    onPay: () => void;
    onViewAccount?: () => void;
    onViewTransactions?: () => void;
    onShowQR?: () => void;
}

export const DashboardScreen = ({ onScan, onTransfer, onTopUp, onPay, onViewAccount, onViewTransactions, onShowQR }: DashboardScreenProps) => {
    const { theme } = useTheme();
    const [balanceVisible, setBalanceVisible] = useState(true);

    const quickActions = [
        {
            label: 'Transfer',
            icon: 'arrow-forward',
            color: 'rgba(96, 165, 250, 0.15)', // Blue 400 fade
            iconColor: '#60A5FA', // Blue 400
            action: onTransfer,
        },
        {
            label: 'Scan QR',
            icon: 'qr-code',
            color: theme.primaryFaded,
            iconColor: theme.primaryLight, // Use lighter primary for better contrast
            action: onScan,
        },
        {
            label: 'Bakong',
            icon: 'wallet',
            color: 'rgba(129, 140, 248, 0.15)', // Indigo 400 fade
            iconColor: '#818CF8', // Indigo 400
            action: onTransfer,
        },
        {
            label: 'Top Up',
            icon: 'phone-portrait',
            color: 'rgba(251, 146, 60, 0.15)', // Orange 400 fade
            iconColor: '#FB923C', // Orange 400
            action: onTopUp,
        },
    ];

    const transactions = [
        { title: 'KHQR Payment', subtitle: 'Brown Coffee', amount: -4.50, date: 'Today, 9:12 AM', icon: 'cafe', color: '#FFF' },
        { title: 'Bakong Transfer', subtitle: 'To Dara Sok', amount: -150.00, date: 'Today, 8:30 AM', icon: 'arrow-forward', color: '#FFF' },
        { title: 'Salary Received', subtitle: 'From ABC Co', amount: 1850.00, date: 'Yesterday', icon: 'cash', color: '#FFF' },
        { title: 'EDC Electricity', subtitle: 'Bill Payment', amount: -42.30, date: 'Jan 28', icon: 'flash', color: '#FFF' },
        { title: 'Cellcard Top-up', subtitle: 'Mobile Recharge', amount: -5.00, date: 'Jan 27', icon: 'phone-portrait', color: '#FFF' },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
                {/* Header Section */}
                {/* Header Section */}
                <View
                    style={{
                        padding: spacing.lg,
                        paddingTop: spacing['4xl'],
                    }}
                >
                    {/* Top Bar */}
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xl }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                            <View style={{
                                width: 42,
                                height: 42,
                                borderRadius: borderRadius.lg,
                                backgroundColor: 'rgba(255,255,255,0.15)',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}>
                                <Ionicons name="person" size={20} color="#FFFFFF" />
                            </View>
                            <View>
                                <Text style={{ fontSize: typography.fontSize.sm, color: 'rgba(255,255,255,0.7)' }}>Good morning</Text>
                                <Text style={{ fontSize: typography.fontSize.lg, fontWeight: typography.fontWeight.bold, color: '#FFFFFF' }}>Sokha Vann</Text>
                            </View>
                        </View>
                        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                            <TouchableOpacity
                                onPress={onShowQR}
                                style={{
                                    padding: spacing.sm,
                                    backgroundColor: 'rgba(255,255,255,0.15)',
                                    borderRadius: borderRadius.md,
                                }}
                            >
                                <Ionicons name="qr-code-outline" size={22} color="#FFFFFF" />
                            </TouchableOpacity>
                            <TouchableOpacity style={{
                                padding: spacing.sm,
                                backgroundColor: 'rgba(255,255,255,0.15)',
                                borderRadius: borderRadius.md,
                            }}>
                                <Ionicons name="notifications" size={22} color="#FFFFFF" />
                                <View style={{
                                    position: 'absolute',
                                    top: 8,
                                    right: 8,
                                    width: 8,
                                    height: 8,
                                    borderRadius: 4,
                                    backgroundColor: theme.accent,
                                }} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Balance Card */}
                    <LinearGradient
                        colors={[theme.headerGradientStart, theme.headerGradientEnd]}
                        style={{
                            borderRadius: borderRadius['2xl'],
                            padding: spacing.lg,
                            borderWidth: 1,
                            borderColor: 'rgba(255,255,255,0.12)',
                            shadowColor: theme.primary,
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 0.2,
                            shadowRadius: 8,
                            elevation: 4,
                        }}
                    >
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md }}>
                            <Text style={{ fontSize: typography.fontSize.sm, color: 'rgba(255,255,255,0.7)' }}>Total Balance</Text>
                            <TouchableOpacity onPress={() => setBalanceVisible(!balanceVisible)}>
                                <Ionicons name={balanceVisible ? "eye" : "eye-off"} size={20} color="rgba(255,255,255,0.7)" />
                            </TouchableOpacity>
                        </View>
                        <Text style={{ fontSize: typography.fontSize['6xl'], fontWeight: typography.fontWeight.extrabold, color: '#FFFFFF', marginBottom: 4 }}>
                            {balanceVisible ? '$12,458.50' : '••••••••'}
                        </Text>
                        <Text style={{ fontSize: typography.fontSize.sm, color: 'rgba(255,255,255,0.5)', marginBottom: spacing.lg }}>
                            {balanceVisible ? '៛50,820,375 KHR' : '•••••••• KHR'}
                        </Text>

                        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                            {[
                                { label: 'Savings •4821', value: '$8,458.50' },
                                { label: 'Current •7392', value: '$4,000.00' }
                            ].map((acc, i) => (
                                <TouchableOpacity
                                    key={i}
                                    onPress={onViewAccount}
                                    style={{
                                        flex: 1,
                                        backgroundColor: 'rgba(255,255,255,0.12)',
                                        borderRadius: borderRadius.md,
                                        padding: spacing.sm,
                                    }}
                                >
                                    <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', marginBottom: 2 }}>{acc.label}</Text>
                                    <Text style={{ fontSize: typography.fontSize.sm, fontWeight: typography.fontWeight.bold, color: '#FFFFFF' }}>
                                        {balanceVisible ? acc.value : '••••'}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </LinearGradient>
                </View>

                {/* Quick Actions */}
                <View style={{ padding: spacing.lg }}>
                    <Text style={{ fontSize: typography.fontSize.md, fontWeight: typography.fontWeight.bold, color: theme.text, marginBottom: spacing.base }}>
                        Quick Actions
                    </Text>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        {quickActions.map((action, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={action.action}
                                style={{
                                    alignItems: 'center',
                                    width: '23%',
                                    backgroundColor: theme.quickActionBg,
                                    paddingVertical: spacing.md,
                                    borderRadius: borderRadius.xl,
                                    shadowColor: theme.shadow,
                                    shadowOffset: { width: 0, height: 2 },
                                    shadowOpacity: 0.1,
                                    shadowRadius: 8,
                                    elevation: 2,
                                }}
                            >
                                <View style={{
                                    width: 44,
                                    height: 44,
                                    borderRadius: borderRadius.md,
                                    backgroundColor: action.color,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: spacing.xs,
                                }}>
                                    <Ionicons name={action.icon as any} size={22} color={action.iconColor} />
                                </View>
                                <Text style={{ fontSize: 11, fontWeight: typography.fontWeight.semibold, color: theme.text }}>
                                    {action.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Recent Transactions */}
                <View style={{ padding: spacing.lg, paddingTop: 0 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.base }}>
                        <Text style={{ fontSize: typography.fontSize.md, fontWeight: typography.fontWeight.bold, color: theme.text }}>
                            Recent Transactions
                        </Text>
                        <TouchableOpacity onPress={onViewTransactions}>
                            <Text style={{ fontSize: typography.fontSize.sm, fontWeight: typography.fontWeight.semibold, color: theme.primary }}>
                                See All
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {transactions.map((tx, index) => (
                        <View key={index} style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            paddingVertical: spacing.base,
                            borderBottomWidth: index < transactions.length - 1 ? 1 : 0,
                            borderBottomColor: theme.divider,
                        }}>
                            <View style={{
                                width: 44,
                                height: 44,
                                borderRadius: borderRadius.md,
                                backgroundColor: theme.tabBg,
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: spacing.md,
                            }}>
                                <Ionicons name={tx.icon as any} size={20} color={theme.textSecondary} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={{ fontSize: typography.fontSize.base, fontWeight: typography.fontWeight.semibold, color: theme.text }}>
                                    {tx.title}
                                </Text>
                                <Text style={{ fontSize: typography.fontSize.sm, color: theme.textSecondary }}>
                                    {tx.subtitle}
                                </Text>
                            </View>
                            <View style={{ alignItems: 'flex-end' }}>
                                <Text style={{
                                    fontSize: typography.fontSize.base,
                                    fontWeight: typography.fontWeight.bold,
                                    color: tx.amount > 0 ? theme.success : theme.text,
                                }}>
                                    {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                                </Text>
                                <Text style={{ fontSize: 11, color: theme.textLight }}>
                                    {tx.date}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};
