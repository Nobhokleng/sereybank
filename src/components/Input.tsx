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
    required?: boolean;
    error?: string;
}

export const Input = ({
    label,
    value,
    onChange,
    placeholder,
    type = 'text',
    icon,
    required = false,
    error,
    ...props
}: InputProps) => {
    const { theme } = useTheme();
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const hasError = !!error;

    return (
        <View style={{ marginBottom: spacing.base }}>
            {label && (
                <View style={{ flexDirection: 'row', marginBottom: 6 }}>
                    <Text style={{
                        fontSize: typography.fontSize.sm,
                        fontWeight: typography.fontWeight.semibold,
                        color: theme.textSecondary,
                    }}>
                        {label}
                    </Text>
                    {required && (
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            fontWeight: typography.fontWeight.semibold,
                            color: theme.error,
                            marginLeft: 2,
                        }}>
                            *
                        </Text>
                    )}
                </View>
            )}
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1.5,
                borderColor: hasError ? theme.error : theme.inputBorder,
                borderRadius: borderRadius.md,
                paddingHorizontal: spacing.md,
                backgroundColor: theme.inputBg,
                shadowColor: theme.shadow,
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.05,
                shadowRadius: 3,
                elevation: 1,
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
            {hasError && (
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                    <Ionicons name="alert-circle" size={14} color={theme.error} />
                    <Text style={{
                        fontSize: typography.fontSize.sm,
                        color: theme.error,
                        marginLeft: 4,
                    }}>
                        {error}
                    </Text>
                </View>
            )}
        </View>
    );
};
