import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Modal } from 'react-native';
import { useTheme } from '../../theme';
import { Header, Button, PINPad } from '../../components';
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
    const [showAllTransactions, setShowAllTransactions] = useState(false);
    const [showPinChange, setShowPinChange] = useState(false);
    const [showStatusConfirm, setShowStatusConfirm] = useState(false);
    const [statusResultVisible, setStatusResultVisible] = useState(false);
    const [statusResultTitle, setStatusResultTitle] = useState('');
    const [statusResultMessage, setStatusResultMessage] = useState('');
    const [statusResultTone, setStatusResultTone] = useState<'success' | 'error'>('success');
    const [pinStep, setPinStep] = useState<'current' | 'new' | 'confirm'>('current');
    const [currentPin, setCurrentPin] = useState('');
    const [newPin, setNewPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [pinError, setPinError] = useState('');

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
        setShowStatusConfirm(true);
    };

    const handleConfirmToggleStatus = async () => {
        if (!selectedCard) return;
        setShowStatusConfirm(false);
        try {
            const newStatus = await CardStorage.toggleCardStatus(selectedCard.id);
            setCardStatus(newStatus);
            setStatusResultTitle('Success');
            setStatusResultMessage(`Card ${newStatus === 'blocked' ? 'frozen' : 'unfrozen'} successfully`);
            setStatusResultTone('success');
            setStatusResultVisible(true);
        } catch (error) {
            setStatusResultTitle('Error');
            setStatusResultMessage('Failed to update card status');
            setStatusResultTone('error');
            setStatusResultVisible(true);
        }
    };

    const resetPinFlow = () => {
        setShowPinChange(false);
        setPinStep('current');
        setCurrentPin('');
        setNewPin('');
        setConfirmPin('');
        setPinError('');
    };

    const handlePinContinue = async () => {
        if (!selectedCard) return;

        try {
            setPinError('');
            if (pinStep === 'current') {
                const storedPin = await CardStorage.getCardPin(selectedCard.id);
                if (currentPin !== storedPin) {
                    setPinError('Incorrect current PIN. Please try again.');
                    return;
                }
                setPinStep('new');
                return;
            }

            if (pinStep === 'new') {
                setPinStep('confirm');
                return;
            }

            if (newPin !== confirmPin) {
                setPinError('PIN does not match. Please confirm again.');
                return;
            }

            await CardStorage.setCardPin(selectedCard.id, newPin);
            Alert.alert('Success', 'Your card PIN has been updated.');
            resetPinFlow();
        } catch (error) {
            Alert.alert('Error', 'Failed to update card PIN');
        }
    };

    const handleChangePinPress = () => {
        setShowPinChange(true);
        setPinStep('current');
        setCurrentPin('');
        setNewPin('');
        setConfirmPin('');
        setPinError('');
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

    const visibleTransactions = showAllTransactions ? transactions : transactions.slice(0, 5);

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

            <Modal
                visible={showStatusConfirm}
                transparent
                animationType="fade"
                onRequestClose={() => setShowStatusConfirm(false)}
            >
                <View style={{
                    flex: 1,
                    backgroundColor: theme.overlay,
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: spacing.lg,
                }}>
                    <View style={{
                        width: '100%',
                        backgroundColor: theme.dashboardCard,
                        borderRadius: borderRadius.xl,
                        padding: spacing.lg,
                        borderWidth: 1.5,
                        borderColor: theme.dashboardCardBorder,
                        shadowColor: theme.shadow,
                        shadowOffset: { width: 0, height: 6 },
                        shadowOpacity: 0.25,
                        shadowRadius: 12,
                        elevation: 6,
                    }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md }}>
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
                                    name={cardStatus === 'active' ? 'lock-closed-outline' : 'lock-open-outline'}
                                    size={22}
                                    color={cardStatus === 'active' ? theme.error : theme.success}
                                />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={{
                                    fontSize: typography.fontSize.lg,
                                    fontWeight: typography.fontWeight.bold,
                                    color: theme.text,
                                }}>
                                    {cardStatus === 'active' ? 'Freeze Card' : 'Unfreeze Card'}
                                </Text>
                                <Text style={{
                                    fontSize: typography.fontSize.sm,
                                    color: theme.textSecondary,
                                    marginTop: 2,
                                }}>
                                    {cardStatus === 'active'
                                        ? 'A frozen card cannot be used for transactions.'
                                        : 'Unfreezing will allow transactions again.'}
                                </Text>
                            </View>
                        </View>
                        <View style={{ gap: spacing.sm }}>
                            <Button
                                onPress={handleConfirmToggleStatus}
                                style={{ backgroundColor: cardStatus === 'active' ? theme.error : theme.success }}
                                textColor="#FFFFFF"
                            >
                                {cardStatus === 'active' ? 'Freeze Card' : 'Unfreeze Card'}
                            </Button>
                            <Button
                                onPress={() => setShowStatusConfirm(false)}
                                variant="secondary"
                            >
                                Cancel
                            </Button>
                        </View>
                    </View>
                </View>
            </Modal>

            <Modal
                visible={statusResultVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setStatusResultVisible(false)}
            >
                <View style={{
                    flex: 1,
                    backgroundColor: theme.overlay,
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: spacing.lg,
                }}>
                    <View style={{
                        width: '100%',
                        backgroundColor: theme.dashboardCard,
                        borderRadius: borderRadius.xl,
                        padding: spacing.lg,
                        borderWidth: 1.5,
                        borderColor: theme.dashboardCardBorder,
                        shadowColor: theme.shadow,
                        shadowOffset: { width: 0, height: 6 },
                        shadowOpacity: 0.25,
                        shadowRadius: 12,
                        elevation: 6,
                    }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md }}>
                            <View style={{
                                width: 44,
                                height: 44,
                                borderRadius: borderRadius.md,
                                backgroundColor: statusResultTone === 'success' ? theme.successLight : theme.errorLight,
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: spacing.md,
                            }}>
                                <Ionicons
                                    name={statusResultTone === 'success' ? 'checkmark-circle-outline' : 'alert-circle-outline'}
                                    size={22}
                                    color={statusResultTone === 'success' ? theme.success : theme.error}
                                />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={{
                                    fontSize: typography.fontSize.lg,
                                    fontWeight: typography.fontWeight.bold,
                                    color: theme.text,
                                }}>
                                    {statusResultTitle}
                                </Text>
                                <Text style={{
                                    fontSize: typography.fontSize.sm,
                                    color: theme.textSecondary,
                                    marginTop: 2,
                                }}>
                                    {statusResultMessage}
                                </Text>
                            </View>
                        </View>
                        <Button onPress={() => setStatusResultVisible(false)}>
                            Done
                        </Button>
                    </View>
                </View>
            </Modal>

            <Modal
                visible={showPinChange}
                transparent
                animationType="fade"
                onRequestClose={resetPinFlow}
            >
                <View style={{
                    flex: 1,
                    backgroundColor: theme.overlay,
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: spacing.lg,
                }}>
                    <View style={{
                        width: '100%',
                        backgroundColor: theme.dashboardCard,
                        borderRadius: borderRadius.xl,
                        padding: spacing.lg,
                        borderWidth: 1.5,
                        borderColor: theme.dashboardCardBorder,
                        shadowColor: theme.shadow,
                        shadowOffset: { width: 0, height: 6 },
                        shadowOpacity: 0.25,
                        shadowRadius: 12,
                        elevation: 6,
                    }}>
                        <Text style={{
                            fontSize: typography.fontSize.lg,
                            fontWeight: typography.fontWeight.bold,
                            color: theme.text,
                            marginBottom: spacing.sm,
                            textAlign: 'center',
                        }}>
                            Change Card PIN
                        </Text>
                        {pinError ? (
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                color: theme.error,
                                marginBottom: spacing.sm,
                                textAlign: 'center',
                            }}>
                                {pinError}
                            </Text>
                        ) : null}
                        <PINPad
                            value={pinStep === 'current' ? currentPin : pinStep === 'new' ? newPin : confirmPin}
                            onChange={pinStep === 'current' ? setCurrentPin : pinStep === 'new' ? setNewPin : setConfirmPin}
                            label={
                                pinStep === 'current'
                                    ? 'Enter your current card PIN'
                                    : pinStep === 'new'
                                        ? 'Enter your new card PIN'
                                        : 'Confirm your new card PIN'
                            }
                            pinLength={4}
                        />
                        <View style={{ marginTop: spacing.lg }}>
                            <Button
                                onPress={handlePinContinue}
                                disabled={(pinStep === 'current' ? currentPin : pinStep === 'new' ? newPin : confirmPin).length < 4}
                            >
                                {pinStep === 'confirm' ? 'Update PIN' : 'Continue'}
                            </Button>
                            <Button
                                onPress={resetPinFlow}
                                variant="secondary"
                                style={{ marginTop: spacing.sm }}
                            >
                                Cancel
                            </Button>
                        </View>
                    </View>
                </View>
            </Modal>

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ padding: spacing.lg }}
            >
                {/* Card Visual */}
                <View style={{
                    backgroundColor: theme.dashboardCard,
                    borderRadius: borderRadius.xl,
                    padding: spacing.xl,
                    marginBottom: spacing.lg,
                    shadowColor: theme.primary,
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.3,
                    shadowRadius: 8,
                    elevation: 4,
                    minHeight: 200,
                    borderWidth: 1.5,
                    borderColor: cardStatus === 'blocked' ? theme.error : theme.dashboardCardBorder,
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
                        <Ionicons name={getCardNetworkIcon(selectedCard.cardNetwork) as any} size={40} color="#FFFFFF" />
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
                    backgroundColor: theme.dashboardCard,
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
                            backgroundColor: theme.dashboardCardAlt,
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
                        onPress={handleChangePinPress}
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            backgroundColor: theme.dashboardCardAlt,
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
                    backgroundColor: theme.dashboardCard,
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

                    {visibleTransactions.length === 0 ? (
                        <View style={{
                            alignItems: 'center',
                            paddingVertical: spacing.lg,
                        }}>
                            <Ionicons name="receipt-outline" size={40} color={theme.textLight} />
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                color: theme.textSecondary,
                                marginTop: spacing.sm,
                            }}>
                                No transactions found for this card
                            </Text>
                        </View>
                    ) : (
                        visibleTransactions.map((txn, index) => (
                            <View
                                key={txn.id}
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    paddingVertical: spacing.md,
                                    borderBottomWidth: index < visibleTransactions.length - 1 ? 1 : 0,
                                    borderBottomColor: theme.divider,
                                }}
                            >
                                <View style={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: borderRadius.md,
                                    backgroundColor: theme.dashboardCardAlt,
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
                        ))
                    )}

                    {transactions.length > 5 && (
                        <TouchableOpacity
                            onPress={() => setShowAllTransactions(!showAllTransactions)}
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
                                {showAllTransactions ? 'Show Less' : 'View All Transactions'}
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>
            </ScrollView>
        </View>
    );
};
