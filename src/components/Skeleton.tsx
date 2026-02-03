import React, { useEffect, useRef } from 'react';
import { Animated, ViewStyle } from 'react-native';
import { useTheme } from '../theme';
import { borderRadius } from '../theme/spacing';

interface SkeletonProps {
    width?: number | string;
    height?: number;
    radius?: number;
    style?: ViewStyle;
}

export const Skeleton = ({ width = '100%', height = 12, radius = borderRadius.sm, style }: SkeletonProps) => {
    const { theme } = useTheme();
    const opacity = useRef(new Animated.Value(0.5)).current;

    useEffect(() => {
        const animation = Animated.loop(
            Animated.sequence([
                Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
                Animated.timing(opacity, { toValue: 0.5, duration: 700, useNativeDriver: true }),
            ])
        );
        animation.start();
        return () => animation.stop();
    }, [opacity]);

    return (
        <Animated.View
            style={[
                {
                    width,
                    height,
                    borderRadius: radius,
                    backgroundColor: theme.dashboardCardAlt,
                    opacity,
                },
                style,
            ]}
        />
    );
};
