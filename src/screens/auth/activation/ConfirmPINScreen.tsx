import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../../theme';
import { Header, PINPad } from '../../../components';
import { typography } from '../../../theme/typography';
import { spacing } from '../../../theme/spacing';

interface ConfirmPINScreenProps {
    originalPin: string;
    onConfirm: () => void;
    onBack: () => void;
}

export const ConfirmPINScreen = ({ originalPin, onConfirm, onBack }: ConfirmPINScreenProps) => {
    const { theme } = useTheme();
    const [pin, setPin] = useState('');
    const [error, setError] = useState(false);

    React.useEffect(() => {
        if (pin.length === 6) {
            if (pin === originalPin) {
                setTimeout(onConfirm, 400);
            } else {
                setError(true);
                setTimeout(() => {
                    setPin('');
                    setError(false);
                }, 1000);
            }
        }
    }, [pin]);

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Confirm PIN" onBack={onBack} />

            <View style={{ flex: 1, padding: spacing.lg, justifyContent: 'center' }}>
                <Text style={{
                    fontSize: typography.fontSize['xl'],
                    fontWeight: typography.fontWeight.bold,
                    color: theme.text,
                    marginBottom: spacing.sm,
                    textAlign: 'center',
                }}>
                    Confirm Your PIN
                </Text>

                <PINPad
                    value={pin}
                    onChange={setPin}
                    label={error ? "PINs don't match, try again" : "Re-enter your 6-digit PIN"}
                />

                {error && (
                    <Text style={{ color: theme.error, textAlign: 'center', marginTop: spacing.md }}>
                        PINs do not match
                    </Text>
                )}
            </View>
        </View>
    );
};
