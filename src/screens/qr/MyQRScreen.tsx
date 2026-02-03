import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../theme';
import { Header, QRCode, Input } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { ACCOUNT_INFO, ACCOUNT_PROFILE } from '../../utils/accountConfig';

export const MyQRScreen = ({ onBack }: { onBack: () => void }) => {
    const { theme } = useTheme();
    const [amount, setAmount] = useState('');

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="My KHQR" onBack={onBack} />

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ padding: spacing.lg }}
            >
                {/* QR Code Card */}
                <LinearGradient
                    colors={[theme.headerGradientStart, theme.headerGradientEnd]}
                    style={{
                        borderRadius: borderRadius['3xl'],
                        borderWidth: 1,
                        borderColor: theme.dashboardCardAlt,
                        padding: spacing['xl'],
                        width: '100%',
                        alignItems: 'center',
                        marginBottom: spacing.xl,
                        shadowColor: theme.primary,
                        shadowOffset: { width: 0, height: 8 },
                        shadowOpacity: 0.3,
                        shadowRadius: 16,
                        elevation: 8,
                    }}
                >
                    <Text style={{ color: theme.featuredCardTitle, fontSize: typography.fontSize['2xl'], fontWeight: typography.fontWeight.bold, marginBottom: 4 }}>
                        {ACCOUNT_PROFILE.fullName}
                    </Text>
                    <Text style={{ color: theme.featuredCardTitle, fontSize: typography.fontSize.lg, marginBottom: spacing.lg }}>
                        {ACCOUNT_INFO.display}
                    </Text>

                    {/* QR Code */}
                    <View style={{ backgroundColor: theme.featuredCardTitle, padding: spacing.lg, borderRadius: borderRadius.xl, marginBottom: spacing.md }}>
                        <QRCode data={`KHQR:${ACCOUNT_INFO.khqrName}:${ACCOUNT_INFO.shortNumber}:${amount || '0'}`} size={220} />
                    </View>

                    {/* Amount Display */}
                    {amount && parseFloat(amount) > 0 && (
                        <Text style={{
                            fontSize: typography.fontSize['4xl'],
                            fontWeight: typography.fontWeight.extrabold,
                            color: theme.featuredCardTitle,
                            marginBottom: spacing.sm,
                        }}>
                            ${parseFloat(amount).toFixed(2)}
                        </Text>
                    )}

                    {/* KHQR Badge */}
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        backgroundColor: theme.featuredCardBorder,
                        paddingVertical: 8,
                        paddingHorizontal: 16,
                        borderRadius: borderRadius.lg,
                        marginTop: spacing.sm
                    }}>
                        <Text style={{ color: theme.featuredCardTitle, fontSize: typography.fontSize.sm, fontWeight: 'bold' }}>KHQR Standard</Text>
                    </View>
                </LinearGradient>

                {/* Amount Input */}
                <View style={{ marginBottom: spacing.lg }}>
                    <Input
                        label="Set Amount (Optional)"
                        value={amount}
                        onChange={setAmount}
                        placeholder="0.00"
                        keyboardType="decimal-pad"
                    />
                    <Text style={{
                        fontSize: typography.fontSize.xs,
                        color: theme.textSecondary,
                        marginTop: spacing.xs,
                        marginLeft: 4,
                    }}>
                        Leave empty for dynamic QR code
                    </Text>
                </View>

                {/* Action Buttons */}
                <View style={{ flexDirection: 'row', gap: spacing.md, width: '100%' }}>
                    <TouchableOpacity style={{
                        flex: 1,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: theme.primaryFaded,
                        padding: spacing.base,
                        borderRadius: borderRadius.lg,
                        gap: spacing.sm,
                    }}>
                        <Ionicons name="download-outline" size={20} color={theme.primary} />
                        <Text style={{ color: theme.primary, fontWeight: '600', fontSize: typography.fontSize.base }}>
                            Save
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={{
                        flex: 1,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: theme.primary,
                        padding: spacing.base,
                        borderRadius: borderRadius.lg,
                        gap: spacing.sm,
                        shadowColor: theme.primary,
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.3,
                        shadowRadius: 8,
                        elevation: 4,
                    }}>
                        <Ionicons name="share-social-outline" size={20} color={theme.featuredCardTitle} />
                        <Text style={{ color: theme.featuredCardTitle, fontWeight: '600', fontSize: typography.fontSize.base }}>
                            Share
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
};
