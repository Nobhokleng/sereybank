import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../../theme';
import { Header } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { Beneficiary, BeneficiaryStorage } from '../../utils/beneficiaryStorage';

interface BeneficiaryManagementScreenProps {
    onBack: () => void;
    onAddBeneficiary: () => void;
    onEditBeneficiary: (beneficiary: Beneficiary) => void;
    onSelectMode?: boolean;
    onSelectBeneficiary?: (beneficiary: Beneficiary) => void;
}

export const BeneficiaryManagementScreen = ({
    onBack,
    onAddBeneficiary,
    onEditBeneficiary,
    onSelectMode = false,
    onSelectBeneficiary,
}: BeneficiaryManagementScreenProps) => {
    const { theme } = useTheme();
    const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
    const [loading, setLoading] = useState(true);

    const loadBeneficiaries = useCallback(async () => {
        try {
            setLoading(true);
            const data = await BeneficiaryStorage.getAll();
            setBeneficiaries(data);
        } catch (error) {
            Alert.alert('Error', 'Failed to load beneficiaries');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadBeneficiaries();
    }, [loadBeneficiaries]);

    const handleDelete = (beneficiary: Beneficiary) => {
        Alert.alert(
            'Delete Beneficiary',
            `Are you sure you want to remove ${beneficiary.nickname || beneficiary.name}?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await BeneficiaryStorage.delete(beneficiary.id);
                            await loadBeneficiaries();
                        } catch (error) {
                            Alert.alert('Error', 'Failed to delete beneficiary');
                        }
                    },
                },
            ]
        );
    };

    const getBankIcon = (type: string) => {
        switch (type) {
            case 'own-bank': return 'business-outline';
            case 'other-bank': return 'swap-horizontal-outline';
            case 'bakong': return 'wallet-outline';
            default: return 'person-outline';
        }
    };

    const getBankLabel = (type: string) => {
        switch (type) {
            case 'own-bank': return 'Same Bank';
            case 'other-bank': return 'Other Bank';
            case 'bakong': return 'Bakong';
            default: return '';
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header
                title={onSelectMode ? 'Select Beneficiary' : 'Manage Beneficiaries'}
                onBack={onBack}
                rightElement={
                    !onSelectMode ? (
                        <TouchableOpacity onPress={onAddBeneficiary}>
                            <Ionicons name="add-circle" size={28} color={theme.primary} />
                        </TouchableOpacity>
                    ) : null
                }
            />

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ padding: spacing.lg }}
            >
                {loading ? (
                    <View style={{ alignItems: 'center', paddingVertical: spacing['4xl'] }}>
                        <Text style={{ fontSize: typography.fontSize.base, color: theme.textSecondary }}>
                            Loading beneficiaries...
                        </Text>
                    </View>
                ) : beneficiaries.length === 0 ? (
                    <View style={{ alignItems: 'center', paddingVertical: spacing['4xl'] }}>
                        <Ionicons name="people-outline" size={64} color={theme.textLight} />
                        <Text style={{
                            fontSize: typography.fontSize.lg,
                            fontWeight: typography.fontWeight.semibold,
                            color: theme.textSecondary,
                            marginTop: spacing.md,
                        }}>
                            No Beneficiaries Yet
                        </Text>
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            color: theme.textLight,
                            marginTop: spacing.xs,
                            textAlign: 'center',
                        }}>
                            Add beneficiaries for quick and easy transfers
                        </Text>
                        {!onSelectMode && (
                            <TouchableOpacity
                                onPress={onAddBeneficiary}
                                style={{
                                    backgroundColor: theme.primary,
                                    paddingVertical: spacing.md,
                                    paddingHorizontal: spacing.xl,
                                    borderRadius: borderRadius.lg,
                                    marginTop: spacing.lg,
                                }}
                            >
                                <Text style={{
                                    fontSize: typography.fontSize.base,
                                    fontWeight: typography.fontWeight.semibold,
                                    color: '#FFFFFF',
                                }}>
                                    Add Beneficiary
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>
                ) : (
                    <>
                        <View style={{ marginBottom: spacing.md }}>
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                color: theme.textSecondary,
                            }}>
                                {beneficiaries.length} beneficiar{beneficiaries.length !== 1 ? 'ies' : 'y'}
                            </Text>
                        </View>

                        {beneficiaries.map((beneficiary) => (
                            <TouchableOpacity
                                key={beneficiary.id}
                                onPress={() => onSelectMode && onSelectBeneficiary ? onSelectBeneficiary(beneficiary) : null}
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
                                }}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                                    {/* Icon */}
                                    <View style={{
                                        width: 48,
                                        height: 48,
                                        borderRadius: borderRadius.md,
                                        backgroundColor: theme.primaryFaded,
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}>
                                        <Ionicons
                                            name={getBankIcon(beneficiary.type)}
                                            size={24}
                                            color={theme.primary}
                                        />
                                    </View>

                                    {/* Info */}
                                    <View style={{ flex: 1 }}>
                                        <Text style={{
                                            fontSize: typography.fontSize.base,
                                            fontWeight: typography.fontWeight.bold,
                                            color: theme.text,
                                            marginBottom: 2,
                                        }}>
                                            {beneficiary.nickname || beneficiary.name}
                                        </Text>
                                        {beneficiary.nickname && (
                                            <Text style={{
                                                fontSize: typography.fontSize.sm,
                                                color: theme.textSecondary,
                                                marginBottom: 2,
                                            }}>
                                                {beneficiary.name}
                                            </Text>
                                        )}
                                        <Text style={{
                                            fontSize: typography.fontSize.sm,
                                            color: theme.textLight,
                                        }}>
                                            {beneficiary.accountNumber}
                                        </Text>
                                        <View style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            marginTop: 4,
                                            gap: spacing.xs,
                                        }}>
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
                                                    {getBankLabel(beneficiary.type)}
                                                </Text>
                                            </View>
                                            <Text style={{
                                                fontSize: typography.fontSize.xs,
                                                color: theme.textLight,
                                            }}>
                                                {beneficiary.bankName}
                                            </Text>
                                        </View>
                                    </View>

                                    {/* Actions */}
                                    {!onSelectMode && (
                                        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                                            <TouchableOpacity
                                                onPress={() => onEditBeneficiary(beneficiary)}
                                                style={{
                                                    padding: spacing.sm,
                                                    backgroundColor: theme.cardAlt,
                                                    borderRadius: borderRadius.md,
                                                }}
                                            >
                                                <Ionicons name="pencil" size={20} color={theme.primary} />
                                            </TouchableOpacity>
                                            <TouchableOpacity
                                                onPress={() => handleDelete(beneficiary)}
                                                style={{
                                                    padding: spacing.sm,
                                                    backgroundColor: theme.cardAlt,
                                                    borderRadius: borderRadius.md,
                                                }}
                                            >
                                                <Ionicons name="trash-outline" size={20} color={theme.error} />
                                            </TouchableOpacity>
                                        </View>
                                    )}

                                    {onSelectMode && (
                                        <Ionicons name="chevron-forward" size={24} color={theme.textLight} />
                                    )}
                                </View>
                            </TouchableOpacity>
                        ))}
                    </>
                )}
            </ScrollView>
        </View>
    );
};
