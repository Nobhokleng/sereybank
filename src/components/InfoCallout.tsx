import React, { ReactNode } from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { FeaturedCard } from './FeaturedCard';
import { spacing, borderRadius, typography } from '../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

type CalloutTone = 'primary' | 'success' | 'warning' | 'error' | 'neutral';

interface InfoCalloutProps {
    text: string;
    iconName?: string;
    tone?: CalloutTone;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export const InfoCallout = ({ text, iconName = 'information-circle', tone = 'primary', style, textStyle }: InfoCalloutProps) => {
    const { theme } = useTheme();

    const toneColor = {
        primary: theme.primary,
        success: theme.success,
        warning: theme.warning,
        error: theme.error,
        neutral: theme.featuredCardIconColor,
    }[tone];

    return (
        <FeaturedCard
            style={[
                {
                    borderRadius: borderRadius.md,
                    padding: spacing.md,
                    flexDirection: 'row',
                    gap: spacing.sm,
                    alignItems: 'flex-start',
                },
                style,
            ]}
        >
            <Ionicons name={iconName as any} size={20} color={toneColor} style={{ marginTop: 2 }} />
            <Text
                style={[
                    {
                        flex: 1,
                        fontSize: typography.fontSize.sm,
                        color: theme.featuredCardSubtitle,
                        lineHeight: 20,
                    },
                    textStyle,
                ]}
            >
                {text}
            </Text>
        </FeaturedCard>
    );
};
