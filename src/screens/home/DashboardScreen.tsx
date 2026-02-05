import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';

import { GlassCard } from '../../components';

import { useTheme } from '../../theme';
import { typography, spacing, borderRadius } from '../../theme/spacing';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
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
    onViewThemes?: () => void;
}

export const DashboardScreen = ({ onScan, onTransfer, onTopUp, onPay, onManageCard, onViewAccount, onShowQR, onViewProfile, onNotifications, onViewThemes }: DashboardScreenProps) => {
    const { theme } = useTheme();
    const [balanceVisible, setBalanceVisible] = useState(true);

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
        { name: 'Dara Sok', initials: 'DS', color: theme.success },
        { name: 'Sophea Chan', initials: 'SC', color: theme.primary },
        { name: 'Pisey Lim', initials: 'PL', color: theme.warning },
        { name: 'Vanna Keo', initials: 'VK', color: theme.error },
        { name: 'Bopha Rath', initials: 'BR', color: theme.accent },
    ];

    const services = [
        { label: 'Mini Apps', image: require('../../../assets/services/service_mini_apps.png'), gradient: [theme.bgAlt, theme.bg] },
        { label: 'Gift Zone', image: require('../../../assets/services/service_gift_zone.png'), gradient: [theme.bgAlt, theme.bg] },
        { label: 'Government', image: require('../../../assets/services/service_government.png'), gradient: [theme.bgAlt, theme.bg] },
        { label: 'Utilities', image: require('../../../assets/services/service_utilities.png'), gradient: [theme.bgAlt, theme.bg] },
        { label: 'Insurance', image: require('../../../assets/services/service_insurance.png'), gradient: [theme.bgAlt, theme.bg] },
    ];

    const promotions = [
        {
            title: 'Summer Cashback',
            subtitle: 'Get up to 20% cashback on all payments',
            image: require('../../../assets/promotions/banner_cashback.png'),
            gradient: [theme.headerGradientEnd, theme.headerGradientStart],
            icon: 'cash-outline'
        },
        {
            title: 'Refer & Earn',
            subtitle: 'Invite friends and earn $10 for each referral',
            image: require('../../../assets/promotions/banner_referral.png'),
            gradient: [theme.headerGradientEnd, theme.headerGradientStart],
            icon: 'people-outline'
        },
        {
            title: 'Travel Deals',
            subtitle: 'Book flights and hotels with 15% discount',
            image: require('../../../assets/promotions/banner_travel.png'),
            gradient: [theme.headerGradientEnd, theme.headerGradientStart],
            icon: 'airplane-outline'
        },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            {/* Glassy background layers */}
            <LinearGradient
                colors={[theme.headerGradientStart, theme.headerGradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: 0,
                    height: 360,
                    opacity: 0.35,
                }}
            />
            <View
                style={{
                    position: 'absolute',
                    right: -70,
                    top: 80,
                    width: 220,
                    height: 220,
                    borderRadius: 110,
                    backgroundColor: theme.primaryFaded,
                    opacity: 0.3,
                }}
            />
            <View
                style={{
                    position: 'absolute',
                    left: -60,
                    top: 220,
                    width: 180,
                    height: 180,
                    borderRadius: 90,
                    backgroundColor: theme.accent,
                    opacity: 0.18,
                }}
            />
            <LinearGradient
                colors={['transparent', theme.overlay]}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 280,
                    opacity: 0.45,
                }}
            />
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
                                source={require('../../../assets/profile.jpg')}
                                style={{
                                    width: 42,
                                    height: 42,
                                    borderRadius: 21,
                                }}
                            />
                            <View>
                                <Text style={{ fontSize: typography.fontSize.sm, color: theme.featuredCardSubtitle }}>Good morning</Text>
                                <Text style={{ fontSize: typography.fontSize.lg, fontWeight: typography.fontWeight.bold, color: theme.featuredCardTitle }}>{ACCOUNT_PROFILE.fullName}</Text>
                            </View>
                        </TouchableOpacity>
                        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                            <GlassCard
                                onPress={onNotifications}
                                intensity={35}
                                style={{
                                    padding: spacing.sm,
                                    borderRadius: borderRadius.md,
                                }}
                            >
                                <Ionicons name="notifications-outline" size={22} color={theme.featuredCardTitle} />
                            </GlassCard>
                            <GlassCard
                                onPress={onShowQR}
                                intensity={35}
                                style={{
                                    padding: spacing.sm,
                                    borderRadius: borderRadius.md,
                                }}
                            >
                                <Ionicons name="qr-code-outline" size={22} color={theme.featuredCardTitle} />
                            </GlassCard>
                        </View>
                    </View>

                    {/* Balance Card */}
                    <GlassCard
                        style={{
                            borderRadius: borderRadius['2xl'],
                            padding: spacing.xl,
                        }}
                    >
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            {/* Left: Balance Info */}
                            <View style={{ flex: 1, marginRight: spacing.xl }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm }}>
                                    <Text style={{ fontSize: typography.fontSize.sm, color: theme.featuredCardSubtitle, letterSpacing: 0.3 }}>Total Balances</Text>
                                    <TouchableOpacity
                                        onPress={() => setBalanceVisible(!balanceVisible)}
                                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                    >
                                        <Ionicons name={balanceVisible ? "eye" : "eye-off"} size={18} color={theme.featuredCardChevron} />
                                    </TouchableOpacity>
                                </View>
                                <Text style={{ fontSize: typography.fontSize['4xl'], fontWeight: typography.fontWeight.extrabold, color: theme.featuredCardTitle, marginBottom: 6, letterSpacing: -0.5 }}>
                                    {balanceVisible ? '$12,458.50' : '••••••••'}
                                </Text>
                                <Text style={{ fontSize: typography.fontSize.sm, color: theme.featuredCardChevron, letterSpacing: 0.2 }}>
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
                                    backgroundColor: theme.primarySurface,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: spacing.xs,
                                    shadowColor: theme.primary,
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.3,
                                    shadowRadius: 8,
                                }}>
                                    <Ionicons name="wallet-outline" size={38} color={theme.featuredCardTitle} />
                                </View>
                                <Text style={{ fontSize: typography.fontSize.sm, fontWeight: typography.fontWeight.semibold, color: theme.featuredCardTitle, letterSpacing: 0.2 }}>
                                    Accounts
                                </Text>
                            </View>
                        </View>
                    </GlassCard>

                    {/* Quick Actions */}
                    <View style={{ marginTop: spacing.lg }}>
                        {/* Transfer Card - Featured */}
                        <GlassCard
                            onPress={onTransfer}
                            activeOpacity={0.7}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                padding: spacing.lg,
                                borderRadius: borderRadius['2xl'],
                                marginBottom: spacing.md,
                            }}
                        >
                            <View style={{
                                width: 56,
                                height: 56,
                                borderRadius: borderRadius.lg,
                                backgroundColor: theme.primarySurface,
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: spacing.lg,
                                borderWidth: 1.5,
                                borderColor: theme.primary,
                            }}>
                                <Ionicons name="swap-horizontal" size={28} color={theme.featuredCardIconColor} />
                            </View>

                            <View style={{ flex: 1 }}>
                                <Text style={{
                                    fontSize: typography.fontSize.lg,
                                    fontWeight: typography.fontWeight.bold,
                                    color: theme.featuredCardTitle,
                                    marginBottom: 4,
                                }}>
                                    Transfer Money
                                </Text>
                                <Text style={{
                                    fontSize: typography.fontSize.sm,
                                    color: theme.featuredCardSubtitle,
                                }}>
                                    Send to any account instantly
                                </Text>
                            </View>

                            <Ionicons name="chevron-forward" size={24} color={theme.featuredCardChevron} />
                        </GlassCard>

                        {/* Other Quick Actions */}
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: spacing.lg }}>
                            {quickActions.filter(action => action.label !== 'Transfer').map((action, index) => (
                                <View key={index} style={{ width: '31.5%' }}>
                                    <GlassCard
                                        onPress={action.action}
                                        style={{
                                            borderRadius: borderRadius.xl,
                                            paddingVertical: spacing.lg,
                                            paddingHorizontal: spacing.sm,
                                            alignItems: 'center',
                                            shadowOpacity: 0.2,
                                            shadowRadius: 12,
                                            elevation: 4,
                                        }}
                                    >
                                        <View style={{
                                            width: 50,
                                            height: 50,
                                            borderRadius: 15,
                                            backgroundColor: theme.primarySurface,
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            marginBottom: spacing.sm,
                                            borderWidth: 1.5,
                                            borderColor: theme.primary,
                                        }}>
                                            <Ionicons name={action.icon as any} size={26} color={theme.featuredCardTitle} />
                                        </View>
                                        <Text
                                            style={{
                                                fontSize: 11,
                                                fontWeight: typography.fontWeight.semibold,
                                                color: theme.featuredCardTitle,
                                                textAlign: 'center',
                                                letterSpacing: 0.2
                                            }}
                                            numberOfLines={2}
                                        >
                                            {action.label}
                                        </Text>
                                    </GlassCard>
                                </View>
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
                                    width: 120,
                                    height: 120,
                                    shadowColor: theme.featuredCardShadow,
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.3,
                                    shadowRadius: 8,
                                    elevation: 5,
                                }}
                            >
                                <View
                                    style={{
                                        flex: 1,
                                        borderRadius: borderRadius.xl,
                                        overflow: 'hidden',
                                        backgroundColor: theme.glassBg,
                                        borderWidth: 1,
                                        borderColor: theme.glassBorder,
                                    }}
                                >
                                    <Image
                                        source={service.image}
                                        style={{ width: '100%', height: '100%' }}
                                        resizeMode="cover"
                                    />
                                    <View
                                        style={{
                                            position: 'absolute',
                                            left: 0,
                                            right: 0,
                                            top: 0,
                                            bottom: 0,
                                            backgroundColor: theme.overlay,
                                            opacity: 0.18,
                                        }}
                                    />
                                    {/* Gradient Overlay for Text Readability */}
                                    <LinearGradient
                                        colors={['transparent', theme.overlayStrong]}
                                        style={{
                                            position: 'absolute',
                                            left: 0,
                                            right: 0,
                                            bottom: 0,
                                            height: '50%',
                                            justifyContent: 'flex-end',
                                            padding: spacing.sm,
                                        }}
                                    >
                                        <Text style={{
                                            fontSize: typography.fontSize.sm,
                                            fontWeight: typography.fontWeight.bold,
                                            color: theme.featuredCardTitle,
                                            textAlign: 'center',
                                            textShadowColor: theme.shadowMd,
                                            textShadowOffset: { width: 0, height: 1 },
                                            textShadowRadius: 2,
                                        }}>
                                            {service.label}
                                        </Text>
                                    </LinearGradient>
                                </View>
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
                                    shadowColor: theme.featuredCardShadow,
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
                                    borderColor: theme.featuredCardBorder,
                                }}>
                                    <Text style={{
                                        fontSize: typography.fontSize.lg,
                                        fontWeight: typography.fontWeight.bold,
                                        color: theme.featuredCardTitle,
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
                                    shadowColor: theme.featuredCardShadow,
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.2,
                                    shadowRadius: 8,
                                    elevation: 4,
                                }}
                            >
                                <View
                                    style={{
                                        width: 280,
                                        height: 140,
                                        borderRadius: borderRadius.xl,
                                        overflow: 'hidden',
                                        backgroundColor: theme.glassBg,
                                        borderWidth: 1,
                                        borderColor: theme.glassBorder,
                                    }}
                                >
                                    <Image
                                        source={promo.image}
                                        style={{ width: '100%', height: '100%' }}
                                        resizeMode="cover"
                                    />
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Appearance */}
                <View style={{ padding: spacing.lg, paddingTop: 0 }}>
                    <Text style={{ fontSize: typography.fontSize.md, fontWeight: typography.fontWeight.bold, color: theme.text, marginBottom: spacing.base }}>
                        Appearance
                    </Text>
                    <GlassCard
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            borderRadius: borderRadius['2xl'],
                            padding: spacing.xl,
                        }}
                    >
                        <View style={{
                            width: 74,
                            height: 74,
                            marginRight: spacing.lg,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: borderRadius.lg,
                            backgroundColor: 'transparent',
                            borderWidth: 0,
                        }}>
                            <Image
                                source={require('../../../assets/appearance_icon.png')}
                                style={{ width: 74, height: 74 }}
                                resizeMode="contain"
                            />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={{ fontSize: typography.fontSize.lg, fontWeight: typography.fontWeight.bold, color: theme.text }}>
                                Make it yours
                            </Text>
                            <Text
                                style={{ fontSize: typography.fontSize.sm, color: theme.textSecondary, marginTop: spacing.xs }}
                                numberOfLines={1}
                                adjustsFontSizeToFit
                                minimumFontScale={0.85}
                            >
                                Customize colors and style
                            </Text>
                        </View>
                        <TouchableOpacity
                            onPress={onViewThemes || (() => { })}
                            activeOpacity={0.8}
                            style={{
                                paddingVertical: spacing.sm,
                                paddingHorizontal: spacing.lg,
                                borderRadius: borderRadius.lg,
                                borderWidth: 1.5,
                                borderColor: theme.primary,
                                backgroundColor: 'transparent',
                            }}
                        >
                            <Text style={{ fontSize: typography.fontSize.sm, fontWeight: typography.fontWeight.semibold, color: theme.primary }}>
                                Customize
                            </Text>
                        </TouchableOpacity>
                    </GlassCard>
                </View>

            </ScrollView>
        </View>
    );
};
