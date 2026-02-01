import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../../theme';
import { Header, PINPad } from '../../../components';
import { typography } from '../../../theme/typography';
import { spacing } from '../../../theme/spacing';

interface CreatePINScreenProps {
    onContinue: (pin: string) => void;
    onBack: () => void;
}

export const CreatePINScreen = ({ onContinue, onBack }: CreatePINScreenProps) => {
    const { theme } = useTheme();
    const [pin, setPin] = useState('');

    React.useEffect(() => {
        if (pin.length === 6) {
            setTimeout(() => onContinue(pin), 400);
        }
    }, [pin]);

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Set PIN" onBack={onBack} />

            <View style={{ flex: 1, padding: spacing.lg, justifyContent: 'center' }}>
                <Text style={{
                    fontSize: typography.fontSize['xl'],
                    fontWeight: typography.fontWeight.bold,
                    color: theme.text,
                    marginBottom: spacing.sm,
                    textAlign: 'center',
                }}>
                    Create Your PIN
                </Text>

                <PINPad
                    value={pin}
                    onChange={setPin}
                    label="Set a 6-digit PIN for quick access"
                />
            </View>
        </View>
    );
};
