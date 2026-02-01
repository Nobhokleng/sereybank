import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../../theme';
import { Header, Input, Button } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { Beneficiary, BeneficiaryStorage } from '../../utils/beneficiaryStorage';

interface AddBeneficiaryScreenProps {
    onBack: () => void;
    onSuccess: () => void;
    editBeneficiary?: Beneficiary;
}

const CAMBODIAN_BANKS = [
    { code: 'OWN', name: 'Same Bank' },
    { code: 'ABA', name: 'ABA Bank' },
    { code: 'ACLEDA', name: 'ACLEDA Bank' },
    { code: 'CANADIA', name: 'Canadia Bank' },
    { code: 'WING', name: 'Wing Bank' },
    { code: 'PRINCE', name: 'Prince Bank' },
    { code: 'PHILLIP', name: 'Phillip Bank' },
    { code: 'BAKONG', name: 'Bakong Wallet' },
];

export const AddBeneficiaryScreen = ({ onBack, onSuccess, editBeneficiary }: AddBeneficiaryScreenProps) => {
    const { theme } = useTheme();
    const [name, setName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [nickname, setNickname] = useState('');
    const [selectedBank, setSelectedBank] = useState<typeof CAMBODIAN_BANKS[0] | null>(null);
    const [showBankPicker, setShowBankPicker] = useState(false);
    const [validating, setValidating] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (editBeneficiary) {
            setName(editBeneficiary.name);
            setAccountNumber(editBeneficiary.accountNumber);
            setNickname(editBeneficiary.nickname || '');
            const bank = CAMBODIAN_BANKS.find(b => b.name === editBeneficiary.bankName);
            setSelectedBank(bank || null);
        }
    }, [editBeneficiary]);

    const validateAccount = async () => {
        if (!accountNumber || !selectedBank) return;

        setValidating(true);
        // Simulate account validation with delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Mock validation - in real app, would call API
        const mockNames = ['Sokha Vann', 'Dara Chan', 'Sophea Kim', 'Bopha Rath', 'Veasna Ly'];
        const validatedName = mockNames[Math.floor(Math.random() * mockNames.length)];

        setName(validatedName);
        setValidating(false);
        Alert.alert('Account Verified', `Account holder: ${validatedName}`);
    };

    const handleSave = async () => {
        // Validation
        if (!name.trim()) {
            Alert.alert('Error', 'Account holder name is required');
            return;
        }
        if (!accountNumber.trim()) {
            Alert.alert('Error', 'Account number is required');
            return;
        }
        if (!selectedBank) {
            Alert.alert('Error', 'Please select a bank');
            return;
        }

        try {
            setSaving(true);

            const beneficiaryData = {
                name: name.trim(),
                accountNumber: accountNumber.trim(),
                bankName: selectedBank.name,
                bankCode: selectedBank.code,
                nickname: nickname.trim() || undefined,
                type: (selectedBank.code === 'OWN' ? 'own-bank' :
                       selectedBank.code === 'BAKONG' ? 'bakong' :
                       'other-bank') as 'own-bank' | 'other-bank' | 'bakong',
            };

            if (editBeneficiary) {
                await BeneficiaryStorage.update(editBeneficiary.id, beneficiaryData);
            } else {
                await BeneficiaryStorage.save(beneficiaryData);
            }

            Alert.alert(
                'Success',
                `Beneficiary ${editBeneficiary ? 'updated' : 'added'} successfully`,
                [{ text: 'OK', onPress: onSuccess }]
            );
        } catch (error) {
            Alert.alert('Error', 'Failed to save beneficiary. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header
                title={editBeneficiary ? 'Edit Beneficiary' : 'Add Beneficiary'}
                onBack={onBack}
            />

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ padding: spacing.lg }}
            >
                {/* Bank Selection */}
                <View style={{ marginBottom: spacing.base }}>
                    <Text style={{
                        fontSize: typography.fontSize.sm,
                        fontWeight: typography.fontWeight.semibold,
                        color: theme.textSecondary,
                        marginBottom: 6,
                    }}>
                        Select Bank
                    </Text>
                    <TouchableOpacity
                        onPress={() => setShowBankPicker(!showBankPicker)}
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            backgroundColor: theme.inputBg,
                            borderRadius: borderRadius.md,
                            borderWidth: 1.5,
                            borderColor: theme.inputBorder,
                            paddingHorizontal: spacing.md,
                            paddingVertical: spacing.md,
                        }}
                    >
                        <Ionicons name="business-outline" size={20} color={theme.textSecondary} style={{ marginRight: spacing.sm }} />
                        <Text style={{
                            flex: 1,
                            fontSize: typography.fontSize.base,
                            color: selectedBank ? theme.text : theme.textLight,
                        }}>
                            {selectedBank ? selectedBank.name : 'Choose bank...'}
                        </Text>
                        <Ionicons name={showBankPicker ? "chevron-up" : "chevron-down"} size={20} color={theme.textSecondary} />
                    </TouchableOpacity>
                </View>

                {/* Bank Picker */}
                {showBankPicker && (
                    <View style={{
                        backgroundColor: theme.card,
                        borderRadius: borderRadius.md,
                        marginBottom: spacing.base,
                        borderWidth: 1,
                        borderColor: theme.border,
                    }}>
                        {CAMBODIAN_BANKS.map((bank, index) => (
                            <TouchableOpacity
                                key={bank.code}
                                onPress={() => {
                                    setSelectedBank(bank);
                                    setShowBankPicker(false);
                                }}
                                style={{
                                    padding: spacing.md,
                                    borderBottomWidth: index < CAMBODIAN_BANKS.length - 1 ? 1 : 0,
                                    borderBottomColor: theme.divider,
                                    backgroundColor: selectedBank?.code === bank.code ? theme.primaryFaded : 'transparent',
                                }}
                            >
                                <Text style={{
                                    fontSize: typography.fontSize.base,
                                    color: selectedBank?.code === bank.code ? theme.primary : theme.text,
                                    fontWeight: selectedBank?.code === bank.code ? typography.fontWeight.semibold : typography.fontWeight.regular,
                                }}>
                                    {bank.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}

                {/* Account Number */}
                <View style={{ marginBottom: spacing.base }}>
                    <Input
                        label="Account Number"
                        value={accountNumber}
                        onChange={setAccountNumber}
                        placeholder="Enter account number"
                        keyboardType="numeric"
                        icon={<Ionicons name="card-outline" size={20} color={theme.textSecondary} />}
                        editable={!editBeneficiary}
                    />
                    {!editBeneficiary && accountNumber.length >= 10 && selectedBank && (
                        <TouchableOpacity
                            onPress={validateAccount}
                            disabled={validating}
                            style={{
                                marginTop: spacing.sm,
                                alignSelf: 'flex-start',
                            }}
                        >
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                color: theme.primary,
                                fontWeight: typography.fontWeight.semibold,
                            }}>
                                {validating ? 'Validating...' : 'Verify Account'}
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* Account Holder Name */}
                <Input
                    label="Account Holder Name"
                    value={name}
                    onChange={setName}
                    placeholder="Account holder name"
                    icon={<Ionicons name="person-outline" size={20} color={theme.textSecondary} />}
                    editable={!validating}
                />

                {/* Nickname */}
                <Input
                    label="Nickname (Optional)"
                    value={nickname}
                    onChange={setNickname}
                    placeholder="e.g., Mom, Dad, Best Friend"
                    icon={<Ionicons name="pricetag-outline" size={20} color={theme.textSecondary} />}
                />

                {/* Info Box */}
                <View style={{
                    backgroundColor: theme.primaryFaded,
                    borderRadius: borderRadius.md,
                    padding: spacing.md,
                    marginTop: spacing.md,
                    flexDirection: 'row',
                    gap: spacing.sm,
                }}>
                    <Ionicons name="information-circle" size={20} color={theme.primary} style={{ marginTop: 2 }} />
                    <Text style={{
                        flex: 1,
                        fontSize: typography.fontSize.sm,
                        color: theme.text,
                        lineHeight: 20,
                    }}>
                        Saved beneficiaries make transfers faster. You can quickly select them without entering account details every time.
                    </Text>
                </View>

                {/* Save Button */}
                <View style={{ marginTop: spacing.xl }}>
                    <Button onPress={handleSave} disabled={saving || validating}>
                        {saving ? 'Saving...' : editBeneficiary ? 'Update Beneficiary' : 'Add Beneficiary'}
                    </Button>
                </View>
            </ScrollView>
        </View>
    );
};
