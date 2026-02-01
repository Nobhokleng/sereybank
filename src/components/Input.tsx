import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, StyleSheet, TextInputProps } from 'react-native';
import { useTheme } from '../theme';
import { typography, spacing, borderRadius } from '../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface InputProps extends Omit<TextInputProps, 'style' | 'onChange'> {
    label?: string;
    value: string;
    onChange: (text: string) => void;
    placeholder?: string;
    type?: 'text' | 'password';
    icon?: React.ReactNode;
}

export const Input = ({
    label,
    value,
    onChange,
    placeholder,
    type = 'text',
    icon,
    ...props
}: InputProps) => {
    const { theme } = useTheme();
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';

    return (
        <View style={{ marginBottom: spacing.base }}>
            {label && (
                <Text style={{
                    fontSize: typography.fontSize.sm,
                    fontWeight: typography.fontWeight.semibold,
                    color: theme.textSecondary,
                    marginBottom: 6,
                }}>
                    {label}
                </Text>
            )}
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1.5,
                borderColor: theme.inputBorder,
                borderRadius: borderRadius.md,
                paddingHorizontal: spacing.md,
                backgroundColor: theme.inputBg,
            }}>
                {icon && <View style={{ marginRight: spacing.sm }}>{icon}</View>}
                <TextInput
                    value={value}
                    onChangeText={onChange}
                    placeholder={placeholder}
                    placeholderTextColor={theme.textLight}
                    secureTextEntry={isPassword && !showPassword}
                    style={{
                        flex: 1,
                        paddingVertical: spacing.md,
                        fontSize: typography.fontSize.md,
                        color: theme.text,
                    }}
                    {...props}
                />
                {isPassword && (
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Ionicons
                            name={showPassword ? 'eye-off' : 'eye'}
                            size={20}
                            color={theme.textSecondary}
                        />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};
