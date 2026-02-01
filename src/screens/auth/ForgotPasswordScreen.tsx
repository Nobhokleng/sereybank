import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme';
import { Header, Input, Button, OTPInput } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface ForgotPasswordScreenProps {
    onBack: () => void;
    onSuccess: () => void;
}

type Step = 'phone' | 'otp' | 'newPassword' | 'success';

export const ForgotPasswordScreen = ({ onBack, onSuccess }: ForgotPasswordScreenProps) => {
    const { theme } = useTheme();
    const [step, setStep] = useState<Step>('phone');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSendOTP = async () => {
        if (!phoneNumber || phoneNumber.length < 10) {
            return;
        }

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
        setStep('newPassword');
    };

    const handleResetPassword = async () => {
        if (!newPassword || newPassword.length < 8) {
            return;
        }
        if (newPassword !== confirmPassword) {
            return;
        }

        setLoading(true);
        // Simulate password reset
        await new Promise(resolve => setTimeout(resolve, 1500));
        setLoading(false);
        setStep('success');
    };

    const renderPhoneStep = () => (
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
                    <Ionicons name="lock-closed-outline" size={40} color={theme.primary} />
                </View>
                <Text style={{
                    fontSize: typography.fontSize.xl,
                    fontWeight: typography.fontWeight.bold,
                    color: theme.text,
                    marginBottom: spacing.xs,
                }}>
                    Forgot Password?
                </Text>
                <Text style={{
                    fontSize: typography.fontSize.sm,
                    color: theme.textSecondary,
                    textAlign: 'center',
                }}>
                    Enter your registered phone number to receive a verification code
                </Text>
            </View>

            <Input
                label="Phone Number"
                value={phoneNumber}
                onChange={setPhoneNumber}
                placeholder="+855 12 345 678"
                keyboardType="phone-pad"
                icon={<Ionicons name="phone-portrait-outline" size={20} color={theme.textSecondary} />}
            />

            <View style={{ marginTop: spacing.xl }}>
                <Button onPress={handleSendOTP} disabled={loading || phoneNumber.length < 10}>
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

    const renderNewPasswordStep = () => (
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
                    <Ionicons name="key-outline" size={40} color={theme.primary} />
                </View>
                <Text style={{
                    fontSize: typography.fontSize.xl,
                    fontWeight: typography.fontWeight.bold,
                    color: theme.text,
                    marginBottom: spacing.xs,
                }}>
                    Create New Password
                </Text>
                <Text style={{
                    fontSize: typography.fontSize.sm,
                    color: theme.textSecondary,
                    textAlign: 'center',
                }}>
                    Your password must be at least 8 characters with uppercase, lowercase, number, and special character
                </Text>
            </View>

            <View style={{ marginBottom: spacing.base }}>
                <Input
                    label="New Password"
                    value={newPassword}
                    onChange={setNewPassword}
                    placeholder="Enter new password"
                    type={showPassword ? 'text' : 'password'}
                    icon={<Ionicons name="lock-closed-outline" size={20} color={theme.textSecondary} />}
                    rightIcon={
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                            <Ionicons
                                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                                size={20}
                                color={theme.textSecondary}
                            />
                        </TouchableOpacity>
                    }
                />
            </View>

            <Input
                label="Confirm Password"
                value={confirmPassword}
                onChange={setConfirmPassword}
                placeholder="Re-enter new password"
                type={showConfirmPassword ? 'text' : 'password'}
                icon={<Ionicons name="lock-closed-outline" size={20} color={theme.textSecondary} />}
                rightIcon={
                    <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                        <Ionicons
                            name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'}
                            size={20}
                            color={theme.textSecondary}
                        />
                    </TouchableOpacity>
                }
            />

            {/* Password Requirements */}
            <View style={{
                backgroundColor: theme.cardAlt,
                borderRadius: borderRadius.md,
                padding: spacing.md,
                marginTop: spacing.md,
            }}>
                <Text style={{
                    fontSize: typography.fontSize.xs,
                    fontWeight: typography.fontWeight.semibold,
                    color: theme.textSecondary,
                    marginBottom: spacing.xs,
                }}>
                    Password Requirements:
                </Text>
                <View style={{ gap: 4 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                        <Ionicons
                            name={newPassword.length >= 8 ? 'checkmark-circle' : 'close-circle'}
                            size={16}
                            color={newPassword.length >= 8 ? theme.success : theme.textLight}
                        />
                        <Text style={{ fontSize: typography.fontSize.xs, color: theme.textSecondary }}>
                            At least 8 characters
                        </Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                        <Ionicons
                            name={/[A-Z]/.test(newPassword) ? 'checkmark-circle' : 'close-circle'}
                            size={16}
                            color={/[A-Z]/.test(newPassword) ? theme.success : theme.textLight}
                        />
                        <Text style={{ fontSize: typography.fontSize.xs, color: theme.textSecondary }}>
                            One uppercase letter
                        </Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                        <Ionicons
                            name={/[a-z]/.test(newPassword) ? 'checkmark-circle' : 'close-circle'}
                            size={16}
                            color={/[a-z]/.test(newPassword) ? theme.success : theme.textLight}
                        />
                        <Text style={{ fontSize: typography.fontSize.xs, color: theme.textSecondary }}>
                            One lowercase letter
                        </Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                        <Ionicons
                            name={/[0-9]/.test(newPassword) ? 'checkmark-circle' : 'close-circle'}
                            size={16}
                            color={/[0-9]/.test(newPassword) ? theme.success : theme.textLight}
                        />
                        <Text style={{ fontSize: typography.fontSize.xs, color: theme.textSecondary }}>
                            One number
                        </Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                        <Ionicons
                            name={/[!@#$%^&*]/.test(newPassword) ? 'checkmark-circle' : 'close-circle'}
                            size={16}
                            color={/[!@#$%^&*]/.test(newPassword) ? theme.success : theme.textLight}
                        />
                        <Text style={{ fontSize: typography.fontSize.xs, color: theme.textSecondary }}>
                            One special character (!@#$%^&*)
                        </Text>
                    </View>
                </View>
            </View>

            <View style={{ marginTop: spacing.xl }}>
                <Button
                    onPress={handleResetPassword}
                    disabled={loading || newPassword.length < 8 || newPassword !== confirmPassword}
                >
                    {loading ? 'Resetting...' : 'Reset Password'}
                </Button>
            </View>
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
                Password Reset Successful!
            </Text>
            <Text style={{
                fontSize: typography.fontSize.base,
                color: theme.textSecondary,
                textAlign: 'center',
                marginBottom: spacing['2xl'],
            }}>
                Your password has been successfully reset. You can now log in with your new password.
            </Text>
            <View style={{ width: '100%' }}>
                <Button onPress={onSuccess}>
                    Go to Login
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
                {step === 'phone' && renderPhoneStep()}
                {step === 'otp' && renderOTPStep()}
                {step === 'newPassword' && renderNewPasswordStep()}
                {step === 'success' && renderSuccessStep()}
            </ScrollView>
        </View>
    );
};
