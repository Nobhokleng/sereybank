import React from 'react';
import QRCodeSVG from 'react-native-qrcode-svg';
import { useTheme } from '../theme';

interface QRCodeProps {
    data: string;
    size?: number;
}

export const QRCode = ({ data, size = 180 }: QRCodeProps) => {
    const { theme } = useTheme();

    return (
        <QRCodeSVG
            value={data}
            size={size}
            backgroundColor={theme.card}
            color={theme.primaryDark}
            logoBackgroundColor="transparent"
        />
    );
};
