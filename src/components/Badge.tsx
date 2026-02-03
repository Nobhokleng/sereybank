import React, { ReactNode } from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { spacing, borderRadius, typography } from '../theme/spacing';

type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'accent';

interface BadgeProps {
    label: string;
    tone?: BadgeTone;
    icon?: ReactNode;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export const Badge = ({ label, tone = 'neutral', icon, style, textStyle }: BadgeProps) => {
    const { theme } = useTheme();

    const toneStyles: Record<BadgeTone, { bg: string; text: string }> = {
        neutral: { bg: theme.featuredCardTagBg, text: theme.featuredCardTagText },
        primary: { bg: theme.primaryFaded, text: theme.primary },
        success: { bg: theme.successLight, text: theme.success },
        warning: { bg: theme.primaryFaded, text: theme.warning },
        error: { bg: theme.errorLight, text: theme.error },
        accent: { bg: theme.accentLight, text: theme.accent },
    };

    return (
        <View
            style={[
                {
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: spacing.xs,
                    backgroundColor: toneStyles[tone].bg,
                    paddingHorizontal: spacing.sm,
                    paddingVertical: 4,
                    borderRadius: borderRadius.sm,
                },
                style,
            ]}
        >
            {icon}
            <Text
                style={[
                    {
                        fontSize: typography.fontSize.xs,
                        fontWeight: typography.fontWeight.semibold,
                        color: toneStyles[tone].text,
                    },
                    textStyle,
                ]}
            >
                {label}
            </Text>
        </View>
    );
};
