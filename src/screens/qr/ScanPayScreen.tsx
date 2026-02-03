import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { typography, spacing } from '../../theme/spacing';

export const ScanPayScreen = ({ onBack, onScan }: { onBack: () => void, onScan: (data: string) => void }) => {
    const { theme } = useTheme();
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);

    const handleBarCodeScanned = ({ type, data }: any) => {
        setScanned(true);
        onScan(data);
    };

    if (!permission) {
        return <View style={{ flex: 1, backgroundColor: theme.scannerBg }} />;
    }

    if (!permission.granted) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.bg }}>
                <Text style={{ marginBottom: 16, color: theme.text }}>Camera permission required</Text>
                <TouchableOpacity
                    onPress={requestPermission}
                    style={{ backgroundColor: theme.primary, padding: 12, borderRadius: 8 }}
                >
                    <Text style={{ color: theme.featuredCardTitle, fontWeight: '600' }}>Grant Permission</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: theme.scannerBg }}>
            <CameraView
                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
                style={StyleSheet.absoluteFillObject}
            />

            {/* Header Overlay */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: spacing.lg, paddingTop: spacing['4xl'] }}>
                <TouchableOpacity onPress={onBack} style={{ padding: 4 }}>
                    <Ionicons name="close" size={28} color={theme.featuredCardTitle} />
                </TouchableOpacity>
                <Text style={{ color: theme.featuredCardTitle, fontSize: 18, fontWeight: 'bold' }}>Scan KHQR</Text>
                <View style={{ width: 32 }} />
            </View>

            {/* Scan Frame */}
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <View style={{
                    width: 260,
                    height: 260,
                    borderWidth: 2,
                    borderColor: theme.featuredCardBorder,
                    borderRadius: 20
                }}>
                    <View style={{ position: 'absolute', top: -2, left: -2, width: 30, height: 30, borderTopWidth: 4, borderLeftWidth: 4, borderColor: theme.accent, borderTopLeftRadius: 20 }} />
                    <View style={{ position: 'absolute', top: -2, right: -2, width: 30, height: 30, borderTopWidth: 4, borderRightWidth: 4, borderColor: theme.accent, borderTopRightRadius: 20 }} />
                    <View style={{ position: 'absolute', bottom: -2, left: -2, width: 30, height: 30, borderBottomWidth: 4, borderLeftWidth: 4, borderColor: theme.accent, borderBottomLeftRadius: 20 }} />
                    <View style={{ position: 'absolute', bottom: -2, right: -2, width: 30, height: 30, borderBottomWidth: 4, borderRightWidth: 4, borderColor: theme.accent, borderBottomRightRadius: 20 }} />
                </View>
                <Text style={{ color: theme.featuredCardSubtitle, marginTop: spacing.xl }}>
                    Position KHQR within the frame
                </Text>
            </View>

            {/* Simulator Button (since simulator lacks camera) */}
            <View style={{ padding: spacing['2xl'], paddingBottom: spacing['4xl'] }}>
                <TouchableOpacity
                    onPress={() => onScan('mock-khqr-data')}
                    style={{ backgroundColor: theme.accent, padding: 14, borderRadius: 12, alignItems: 'center' }}
                >
                    <Text style={{ fontWeight: 'bold', color: theme.textInverse }}>Simulate Scan</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};
