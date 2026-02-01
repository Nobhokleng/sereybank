import React, { useRef, useEffect } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { useTheme } from '../theme';
import { typography, spacing, borderRadius } from '../theme/spacing';

interface OTPInputProps {
    length?: number;
    value: string;
    onChange: (text: string) => void;
}

export const OTPInput = ({ length = 6, value, onChange }: OTPInputProps) => {
    const { theme } = useTheme();
    const inputRefs = useRef<(TextInput | null)[]>([]);
    const digits = value.split('');

    const handleChange = (text: string, index: number) => {
        if (!/^\d?$/.test(text)) return;

        const newDigits = [...digits];
        newDigits[index] = text;
        onChange(newDigits.join(''));

        if (text && index < length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    return (
        <View style={{ flexDirection: 'row', gap: spacing.sm, justifyContent: 'center' }}>
            {Array.from({ length }).map((_, index) => (
                <TextInput
                    key={index}
                    ref={(ref) => (inputRefs.current[index] = ref)}
                    maxLength={1}
                    keyboardType="numeric"
                    value={digits[index] || ''}
                    onChangeText={(text) => handleChange(text, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    style={{
                        width: 48,
                        height: 56,
                        borderRadius: borderRadius.md,
                        borderWidth: 2,
                        borderColor: digits[index] ? theme.primary : theme.inputBorder,
                        textAlign: 'center',
                        fontSize: typography.fontSize['4xl'],
                        fontWeight: typography.fontWeight.bold,
                        color: theme.text,
                        backgroundColor: digits[index] ? theme.primaryFaded : theme.inputBg,
                    }}
                />
            ))}
        </View>
    );
};
