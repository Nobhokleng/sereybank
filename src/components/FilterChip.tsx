import React from 'react';
import { TouchableOpacity, Text, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { spacing, borderRadius, typography } from '../theme/spacing';

interface FilterChipProps {
    label: string;
    selected?: boolean;
    onPress: () => void;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export const FilterChip = ({ label, selected = false, onPress, style, textStyle }: FilterChipProps) => {
    const { theme } = useTheme();

    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                {
                    paddingVertical: spacing.sm,
                    paddingHorizontal: spacing.base,
                    borderRadius: borderRadius.lg,
                    backgroundColor: selected ? theme.primaryFaded : theme.featuredCardBg,
                    borderWidth: 1.5,
                    borderColor: selected ? theme.primary : theme.featuredCardBorder,
                    alignItems: 'center',
                    justifyContent: 'center',
                },
                style,
            ]}
            activeOpacity={0.7}
        >
            <Text
                style={[
                    {
                        fontSize: typography.fontSize.sm,
                        fontWeight: typography.fontWeight.semibold,
                        color: selected ? theme.primary : theme.featuredCardTitle,
                    },
                    textStyle,
                ]}
            >
                {label}
            </Text>
        </TouchableOpacity>
    );
};
