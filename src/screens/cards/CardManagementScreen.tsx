import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../../theme';
import { Header, Button } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { Card, CardTransaction, CardStorage } from '../../utils/cardStorage';

interface CardManagementScreenProps {
    onBack: () => void;
}

export const CardManagementScreen = ({ onBack }: CardManagementScreenProps) => {
    const { theme } = useTheme();
    const [cards, setCards] = useState<Card[]>([]);
    const [selectedCard, setSelectedCard] = useState<Card | null>(null);
    const [cardStatus, setCardStatus] = useState<'active' | 'blocked'>('active');
    const [transactions, setTransactions] = useState<CardTransaction[]>([]);
    const [showCardNumber, setShowCardNumber] = useState(false);
    const [loading, setLoading] = useState(true);

    const loadData = useCallback(async () => {
        try {
            setLoading(true);
            const cardsData = await CardStorage.getAll();
            setCards(cardsData);

            if (cardsData.length > 0) {
                const card = cardsData[0];
                setSelectedCard(card);
                const status = await CardStorage.getCardStatus(card.id);
                setCardStatus(status);
                const txns = await CardStorage.getTransactions(card.id);
                setTransactions(txns);
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to load card details');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleToggleCardStatus = async () => {
        if (!selectedCard) return;

        const action = cardStatus === 'active' ? 'Freeze' : 'Unfreeze';
        Alert.alert(
            `${action} Card`,
            `Are you sure you want to ${action.toLowerCase()} this card? ${
                cardStatus === 'active'
                    ? 'A frozen card cannot be used for transactions.'
                    : 'Unfreezing will allow transactions again.'
            }`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: action,
                    style: cardStatus === 'active' ? 'destructive' : 'default',
                    onPress: async () => {
                        try {
                            const newStatus = await CardStorage.toggleCardStatus(selectedCard.id);
                            setCardStatus(newStatus);
                            Alert.alert(
                                'Success',
                                `Card ${newStatus === 'blocked' ? 'frozen' : 'unfrozen'} successfully`
                            );
                        } catch (error) {
                            Alert.alert('Error', 'Failed to update card status');
                        }
                    },
                },
            ]
        );
    };

    const getCardNetworkIcon = (network: string) => {
        // In a real app, you'd use actual card network logos
        return 'card-outline';
    };

    const getTransactionIcon = (type: string) => {
        switch (type) {
            case 'purchase': return 'cart-outline';
            case 'withdrawal': return 'cash-outline';
            case 'refund': return 'arrow-undo-outline';
            default: return 'card-outline';
        }
    };

    if (loading) {
        return (
            <View style={{ flex: 1, backgroundColor: theme.bg }}>
                <Header title="Card Management" onBack={onBack} />
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontSize: typography.fontSize.base, color: theme.textSecondary }}>
                        Loading...
                    </Text>
                </View>
            </View>
        );
    }

    if (!selectedCard) {
        return (
            <View style={{ flex: 1, backgroundColor: theme.bg }}>
                <Header title="Card Management" onBack={onBack} />
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg }}>
                    <Ionicons name="card-outline" size={64} color={theme.textLight} />
                    <Text style={{
                        fontSize: typography.fontSize.lg,
                        fontWeight: typography.fontWeight.semibold,
                        color: theme.textSecondary,
                        marginTop: spacing.md,
                    }}>
                        No Cards Found
                    </Text>
                    <Text style={{
                        fontSize: typography.fontSize.sm,
                        color: theme.textLight,
                        marginTop: spacing.xs,
                        textAlign: 'center',
                    }}>
                        You don't have any cards linked to your account
                    </Text>
                </View>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Card Management" onBack={onBack} />

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ padding: spacing.lg }}
            >
                {/* Card Visual */}
                <View style={{
                    backgroundColor: cardStatus === 'blocked' ? theme.textSecondary : theme.primary,
                    borderRadius: borderRadius.xl,
                    padding: spacing.xl,
                    marginBottom: spacing.lg,
                    shadowColor: theme.primary,
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.3,
                    shadowRadius: 8,
                    elevation: 4,
                    minHeight: 200,
                }}>
                    {/* Card Header */}
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.lg }}>
                        <View>
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                color: 'rgba(255,255,255,0.7)',
                                marginBottom: 4,
                            }}>
                                {selectedCard.cardType.charAt(0).toUpperCase() + selectedCard.cardType.slice(1)} Card
                            </Text>
                            <View style={{
                                backgroundColor: cardStatus === 'blocked' ? theme.error : 'rgba(255,255,255,0.2)',
                                paddingHorizontal: spacing.sm,
                                paddingVertical: 4,
                                borderRadius: borderRadius.sm,
                            }}>
                                <Text style={{
                                    fontSize: typography.fontSize.xs,
                                    fontWeight: typography.fontWeight.bold,
                                    color: '#FFFFFF',
                                }}>
                                    {cardStatus === 'active' ? 'ACTIVE' : 'FROZEN'}
                                </Text>
                            </View>
                        </View>
                        <Ionicons name={getCardNetworkIcon(selectedCard.cardNetwork)} size={40} color="#FFFFFF" />
                    </View>

                    {/* Card Number */}
                    <View style={{ marginBottom: spacing.md }}>
                        <TouchableOpacity
                            onPress={() => setShowCardNumber(!showCardNumber)}
                            activeOpacity={0.7}
                        >
                            <Text style={{
                                fontSize: typography.fontSize['2xl'],
                                fontWeight: typography.fontWeight.bold,
                                color: '#FFFFFF',
                                letterSpacing: 2,
                            }}>
                                {showCardNumber ? selectedCard.fullCardNumber : '**** **** **** ' + selectedCard.cardNumber}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Card Details */}
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <View>
                            <Text style={{
                                fontSize: typography.fontSize.xs,
                                color: 'rgba(255,255,255,0.6)',
                                marginBottom: 4,
                            }}>
                                CARDHOLDER
                            </Text>
                            <Text style={{
                                fontSize: typography.fontSize.base,
                                fontWeight: typography.fontWeight.semibold,
                                color: '#FFFFFF',
                            }}>
                                {selectedCard.cardholderName}
                            </Text>
                        </View>
                        <View>
                            <Text style={{
                                fontSize: typography.fontSize.xs,
                                color: 'rgba(255,255,255,0.6)',
                                marginBottom: 4,
                            }}>
                                EXPIRES
                            </Text>
                            <Text style={{
                                fontSize: typography.fontSize.base,
                                fontWeight: typography.fontWeight.semibold,
                                color: '#FFFFFF',
                            }}>
                                {selectedCard.expiryDate}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Card Actions */}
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
                    }}>
                        Card Controls
                    </Text>

                    <TouchableOpacity
                        onPress={handleToggleCardStatus}
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            backgroundColor: theme.cardAlt,
                            borderRadius: borderRadius.lg,
                            padding: spacing.base,
                            marginBottom: spacing.sm,
                        }}
                    >
                        <View style={{
                            width: 44,
                            height: 44,
                            borderRadius: borderRadius.md,
                            backgroundColor: cardStatus === 'active' ? theme.errorLight : theme.successLight,
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: spacing.md,
                        }}>
                            <Ionicons
                                name={cardStatus === 'active' ? 'snow-outline' : 'checkmark-circle-outline'}
                                size={24}
                                color={cardStatus === 'active' ? theme.error : theme.success}
                            />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={{
                                fontSize: typography.fontSize.base,
                                fontWeight: typography.fontWeight.semibold,
                                color: theme.text,
                                marginBottom: 2,
                            }}>
                                {cardStatus === 'active' ? 'Freeze Card' : 'Unfreeze Card'}
                            </Text>
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                color: theme.textSecondary,
                            }}>
                                {cardStatus === 'active' ? 'Block all transactions temporarily' : 'Enable card transactions'}
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={theme.textLight} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            backgroundColor: theme.cardAlt,
                            borderRadius: borderRadius.lg,
                            padding: spacing.base,
                            marginBottom: spacing.sm,
                        }}
                    >
                        <View style={{
                            width: 44,
                            height: 44,
                            borderRadius: borderRadius.md,
                            backgroundColor: theme.primaryFaded,
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: spacing.md,
                        }}>
                            <Ionicons name="key-outline" size={24} color={theme.primary} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={{
                                fontSize: typography.fontSize.base,
                                fontWeight: typography.fontWeight.semibold,
                                color: theme.text,
                                marginBottom: 2,
                            }}>
                                Change PIN
                            </Text>
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                color: theme.textSecondary,
                            }}>
                                Update your card PIN
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={theme.textLight} />
                    </TouchableOpacity>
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
                    <Text style={{
                        fontSize: typography.fontSize.lg,
                        fontWeight: typography.fontWeight.bold,
                        color: theme.text,
                        marginBottom: spacing.base,
                    }}>
                        Recent Transactions
                    </Text>

                    {transactions.slice(0, 5).map((txn, index) => (
                        <View
                            key={txn.id}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                paddingVertical: spacing.md,
                                borderBottomWidth: index < 4 ? 1 : 0,
                                borderBottomColor: theme.divider,
                            }}
                        >
                            <View style={{
                                width: 40,
                                height: 40,
                                borderRadius: borderRadius.md,
                                backgroundColor: theme.cardAlt,
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: spacing.md,
                            }}>
                                <Ionicons
                                    name={getTransactionIcon(txn.type) as any}
                                    size={20}
                                    color={theme.textSecondary}
                                />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={{
                                    fontSize: typography.fontSize.base,
                                    fontWeight: typography.fontWeight.semibold,
                                    color: theme.text,
                                    marginBottom: 2,
                                }}>
                                    {txn.merchant}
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
                                color: txn.type === 'refund' ? theme.success : theme.text,
                            }}>
                                {txn.amount > 0 ? '+' : ''}{txn.currency} {Math.abs(txn.amount).toFixed(2)}
                            </Text>
                        </View>
                    ))}

                    <TouchableOpacity
                        style={{
                            alignItems: 'center',
                            paddingVertical: spacing.md,
                            marginTop: spacing.sm,
                        }}
                    >
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            fontWeight: typography.fontWeight.semibold,
                            color: theme.primary,
                        }}>
                            View All Transactions
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
};
