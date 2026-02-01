import React from 'react';
import QRCodeSVG from 'react-native-qrcode-svg';

interface QRCodeProps {
    data: string;
    size?: number;
    color?: string;
    backgroundColor?: string;
}

export const QRCode = ({ data, size = 180, color = 'black', backgroundColor = 'white' }: QRCodeProps) => {
    return (
        <QRCodeSVG
            value={data}
            size={size}
            backgroundColor={backgroundColor}
            color={color}
            logoBackgroundColor="transparent"
        />
    );
};
