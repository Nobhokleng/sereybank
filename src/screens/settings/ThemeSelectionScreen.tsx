import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '../../theme';
import { Header, ThemeSwitch } from '../../components';
import { spacing } from '../../theme/spacing';

interface ThemeSelectionScreenProps {
    onBack: () => void;
}

export const ThemeSelectionScreen = ({ onBack }: ThemeSelectionScreenProps) => {
    const { theme, themeKey, setTheme } = useTheme();

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header title="Themes" onBack={onBack} />
            <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
                <ThemeSwitch current={themeKey} onChange={setTheme} />
            </ScrollView>
        </View>
    );
};
