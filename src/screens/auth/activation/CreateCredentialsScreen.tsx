import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../../theme';
import { Header, Input, Button } from '../../../components';
import { typography } from '../../../theme/typography';
import { spacing } from '../../../theme/spacing';

interface CreateCredentialsScreenProps {
    onContinue: () => void;
    onBack: () => void;
}

export const CreateCredentialsScreen = ({ onContinue, onBack }: CreateCredentialsScreenProps) => {
    const { theme } = useTheme();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const isValid = username.length >= 4 && password.length >= 8 && password === confirmPassword;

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
                />

                <Input
                    label="Password"
                    value={password}
                    onChange={setPassword}
                    placeholder="Create a strong password"
                    type="password"
                />

                <Input
                    label="Confirm Password"
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    placeholder="Re-enter password"
                    type="password"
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
