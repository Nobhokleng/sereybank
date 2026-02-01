import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../../theme';
import { Header } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { ScheduledTransfer, ScheduledTransferStorage } from '../../utils/scheduledTransferStorage';

interface ScheduledTransfersScreenProps {
    onBack: () => void;
    onAddScheduled?: () => void;
}

export const ScheduledTransfersScreen = ({ onBack, onAddScheduled }: ScheduledTransfersScreenProps) => {
    const { theme } = useTheme();
    const [transfers, setTransfers] = useState<ScheduledTransfer[]>([]);
    const [filter, setFilter] = useState<'all' | 'active' | 'paused' | 'completed'>('active');
    const [loading, setLoading] = useState(true);

    const loadTransfers = useCallback(async () => {
        try {
            setLoading(true);
            let data = await ScheduledTransferStorage.getAll();

            // Seed mock data if empty
            if (data.length === 0) {
                await ScheduledTransferStorage.seedMockData();
                data = await ScheduledTransferStorage.getAll();
            }

            setTransfers(data);
        } catch (error) {
            Alert.alert('Error', 'Failed to load scheduled transfers');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadTransfers();
    }, [loadTransfers]);

    const handlePause = async (transfer: ScheduledTransfer) => {
        Alert.alert(
            'Pause Scheduled Transfer',
            'Are you sure you want to pause this scheduled transfer?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Pause',
                    onPress: async () => {
                        try {
                            await ScheduledTransferStorage.pause(transfer.id);
                            await loadTransfers();
                        } catch (error) {
                            Alert.alert('Error', 'Failed to pause transfer');
                        }
                    },
                },
            ]
        );
    };

    const handleResume = async (transfer: ScheduledTransfer) => {
        try {
            await ScheduledTransferStorage.resume(transfer.id);
            await loadTransfers();
        } catch (error) {
            Alert.alert('Error', 'Failed to resume transfer');
        }
    };

    const handleCancel = async (transfer: ScheduledTransfer) => {
        Alert.alert(
            'Cancel Scheduled Transfer',
            'Are you sure you want to cancel this scheduled transfer? This action cannot be undone.',
            [
                { text: 'No', style: 'cancel' },
                {
                    text: 'Yes, Cancel',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await ScheduledTransferStorage.cancel(transfer.id);
                            await loadTransfers();
                        } catch (error) {
                            Alert.alert('Error', 'Failed to cancel transfer');
                        }
                    },
                },
            ]
        );
    };

    const getFrequencyLabel = (frequency: string) => {
        switch (frequency) {
            case 'once': return 'One-time';
            case 'daily': return 'Daily';
            case 'weekly': return 'Weekly';
            case 'monthly': return 'Monthly';
            default: return frequency;
        }
    };

    const getTransferTypeIcon = (type: string) => {
        switch (type) {
            case 'own': return 'swap-horizontal-outline';
            case 'intra-bank': return 'business-outline';
            case 'bakong': return 'wallet-outline';
            case 'interbank': return 'arrow-forward-circle-outline';
            default: return 'arrow-forward-outline';
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const filteredTransfers = transfers.filter(t => {
        if (filter === 'all') return true;
        return t.status === filter;
    });

    const FilterButton = ({ label, value }: { label: string; value: typeof filter }) => (
        <TouchableOpacity
            onPress={() => setFilter(value)}
            style={{
                paddingVertical: spacing.sm,
                paddingHorizontal: spacing.base,
                borderRadius: borderRadius.md,
                backgroundColor: filter === value ? theme.primaryFaded : theme.cardAlt,
                borderWidth: 1.5,
                borderColor: filter === value ? theme.primary : theme.border,
            }}
        >
            <Text style={{
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.semibold,
                color: filter === value ? theme.primary : theme.text,
            }}>
                {label}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header
                title="Scheduled Transfers"
                onBack={onBack}
                rightElement={
                    onAddScheduled ? (
                        <TouchableOpacity onPress={onAddScheduled}>
                            <Ionicons name="add-circle" size={28} color={theme.primary} />
                        </TouchableOpacity>
                    ) : null
                }
            />

            <View style={{ padding: spacing.lg, gap: spacing.md }}>
                {/* Filter Buttons */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }}>
                    <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                        <FilterButton label="Active" value="active" />
                        <FilterButton label="Paused" value="paused" />
                        <FilterButton label="Completed" value="completed" />
                        <FilterButton label="All" value="all" />
                    </View>
                </ScrollView>

                {/* Results Count */}
                <Text style={{
                    fontSize: typography.fontSize.sm,
                    color: theme.textSecondary,
                }}>
                    {filteredTransfers.length} scheduled transfer{filteredTransfers.length !== 1 ? 's' : ''}
                </Text>
            </View>

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xl }}
            >
                {loading ? (
                    <View style={{ alignItems: 'center', paddingVertical: spacing['4xl'] }}>
                        <Text style={{ fontSize: typography.fontSize.base, color: theme.textSecondary }}>
                            Loading...
                        </Text>
                    </View>
                ) : filteredTransfers.length === 0 ? (
                    <View style={{ alignItems: 'center', paddingVertical: spacing['4xl'] }}>
                        <Ionicons name="calendar-outline" size={64} color={theme.textLight} />
                        <Text style={{
                            fontSize: typography.fontSize.lg,
                            fontWeight: typography.fontWeight.semibold,
                            color: theme.textSecondary,
                            marginTop: spacing.md,
                        }}>
                            No Scheduled Transfers
                        </Text>
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            color: theme.textLight,
                            marginTop: spacing.xs,
                            textAlign: 'center',
                        }}>
                            Set up recurring transfers for automatic payments
                        </Text>
                    </View>
                ) : (
                    filteredTransfers.map((transfer) => (
                        <View
                            key={transfer.id}
                            style={{
                                backgroundColor: theme.card,
                                borderRadius: borderRadius.lg,
                                padding: spacing.base,
                                marginBottom: spacing.md,
                                shadowColor: theme.shadow,
                                shadowOffset: { width: 0, height: 2 },
                                shadowOpacity: 0.1,
                                shadowRadius: 4,
                                elevation: 2,
                                borderLeftWidth: 4,
                                borderLeftColor: transfer.status === 'active' ? theme.primary :
                                                 transfer.status === 'paused' ? theme.warning :
                                                 theme.textLight,
                            }}
                        >
                            {/* Header */}
                            <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.md }}>
                                <View style={{
                                    width: 44,
                                    height: 44,
                                    borderRadius: borderRadius.md,
                                    backgroundColor: theme.primaryFaded,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginRight: spacing.md,
                                }}>
                                    <Ionicons
                                        name={getTransferTypeIcon(transfer.transferType) as any}
                                        size={24}
                                        color={theme.primary}
                                    />
                                </View>

                                <View style={{ flex: 1 }}>
                                    <Text style={{
                                        fontSize: typography.fontSize.base,
                                        fontWeight: typography.fontWeight.bold,
                                        color: theme.text,
                                        marginBottom: 2,
                                    }}>
                                        {transfer.toAccountName}
                                    </Text>
                                    <Text style={{
                                        fontSize: typography.fontSize.sm,
                                        color: theme.textSecondary,
                                    }}>
                                        {transfer.toAccount}
                                    </Text>
                                    {transfer.note && (
                                        <Text style={{
                                            fontSize: typography.fontSize.sm,
                                            color: theme.textLight,
                                            marginTop: 2,
                                        }}>
                                            {transfer.note}
                                        </Text>
                                    )}
                                </View>

                                <View style={{ alignItems: 'flex-end' }}>
                                    <Text style={{
                                        fontSize: typography.fontSize.lg,
                                        fontWeight: typography.fontWeight.bold,
                                        color: theme.text,
                                        marginBottom: 2,
                                    }}>
                                        ${transfer.amount.toFixed(2)}
                                    </Text>
                                    <View style={{
                                        backgroundColor: theme.tagBg,
                                        paddingHorizontal: spacing.sm,
                                        paddingVertical: 2,
                                        borderRadius: borderRadius.sm,
                                    }}>
                                        <Text style={{
                                            fontSize: typography.fontSize.xs,
                                            fontWeight: typography.fontWeight.semibold,
                                            color: theme.tagText,
                                        }}>
                                            {getFrequencyLabel(transfer.frequency)}
                                        </Text>
                                    </View>
                                </View>
                            </View>

                            {/* Details */}
                            <View style={{
                                backgroundColor: theme.cardAlt,
                                borderRadius: borderRadius.md,
                                padding: spacing.md,
                                marginBottom: spacing.md,
                            }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xs }}>
                                    <Text style={{ fontSize: typography.fontSize.sm, color: theme.textSecondary }}>
                                        From:
                                    </Text>
                                    <Text style={{ fontSize: typography.fontSize.sm, fontWeight: typography.fontWeight.semibold, color: theme.text }}>
                                        {transfer.fromAccountName}
                                    </Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xs }}>
                                    <Text style={{ fontSize: typography.fontSize.sm, color: theme.textSecondary }}>
                                        Next Payment:
                                    </Text>
                                    <Text style={{ fontSize: typography.fontSize.sm, fontWeight: typography.fontWeight.semibold, color: theme.primary }}>
                                        {formatDate(transfer.nextExecutionDate)}
                                    </Text>
                                </View>
                                {transfer.lastExecutionDate && (
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <Text style={{ fontSize: typography.fontSize.sm, color: theme.textSecondary }}>
                                            Last Payment:
                                        </Text>
                                        <Text style={{ fontSize: typography.fontSize.sm, color: theme.textLight }}>
                                            {formatDate(transfer.lastExecutionDate)}
                                        </Text>
                                    </View>
                                )}
                            </View>

                            {/* Actions */}
                            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                                {transfer.status === 'active' && (
                                    <TouchableOpacity
                                        onPress={() => handlePause(transfer)}
                                        style={{
                                            flex: 1,
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            backgroundColor: theme.cardAlt,
                                            borderRadius: borderRadius.md,
                                            paddingVertical: spacing.sm,
                                            borderWidth: 1,
                                            borderColor: theme.border,
                                        }}
                                    >
                                        <Ionicons name="pause-outline" size={16} color={theme.warning} style={{ marginRight: spacing.xs }} />
                                        <Text style={{
                                            fontSize: typography.fontSize.sm,
                                            fontWeight: typography.fontWeight.semibold,
                                            color: theme.warning,
                                        }}>
                                            Pause
                                        </Text>
                                    </TouchableOpacity>
                                )}
                                {transfer.status === 'paused' && (
                                    <TouchableOpacity
                                        onPress={() => handleResume(transfer)}
                                        style={{
                                            flex: 1,
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            backgroundColor: theme.cardAlt,
                                            borderRadius: borderRadius.md,
                                            paddingVertical: spacing.sm,
                                            borderWidth: 1,
                                            borderColor: theme.border,
                                        }}
                                    >
                                        <Ionicons name="play-outline" size={16} color={theme.success} style={{ marginRight: spacing.xs }} />
                                        <Text style={{
                                            fontSize: typography.fontSize.sm,
                                            fontWeight: typography.fontWeight.semibold,
                                            color: theme.success,
                                        }}>
                                            Resume
                                        </Text>
                                    </TouchableOpacity>
                                )}
                                {(transfer.status === 'active' || transfer.status === 'paused') && (
                                    <TouchableOpacity
                                        onPress={() => handleCancel(transfer)}
                                        style={{
                                            flex: 1,
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            backgroundColor: theme.cardAlt,
                                            borderRadius: borderRadius.md,
                                            paddingVertical: spacing.sm,
                                            borderWidth: 1,
                                            borderColor: theme.border,
                                        }}
                                    >
                                        <Ionicons name="close-circle-outline" size={16} color={theme.error} style={{ marginRight: spacing.xs }} />
                                        <Text style={{
                                            fontSize: typography.fontSize.sm,
                                            fontWeight: typography.fontWeight.semibold,
                                            color: theme.error,
                                        }}>
                                            Cancel
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>
                    ))
                )}
            </ScrollView>
        </View>
    );
};
