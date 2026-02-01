import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme';
import { Button } from './Button';
import { typography, spacing, borderRadius } from '../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface SuccessProps {
    title: string;
    subtitle?: string;
    details?: [string, string][];
    onDone: () => void;
    buttonText?: string;
}

export const Success = ({
    title,
    subtitle,
    details,
    onDone,
    buttonText = 'Done',
}: SuccessProps) => {
    const { theme } = useTheme();

    return (
        <LinearGradient
            colors={[theme.headerGradientStart, theme.headerGradientEnd]}
            style={{ flex: 1, padding: spacing['2xl'], alignItems: 'center', justifyContent: 'center' }}
        >
            {/* Success Icon */}
            <View style={{
                width: 100,
                height: 100,
                borderRadius: 50,
                backgroundColor: 'rgba(255,255,255,0.15)',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: spacing.xl,
            }}>
                <Ionicons name="checkmark-circle" size={64} color="#FFFFFF" />
            </View>

            {/* Title */}
            <Text style={{
                fontSize: typography.fontSize['4xl'],
                fontWeight: typography.fontWeight.bold,
                color: '#FFFFFF',
                textAlign: 'center',
                marginBottom: spacing.sm,
            }}>
                {title}
            </Text>

            {/* Subtitle */}
            {subtitle && (
                <Text style={{
                    fontSize: typography.fontSize.base,
                    color: 'rgba(255,255,255,0.8)',
                    textAlign: 'center',
                    marginBottom: spacing.xl,
                    lineHeight: typography.lineHeight.relaxed * typography.fontSize.base,
                }}>
                    {subtitle}
                </Text>
            )}

            {/* Details */}
            {details && (
                <View style={{
                    backgroundColor: 'rgba(255,255,255,0.10)',
                    borderRadius: borderRadius.xl,
                    padding: spacing.lg,
                    width: '100%',
                    marginBottom: spacing['2xl'],
                }}>
                    {details.map(([label, value], index) => (
                        <View
                            key={index}
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                marginBottom: index < details.length - 1 ? spacing.md : 0,
                            }}
                        >
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                color: 'rgba(255,255,255,0.7)',
                            }}>
                                {label}
                            </Text>
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                fontWeight: typography.fontWeight.semibold,
                                color: '#FFFFFF',
                            }}>
                                {value}
                            </Text>
                        </View>
                    ))}
                </View>
            )}

            {/* Button */}
            <Button
                onPress={onDone}
                style={{ backgroundColor: '#FFFFFF' }}
            >
                <Text style={{ color: theme.primary, fontWeight: typography.fontWeight.semibold }}>
                    {buttonText}
                </Text>
            </Button>
        </LinearGradient>
    );
};
