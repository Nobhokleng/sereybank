import React, { ReactNode } from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { FeaturedCard } from './FeaturedCard';
import { typography, spacing, borderRadius } from '../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface FeaturedCardRowProps {
    title: string;
    subtitle?: string;
    icon?: ReactNode;
    iconBg?: string;
    iconColor?: string;
    onPress?: () => void;
    showChevron?: boolean;
    right?: ReactNode;
    style?: ViewStyle;
    titleStyle?: TextStyle;
    subtitleStyle?: TextStyle;
}

export const FeaturedCardRow = ({
    title,
    subtitle,
    icon,
    iconBg,
    iconColor,
    onPress,
    showChevron = true,
    right,
    style,
    titleStyle,
    subtitleStyle,
}: FeaturedCardRowProps) => {
    const { theme } = useTheme();

    const content = (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View
                style={{
                    width: 44,
                    height: 44,
                    borderRadius: borderRadius.md,
                    backgroundColor: iconBg || theme.featuredCardIconBg,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: spacing.md,
                }}
            >
                {icon || <Ionicons name="ellipse" size={20} color={iconColor || theme.featuredCardIconColor} />}
            </View>
            <View style={{ flex: 1 }}>
                <Text
                    style={[
                        {
                            fontSize: typography.fontSize.base,
                            fontWeight: typography.fontWeight.semibold,
                            color: theme.featuredCardTitle,
                            marginBottom: subtitle ? 2 : 0,
                        },
                        titleStyle,
                    ]}
                >
                    {title}
                </Text>
                {subtitle ? (
                    <Text
                        style={[
                            {
                                fontSize: typography.fontSize.sm,
                                color: theme.featuredCardSubtitle,
                            },
                            subtitleStyle,
                        ]}
                    >
                        {subtitle}
                    </Text>
                ) : null}
            </View>
            {right}
            {showChevron && !right ? (
                <Ionicons name="chevron-forward" size={20} color={theme.featuredCardChevron} />
            ) : null}
        </View>
    );

    return (
        <FeaturedCard onPress={onPress} style={[{ padding: spacing.base, borderRadius: borderRadius.lg }, style]}>
            {content}
        </FeaturedCard>
    );
};
