import React, { ReactNode } from 'react';
import { View, TouchableOpacity, ViewStyle, StyleProp } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

interface GlassCardProps {
    children: ReactNode;
    onPress?: () => void;
    style?: StyleProp<ViewStyle>;
    activeOpacity?: number;
    disabled?: boolean;
    intensity?: number;
    tint?: 'light' | 'dark';
    gradientOpacity?: number;
}

export const GlassCard = ({
    children,
    onPress,
    style,
    activeOpacity = 0.7,
    disabled,
    intensity = 6,
    tint = 'dark',
    gradientOpacity = 0.05,
}: GlassCardProps) => {
    const { theme } = useTheme();

    const baseStyle: StyleProp<ViewStyle> = {
        backgroundColor: theme.featuredCardBg,
        borderRadius: borderRadius['2xl'],
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: theme.featuredCardBorder,
        overflow: 'hidden',
        shadowColor: theme.featuredCardShadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 3,
    };

    const content = (
        <>
            {intensity > 0 ? (
                <BlurView
                    tint={tint}
                    intensity={intensity}
                    pointerEvents="none"
                    style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        top: 0,
                        bottom: 0,
                    }}
                />
            ) : null}
            {gradientOpacity > 0 ? (
                <LinearGradient
                    colors={[theme.glassHighlight, theme.featuredCardBg]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    pointerEvents="none"
                    style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        top: 0,
                        bottom: 0,
                        opacity: gradientOpacity,
                    }}
                />
            ) : null}
            {children}
        </>
    );

    if (onPress) {
        return (
            <TouchableOpacity
                onPress={onPress}
                activeOpacity={activeOpacity}
                disabled={disabled}
                style={[baseStyle, style]}
            >
                {content}
            </TouchableOpacity>
        );
    }

    return (
        <View style={[baseStyle, style]}>
            {content}
        </View>
    );
};
