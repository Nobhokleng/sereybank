import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../../theme';
import { Header, Input, Button } from '../../../components';
import { typography } from '../../../theme/typography';
import { spacing, borderRadius } from '../../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface CreateCredentialsScreenProps {
    onContinue: () => void;
    onBack: () => void;
}

export const CreateCredentialsScreen = ({ onContinue, onBack }: CreateCredentialsScreenProps) => {
    const { theme } = useTheme();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Password validation rules
    const hasMinLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const passwordsMatch = password === confirmPassword && confirmPassword.length > 0;

    const isValid = username.length >= 4 && hasMinLength && hasUpperCase && hasLowerCase && hasNumber && passwordsMatch;

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Setup Login" onBack={onBack} />

            <View style={{ flex: 1, padding: spacing.lg }}>
                <Text style={{
                    fontSize: typography.fontSize['xl'],
                    fontWeight: typography.fontWeight.bold,
                    color: theme.text,
                    marginBottom: spacing.sm,
                }}>
                    Create Your Login
                </Text>

                <Text style={{
                    fontSize: typography.fontSize.base,
                    color: theme.textSecondary,
                    marginBottom: spacing['2xl'],
                }}>
                    Set up a username and password to secure your account.
                </Text>

                <Input
                    label="Username"
                    value={username}
                    onChange={setUsername}
                    placeholder="Choose a username"
                    autoCapitalize="none"
                    required
                    error={username.length > 0 && username.length < 4 ? "Username must be at least 4 characters" : undefined}
                />

                <Input
                    label="Password"
                    value={password}
                    onChange={setPassword}
                    placeholder="Create a strong password"
                    type="password"
                    required
                />

                {/* Password Requirements */}
                {password.length > 0 && (
                    <View style={{
                        backgroundColor: theme.cardAlt,
                        borderRadius: borderRadius.md,
                        padding: spacing.md,
                        marginTop: -spacing.sm,
                        marginBottom: spacing.base,
                        borderWidth: 1,
                        borderColor: theme.border,
                    }}>
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            fontWeight: typography.fontWeight.semibold,
                            color: theme.textSecondary,
                            marginBottom: spacing.sm,
                        }}>
                            Password Requirements:
                        </Text>
                        <PasswordRequirement met={hasMinLength} text="At least 8 characters" theme={theme} />
                        <PasswordRequirement met={hasUpperCase} text="One uppercase letter (A-Z)" theme={theme} />
                        <PasswordRequirement met={hasLowerCase} text="One lowercase letter (a-z)" theme={theme} />
                        <PasswordRequirement met={hasNumber} text="One number (0-9)" theme={theme} />
                    </View>
                )}

                <Input
                    label="Confirm Password"
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    placeholder="Re-enter password"
                    type="password"
                    required
                    error={confirmPassword.length > 0 && !passwordsMatch ? "Passwords do not match" : undefined}
                />

                <View style={{ marginTop: spacing.xl }}>
                    <Button onPress={onContinue} disabled={!isValid}>
                        Continue
                    </Button>
                </View>
            </View>
        </View>
    );
};

// Helper component for password requirements
const PasswordRequirement = ({ met, text, theme }: { met: boolean; text: string; theme: any }) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
        <Ionicons
            name={met ? 'checkmark-circle' : 'close-circle'}
            size={16}
            color={met ? theme.success : theme.textLight}
        />
        <Text style={{
            fontSize: typography.fontSize.sm,
            color: met ? theme.success : theme.textSecondary,
            marginLeft: spacing.xs,
        }}>
            {text}
        </Text>
    </View>
);
