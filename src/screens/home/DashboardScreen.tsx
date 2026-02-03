import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../theme';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components';
import { useNotifications } from '../../contexts/NotificationContext';
import { ACCOUNT_PROFILE } from '../../utils/accountConfig';

interface DashboardScreenProps {
    onScan: () => void;
    onTransfer: () => void;
    onTopUp: () => void;
    onPay: () => void;
    onManageCard?: () => void;
    onViewAccount?: () => void;
    onViewTransactions?: () => void;
    onShowQR?: () => void;
    onViewProfile?: () => void;
    onNotifications?: () => void;
}

export const DashboardScreen = ({ onScan, onTransfer, onTopUp, onPay, onManageCard, onViewAccount, onViewTransactions, onShowQR, onViewProfile, onNotifications }: DashboardScreenProps) => {
    const { theme } = useTheme();
    const { unreadCount, refreshNotifications } = useNotifications();
    const [balanceVisible, setBalanceVisible] = useState(true);

    useEffect(() => {
        refreshNotifications();
    }, []);

    const quickActions = [
        {
            label: 'Account',
            icon: 'wallet',
            color: theme.primaryFaded,
            iconColor: theme.primaryLight,
            action: onViewAccount || (() => { }),
        },
        {
            label: 'Transfer',
            icon: 'swap-horizontal',
            color: theme.primaryFaded,
            iconColor: theme.primaryLight,
            action: onTransfer,
        },
        {
            label: 'Card',
            icon: 'card',
            color: theme.primaryFaded,
            iconColor: theme.primaryLight,
            action: onManageCard || (() => { }),
        },
        {
            label: 'Payment',
            icon: 'logo-usd',
            color: theme.primaryFaded,
            iconColor: theme.primaryLight,
            action: onPay,
        },
        {
            label: 'Serey Scan',
            icon: 'qr-code-outline',
            color: theme.primaryFaded,
            iconColor: theme.primaryLight,
            action: onScan,
        },
        {
            label: 'Loan',
            icon: 'cash',
            color: theme.primaryFaded,
            iconColor: theme.primaryLight,
            action: () => { },
        },
        {
            label: 'Deposits',
            icon: 'trending-up',
            color: theme.primaryFaded,
            iconColor: theme.primaryLight,
            action: () => { },
        },
    ];

    const favorites = [
        { name: 'Dara Sok', initials: 'DS', color: '#10B981' },
        { name: 'Sophea Chan', initials: 'SC', color: '#3B82F6' },
        { name: 'Pisey Lim', initials: 'PL', color: '#F59E0B' },
        { name: 'Vanna Keo', initials: 'VK', color: '#EF4444' },
        { name: 'Bopha Rath', initials: 'BR', color: '#8B5CF6' },
    ];

    const services = [
        { label: 'Mini Apps', icon: 'apps', gradient: ['#2A5575', '#1E4A66'] },
        { label: 'Gift Zone', icon: 'gift', gradient: ['#3A6585', '#2A5575'] },
        { label: 'Government', icon: 'shield-checkmark', gradient: ['#2E5A7A', '#235270'] },
        { label: 'Utilities', icon: 'water', gradient: ['#326080', '#27536F'] },
        { label: 'Insurance', icon: 'umbrella', gradient: ['#2B5878', '#204B68'] },
    ];

    const promotions = [
        {
            title: 'Summer Cashback',
            subtitle: 'Get up to 20% cashback on all payments',
            gradient: ['#3A6A8A', '#2A5575'],
            icon: 'cash-outline'
        },
        {
            title: 'Refer & Earn',
            subtitle: 'Invite friends and earn $10 for each referral',
            gradient: ['#2E5E7E', '#1E4A66'],
            icon: 'people-outline'
        },
        {
            title: 'Travel Deals',
            subtitle: 'Book flights and hotels with 15% discount',
            gradient: ['#356888', '#255573'],
            icon: 'airplane-outline'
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
                        <TouchableOpacity
                            onPress={onViewProfile}
                            style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}
                        >
                            <Image
                                source={require('../../../assets/profile.png')}
                                style={{
                                    width: 42,
                                    height: 42,
                                    borderRadius: 21,
                                }}
                            />
                            <View>
                                <Text style={{ fontSize: typography.fontSize.sm, color: 'rgba(255,255,255,0.7)' }}>Good morning</Text>
                                <Text style={{ fontSize: typography.fontSize.lg, fontWeight: typography.fontWeight.bold, color: '#FFFFFF' }}>{ACCOUNT_PROFILE.fullName}</Text>
                            </View>
                        </TouchableOpacity>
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
                            <TouchableOpacity
                                onPress={onNotifications}
                                style={{
                                    padding: spacing.sm,
                                    backgroundColor: 'rgba(255,255,255,0.15)',
                                    borderRadius: borderRadius.md,
                                    position: 'relative',
                                }}
                            >
                                <Ionicons name="notifications-outline" size={22} color="#FFFFFF" />
                                {unreadCount > 0 && (
                                    <View style={{
                                        position: 'absolute',
                                        top: 6,
                                        right: 6,
                                        backgroundColor: theme.accent,
                                        borderRadius: 10,
                                        minWidth: 18,
                                        height: 18,
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        paddingHorizontal: 5,
                                        borderWidth: 2,
                                        borderColor: '#FFFFFF',
                                        shadowColor: theme.accent,
                                        shadowOffset: { width: 0, height: 2 },
                                        shadowOpacity: 0.5,
                                        shadowRadius: 4,
                                        elevation: 3,
                                    }}>
                                        <Text style={{
                                            fontSize: 10,
                                            fontWeight: typography.fontWeight.bold,
                                            color: '#FFFFFF',
                                        }}>
                                            {unreadCount > 9 ? '9+' : unreadCount}
                                        </Text>
                                    </View>
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Balance Card */}
                    <View
                        style={{
                            backgroundColor: '#13324F',
                            borderRadius: borderRadius['2xl'],
                            padding: spacing.xl,
                            borderWidth: 1.5,
                            borderColor: 'rgba(255,255,255,0.15)',
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 8 },
                            shadowOpacity: 0.25,
                            shadowRadius: 16,
                            elevation: 8,
                        }}
                    >
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            {/* Left: Balance Info */}
                            <View style={{ flex: 1, marginRight: spacing.xl }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm }}>
                                    <Text style={{ fontSize: typography.fontSize.sm, color: 'rgba(255,255,255,0.7)', letterSpacing: 0.3 }}>Total Balances</Text>
                                    <TouchableOpacity
                                        onPress={() => setBalanceVisible(!balanceVisible)}
                                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                    >
                                        <Ionicons name={balanceVisible ? "eye" : "eye-off"} size={18} color="rgba(255,255,255,0.6)" />
                                    </TouchableOpacity>
                                </View>
                                <Text style={{ fontSize: typography.fontSize['4xl'], fontWeight: typography.fontWeight.extrabold, color: '#FFFFFF', marginBottom: 6, letterSpacing: -0.5 }}>
                                    {balanceVisible ? '$12,458.50' : '••••••••'}
                                </Text>
                                <Text style={{ fontSize: typography.fontSize.sm, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.2 }}>
                                    {balanceVisible ? '៛50,820,375 KHR' : '•••••••• KHR'}
                                </Text>
                            </View>

                            {/* Right: Wallet Circle */}
                            <View style={{ alignItems: 'center' }}>
                                <View style={{
                                    width: 88,
                                    height: 88,
                                    borderRadius: 44,
                                    borderWidth: 2.5,
                                    borderColor: theme.primary,
                                    backgroundColor: 'rgba(45,111,84,0.15)',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: spacing.xs,
                                    shadowColor: theme.primary,
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.3,
                                    shadowRadius: 8,
                                }}>
                                    <Ionicons name="wallet-outline" size={38} color="#FFFFFF" />
                                </View>
                                <Text style={{ fontSize: typography.fontSize.sm, fontWeight: typography.fontWeight.semibold, color: 'rgba(255,255,255,0.9)', letterSpacing: 0.2 }}>
                                    Accounts
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* Quick Actions */}
                    <View style={{ marginTop: spacing.lg }}>
                        {/* Transfer Card - Featured */}
                        <TouchableOpacity
                            onPress={onTransfer}
                            activeOpacity={0.7}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                backgroundColor: '#13324F',
                                padding: spacing.lg,
                                borderRadius: borderRadius['2xl'],
                                borderWidth: 1.5,
                                borderColor: 'rgba(255,255,255,0.15)',
                                marginBottom: spacing.md,
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: 6 },
                                shadowOpacity: 0.25,
                                shadowRadius: 12,
                                elevation: 6,
                            }}
                        >
                            <View style={{
                                width: 56,
                                height: 56,
                                borderRadius: borderRadius.lg,
                                backgroundColor: 'rgba(45,111,84,0.25)',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: spacing.lg,
                                borderWidth: 2,
                                borderColor: theme.primary,
                            }}>
                                <Ionicons name="swap-horizontal" size={28} color="#FFFFFF" />
                            </View>

                            <View style={{ flex: 1 }}>
                                <Text style={{
                                    fontSize: typography.fontSize.lg,
                                    fontWeight: typography.fontWeight.bold,
                                    color: '#FFFFFF',
                                    marginBottom: 4,
                                }}>
                                    Transfer Money
                                </Text>
                                <Text style={{
                                    fontSize: typography.fontSize.sm,
                                    color: 'rgba(255,255,255,0.7)',
                                }}>
                                    Send to any account instantly
                                </Text>
                            </View>

                            <Ionicons name="chevron-forward" size={24} color="rgba(255,255,255,0.5)" />
                        </TouchableOpacity>

                        {/* Other Quick Actions */}
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: spacing.md }}>
                            {quickActions.filter(action => action.label !== 'Transfer').map((action, index) => (
                                <TouchableOpacity
                                    key={index}
                                    onPress={action.action}
                                    activeOpacity={0.7}
                                    style={{ width: '31.5%' }}
                                >
                                    <View
                                        style={{
                                            backgroundColor: '#13324F',
                                            borderRadius: borderRadius.xl,
                                            paddingVertical: spacing.lg,
                                            paddingHorizontal: spacing.sm,
                                            alignItems: 'center',
                                            borderWidth: 1.5,
                                            borderColor: 'rgba(255,255,255,0.15)',
                                            shadowColor: '#000',
                                            shadowOffset: { width: 0, height: 4 },
                                            shadowOpacity: 0.2,
                                            shadowRadius: 8,
                                            elevation: 4,
                                        }}
                                    >
                                        <View style={{
                                            width: 50,
                                            height: 50,
                                            borderRadius: 15,
                                            backgroundColor: 'rgba(255,255,255,0.12)',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            marginBottom: spacing.sm,
                                        }}>
                                            <Ionicons name={action.icon as any} size={26} color="#FFFFFF" />
                                        </View>
                                        <Text
                                            style={{
                                                fontSize: 11,
                                                fontWeight: typography.fontWeight.semibold,
                                                color: 'rgba(255,255,255,0.9)',
                                                textAlign: 'center',
                                                letterSpacing: 0.2
                                            }}
                                            numberOfLines={2}
                                        >
                                            {action.label}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </View>

                {/* Services */}
                <View style={{ paddingLeft: spacing.lg, marginBottom: spacing.md }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.base, paddingRight: spacing.lg }}>
                        <Text style={{ fontSize: typography.fontSize.md, fontWeight: typography.fontWeight.bold, color: theme.text }}>
                            Services
                        </Text>
                        <TouchableOpacity>
                            <Text style={{ fontSize: typography.fontSize.sm, fontWeight: typography.fontWeight.semibold, color: theme.primary }}>
                                See All
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: spacing.lg, gap: spacing.md }}>
                        {services.map((service, index) => (
                            <TouchableOpacity
                                key={index}
                                activeOpacity={0.8}
                                style={{
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.2,
                                    shadowRadius: 8,
                                    elevation: 4,
                                }}
                            >
                                <LinearGradient
                                    colors={service.gradient}
                                    style={{
                                        width: 120,
                                        height: 100,
                                        borderRadius: borderRadius.xl,
                                        padding: spacing.md,
                                        justifyContent: 'space-between',
                                        borderWidth: 1,
                                        borderColor: 'rgba(255,255,255,0.3)',
                                    }}
                                >
                                    <Ionicons name={service.icon as any} size={32} color="#FFFFFF" />
                                    <Text style={{
                                        fontSize: typography.fontSize.sm,
                                        fontWeight: typography.fontWeight.bold,
                                        color: '#FFFFFF',
                                    }}>
                                        {service.label}
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Favorites */}
                <View style={{ paddingLeft: spacing.lg, marginBottom: spacing.md }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.base, paddingRight: spacing.lg }}>
                        <Text style={{ fontSize: typography.fontSize.md, fontWeight: typography.fontWeight.bold, color: theme.text }}>
                            Favorites
                        </Text>
                        <TouchableOpacity>
                            <Ionicons name="add-circle" size={24} color={theme.primary} />
                        </TouchableOpacity>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: spacing.lg, gap: spacing.md }}>
                        {favorites.map((favorite, index) => (
                            <TouchableOpacity
                                key={index}
                                style={{
                                    alignItems: 'center',
                                    width: 68,
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: 3 },
                                    shadowOpacity: 0.15,
                                    shadowRadius: 6,
                                    elevation: 3,
                                }}
                            >
                                <View style={{
                                    width: 56,
                                    height: 56,
                                    borderRadius: 28,
                                    backgroundColor: favorite.color,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: spacing.xs,
                                    borderWidth: 3,
                                    borderColor: 'rgba(255,255,255,0.3)',
                                }}>
                                    <Text style={{
                                        fontSize: typography.fontSize.lg,
                                        fontWeight: typography.fontWeight.bold,
                                        color: '#FFFFFF',
                                    }}>
                                        {favorite.initials}
                                    </Text>
                                </View>
                                <Text
                                    style={{
                                        fontSize: 11,
                                        fontWeight: typography.fontWeight.medium,
                                        color: theme.textSecondary,
                                        textAlign: 'center'
                                    }}
                                    numberOfLines={2}
                                >
                                    {favorite.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Promotions */}
                <View style={{ paddingLeft: spacing.lg, marginBottom: spacing.lg }}>
                    <Text style={{ fontSize: typography.fontSize.md, fontWeight: typography.fontWeight.bold, color: theme.text, marginBottom: spacing.base, paddingRight: spacing.lg }}>
                        Promotions & Offers
                    </Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: spacing.lg, gap: spacing.md }}>
                        {promotions.map((promo, index) => (
                            <TouchableOpacity
                                key={index}
                                activeOpacity={0.8}
                                style={{
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.2,
                                    shadowRadius: 8,
                                    elevation: 4,
                                }}
                            >
                                <LinearGradient
                                    colors={promo.gradient}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={{
                                        width: 280,
                                        height: 120,
                                        borderRadius: borderRadius.xl,
                                        padding: spacing.lg,
                                        justifyContent: 'space-between',
                                        borderWidth: 1,
                                        borderColor: 'rgba(255,255,255,0.3)',
                                    }}
                                >
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <View style={{ flex: 1 }}>
                                            <Text style={{
                                                fontSize: typography.fontSize.lg,
                                                fontWeight: typography.fontWeight.bold,
                                                color: '#FFFFFF',
                                                marginBottom: spacing.xs,
                                            }}>
                                                {promo.title}
                                            </Text>
                                            <Text style={{
                                                fontSize: typography.fontSize.sm,
                                                color: 'rgba(255,255,255,0.95)',
                                                lineHeight: 18,
                                            }}>
                                                {promo.subtitle}
                                            </Text>
                                        </View>
                                        <View style={{
                                            width: 48,
                                            height: 48,
                                            borderRadius: 24,
                                            backgroundColor: 'rgba(255,255,255,0.25)',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}>
                                            <Ionicons name={promo.icon as any} size={24} color="#FFFFFF" />
                                        </View>
                                    </View>
                                </LinearGradient>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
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
