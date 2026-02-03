import React, { ReactNode } from 'react';
import { View, TouchableOpacity, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

interface FeaturedCardProps {
    children: ReactNode;
    onPress?: () => void;
    style?: StyleProp<ViewStyle>;
    activeOpacity?: number;
    disabled?: boolean;
}

export const FeaturedCard = ({ children, onPress, style, activeOpacity = 0.7, disabled }: FeaturedCardProps) => {
    const { theme } = useTheme();

    const baseStyle: StyleProp<ViewStyle> = {
        backgroundColor: theme.featuredCardBg,
        borderRadius: borderRadius['2xl'],
        padding: spacing.lg,
        borderWidth: 1.5,
        borderColor: theme.featuredCardBorder,
        shadowColor: theme.featuredCardShadow,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 12,
        elevation: 6,
    };

    if (onPress) {
        return (
            <TouchableOpacity
                onPress={onPress}
                activeOpacity={activeOpacity}
                disabled={disabled}
                style={[baseStyle, style]}
            >
                {children}
            </TouchableOpacity>
        );
    }

    return (
        <View style={[baseStyle, style]}>
            {children}
        </View>
    );
};
