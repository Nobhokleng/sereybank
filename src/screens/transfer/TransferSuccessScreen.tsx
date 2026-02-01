import React from 'react';
import { Success } from '../../components';

interface TransferSuccessScreenProps {
    onDone: () => void;
    amount: string;
}

export const TransferSuccessScreen = ({ onDone, amount }: TransferSuccessScreenProps) => {
    return (
        <Success
            title="Transfer Successful!"
            subtitle={`$${parseFloat(amount).toFixed(2)} sent successfully.`}
            details={[
                ['To', 'Dara Sok'],
                ['Amount', `$${parseFloat(amount).toFixed(2)}`],
                ['Ref', 'TRF20260201093012'],
                ['Date', '01 Feb 2026'],
            ]}
            onDone={onDone}
        />
    );
};
