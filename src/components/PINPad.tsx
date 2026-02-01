import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';
import { typography, spacing, borderRadius } from '../theme/spacing';

interface PINPadProps {
    value: string;
    onChange: (pin: string) => void;
    label?: string;
}

export const PINPad = ({ value, onChange, label = 'Enter your PIN' }: PINPadProps) => {
    const { theme } = useTheme();
    const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'];

    const handlePress = (key: string | number) => {
        if (key === '') return;

        if (key === '⌫') {
            onChange(value.slice(0, -1));
        } else if (value.length < 6) {
            onChange(value + key);
        }
    };

    return (
        <View style={{ alignItems: 'center' }}>
            <Text style={{
                fontSize: typography.fontSize.lg,
                color: theme.textSecondary,
                marginBottom: spacing.xl,
                textAlign: 'center',
            }}>
                {label}
            </Text>

            {/* PIN Dots */}
            <View style={{
                flexDirection: 'row',
                gap: spacing.md,
                marginBottom: spacing['2xl'],
            }}>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                    <View
                        key={i}
                        style={{
                            width: 16,
                            height: 16,
                            borderRadius: 8,
                            backgroundColor: i < value.length ? theme.pinDotActive : theme.pinDotInactive,
                            transform: [{ scale: i < value.length ? 1.2 : 1 }],
                        }}
                    />
                ))}
            </View>

            {/* Keypad */}
            <View style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                width: 280,
                gap: spacing.md,
            }}>
                {keys.map((key, index) => (
                    <TouchableOpacity
                        key={index}
                        onPress={() => handlePress(key)}
                        disabled={key === ''}
                        style={{
                            width: 72,
                            height: 56,
                            borderRadius: borderRadius.lg,
                            backgroundColor: key === '' ? 'transparent' : theme.keypadBg,
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                        activeOpacity={0.6}
                    >
                        <Text style={{
                            fontSize: key === '⌫' ? 20 : typography.fontSize['5xl'],
                            fontWeight: typography.fontWeight.semibold,
                            color: theme.text,
                        }}>
                            {key}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};
