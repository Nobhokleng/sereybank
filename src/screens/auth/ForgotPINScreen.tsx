import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme';
import { Header, Button, OTPInput, PINPad } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface ForgotPINScreenProps {
    onBack: () => void;
    onSuccess: () => void;
}

type Step = 'verify' | 'otp' | 'newPIN' | 'confirmPIN' | 'success';

export const ForgotPINScreen = ({ onBack, onSuccess }: ForgotPINScreenProps) => {
    const { theme } = useTheme();
    const [step, setStep] = useState<Step>('verify');
    const [otp, setOtp] = useState('');
    const [newPIN, setNewPIN] = useState('');
    const [confirmPIN, setConfirmPIN] = useState('');
    const [loading, setLoading] = useState(false);
    const pinLength = 4; // Default to 4 digits
    const phoneNumber = '+855 12 *** 678'; // Masked phone number from user profile

    const handleSendOTP = async () => {
        setLoading(true);
        // Simulate OTP sending
        await new Promise(resolve => setTimeout(resolve, 1500));
        setLoading(false);
        setStep('otp');
    };

    const handleVerifyOTP = async () => {
        if (otp.length !== 6) {
            return;
        }

        setLoading(true);
        // Simulate OTP verification
        await new Promise(resolve => setTimeout(resolve, 1000));
        setLoading(false);
        setStep('newPIN');
    };

    const handleNewPIN = () => {
        if (newPIN.length !== pinLength) {
            return;
        }
        setStep('confirmPIN');
    };

    const handleConfirmPIN = async () => {
        if (confirmPIN.length !== pinLength) {
            return;
        }
        if (newPIN !== confirmPIN) {
            // Show error
            setConfirmPIN('');
            return;
        }

        setLoading(true);
        // Simulate PIN reset
        await new Promise(resolve => setTimeout(resolve, 1500));
        setLoading(false);
        setStep('success');
    };

    const renderVerifyStep = () => (
        <>
            <View style={{ alignItems: 'center', marginBottom: spacing['2xl'] }}>
                <View style={{
                    width: 80,
                    height: 80,
                    borderRadius: 40,
                    backgroundColor: theme.primaryFaded,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: spacing.md,
                }}>
                    <Ionicons name="shield-checkmark-outline" size={40} color={theme.primary} />
                </View>
                <Text style={{
                    fontSize: typography.fontSize.xl,
                    fontWeight: typography.fontWeight.bold,
                    color: theme.text,
                    marginBottom: spacing.xs,
                }}>
                    Reset Your PIN
                </Text>
                <Text style={{
                    fontSize: typography.fontSize.sm,
                    color: theme.textSecondary,
                    textAlign: 'center',
                }}>
                    We need to verify your identity before resetting your PIN
                </Text>
            </View>

            <View style={{
                backgroundColor: theme.card,
                borderRadius: borderRadius.lg,
                padding: spacing.base,
                marginBottom: spacing.xl,
            }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md }}>
                    <View style={{
                        width: 40,
                        height: 40,
                        borderRadius: borderRadius.md,
                        backgroundColor: theme.primaryFaded,
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                        <Ionicons name="phone-portrait-outline" size={20} color={theme.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            color: theme.textSecondary,
                            marginBottom: 2,
                        }}>
                            Verification via SMS
                        </Text>
                        <Text style={{
                            fontSize: typography.fontSize.base,
                            fontWeight: typography.fontWeight.semibold,
                            color: theme.text,
                        }}>
                            {phoneNumber}
                        </Text>
                    </View>
                </View>
                <Text style={{
                    fontSize: typography.fontSize.xs,
                    color: theme.textLight,
                }}>
                    A verification code will be sent to your registered phone number
                </Text>
            </View>

            <View style={{ marginTop: spacing.md }}>
                <Button onPress={handleSendOTP} disabled={loading}>
                    {loading ? 'Sending...' : 'Send Verification Code'}
                </Button>
            </View>
        </>
    );

    const renderOTPStep = () => (
        <>
            <View style={{ alignItems: 'center', marginBottom: spacing['2xl'] }}>
                <View style={{
                    width: 80,
                    height: 80,
                    borderRadius: 40,
                    backgroundColor: theme.primaryFaded,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: spacing.md,
                }}>
                    <Ionicons name="chatbox-ellipses-outline" size={40} color={theme.primary} />
                </View>
                <Text style={{
                    fontSize: typography.fontSize.xl,
                    fontWeight: typography.fontWeight.bold,
                    color: theme.text,
                    marginBottom: spacing.xs,
                }}>
                    Enter Verification Code
                </Text>
                <Text style={{
                    fontSize: typography.fontSize.sm,
                    color: theme.textSecondary,
                    textAlign: 'center',
                }}>
                    We've sent a 6-digit code to{'\n'}{phoneNumber}
                </Text>
            </View>

            <View style={{ marginBottom: spacing.xl }}>
                <OTPInput
                    length={6}
                    value={otp}
                    onChange={setOtp}
                />
            </View>

            <View style={{ marginBottom: spacing.md }}>
                <Button onPress={handleVerifyOTP} disabled={loading || otp.length !== 6}>
                    {loading ? 'Verifying...' : 'Verify Code'}
                </Button>
            </View>

            <TouchableOpacity onPress={handleSendOTP} style={{ alignItems: 'center' }}>
                <Text style={{
                    fontSize: typography.fontSize.sm,
                    color: theme.primary,
                    fontWeight: typography.fontWeight.semibold,
                }}>
                    Resend Code
                </Text>
            </TouchableOpacity>
        </>
    );

    const renderNewPINStep = () => (
        <>
            <View style={{ alignItems: 'center', marginBottom: spacing['2xl'] }}>
                <Text style={{
                    fontSize: typography.fontSize.xl,
                    fontWeight: typography.fontWeight.bold,
                    color: theme.text,
                    marginBottom: spacing.xs,
                }}>
                    Create New PIN
                </Text>
                <Text style={{
                    fontSize: typography.fontSize.sm,
                    color: theme.textSecondary,
                    textAlign: 'center',
                }}>
                    Enter a 4-digit PIN for quick access to your account
                </Text>
            </View>

            <PINPad
                value={newPIN}
                onChange={setNewPIN}
                pinLength={pinLength}
            />
        </>
    );

    const renderConfirmPINStep = () => (
        <>
            <View style={{ alignItems: 'center', marginBottom: spacing['2xl'] }}>
                <Text style={{
                    fontSize: typography.fontSize.xl,
                    fontWeight: typography.fontWeight.bold,
                    color: theme.text,
                    marginBottom: spacing.xs,
                }}>
                    Confirm Your PIN
                </Text>
                <Text style={{
                    fontSize: typography.fontSize.sm,
                    color: theme.textSecondary,
                    textAlign: 'center',
                }}>
                    Please re-enter your PIN to confirm
                </Text>
            </View>

            <PINPad
                value={confirmPIN}
                onChange={setConfirmPIN}
                pinLength={pinLength}
            />

            {confirmPIN.length === pinLength && newPIN !== confirmPIN && (
                <View style={{
                    backgroundColor: theme.errorLight,
                    borderRadius: borderRadius.md,
                    padding: spacing.md,
                    marginTop: spacing.md,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: spacing.sm,
                }}>
                    <Ionicons name="close-circle" size={20} color={theme.error} />
                    <Text style={{
                        fontSize: typography.fontSize.sm,
                        color: theme.error,
                    }}>
                        PINs do not match. Please try again.
                    </Text>
                </View>
            )}
        </>
    );

    const renderSuccessStep = () => (
        <View style={{ alignItems: 'center', paddingVertical: spacing['4xl'] }}>
            <View style={{
                width: 100,
                height: 100,
                borderRadius: 50,
                backgroundColor: theme.successLight,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: spacing.xl,
            }}>
                <Ionicons name="checkmark-circle" size={64} color={theme.success} />
            </View>
            <Text style={{
                fontSize: typography.fontSize['2xl'],
                fontWeight: typography.fontWeight.bold,
                color: theme.text,
                marginBottom: spacing.sm,
            }}>
                PIN Reset Successful!
            </Text>
            <Text style={{
                fontSize: typography.fontSize.base,
                color: theme.textSecondary,
                textAlign: 'center',
                marginBottom: spacing['2xl'],
            }}>
                Your PIN has been successfully reset. You can now use your new PIN to access your account.
            </Text>
            <View style={{ width: '100%' }}>
                <Button onPress={onSuccess}>
                    Continue
                </Button>
            </View>
        </View>
    );

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header
                title=""
                onBack={step === 'success' ? undefined : onBack}
            />

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ padding: spacing.lg }}
            >
                {step === 'verify' && renderVerifyStep()}
                {step === 'otp' && renderOTPStep()}
                {step === 'newPIN' && renderNewPINStep()}
                {step === 'confirmPIN' && renderConfirmPINStep()}
                {step === 'success' && renderSuccessStep()}
            </ScrollView>
        </View>
    );
};
