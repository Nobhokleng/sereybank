import React from 'react';
import { TouchableOpacity, Text, ViewStyle, TextStyle, GestureResponderEvent } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../theme';
import { typography, spacing, borderRadius } from '../theme/spacing';

interface ButtonProps {
    onPress: (event?: GestureResponderEvent) => void;
    children: string;
    disabled?: boolean;
    variant?: 'primary' | 'secondary';
    style?: ViewStyle;
    textColor?: string;
    haptic?: boolean;
    hapticStyle?: Haptics.ImpactFeedbackStyle;
}

export const Button = ({ onPress, children, disabled = false, variant = 'primary', style, textColor, haptic = true, hapticStyle = Haptics.ImpactFeedbackStyle.Light }: ButtonProps) => {
    const { theme } = useTheme();

    const buttonStyle: ViewStyle = {
        width: '100%',
        paddingVertical: spacing.base,
        paddingHorizontal: spacing.xl,
        borderRadius: borderRadius.lg,
        backgroundColor: disabled ? theme.skeleton : variant === 'primary' ? theme.primary : 'transparent',
        borderWidth: variant === 'secondary' ? 2 : 0,
        borderColor: variant === 'secondary' ? theme.primary : 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: disabled || variant === 'secondary' ? 'transparent' : theme.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: disabled || variant === 'secondary' ? 0 : 4,
    };

    const textStyle: TextStyle = {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.semibold,
        color: textColor || (variant === 'primary' ? theme.featuredCardTitle : theme.primary),
        letterSpacing: -0.2,
    };

    return (
        <TouchableOpacity
            onPress={() => {
                if (haptic && variant === 'primary' && !disabled) {
                    Haptics.impactAsync(hapticStyle).catch(() => { });
                }
                onPress();
            }}
            disabled={disabled}
            style={[buttonStyle, style]}
            activeOpacity={0.7}
        >
            <Text style={textStyle}>{children}</Text>
        </TouchableOpacity>
    );
};

export const SecondaryButton = ({ onPress, children, style }: Omit<ButtonProps, 'variant' | 'disabled'>) => {
    return <Button onPress={onPress} variant="secondary" style={style}>{children}</Button>;
};
