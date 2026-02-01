import React from 'react';
import { Success } from '../../../components';

interface ActivationSuccessScreenProps {
    onDone: () => void;
}

export const ActivationSuccessScreen = ({ onDone }: ActivationSuccessScreenProps) => {
    return (
        <Success
            title="You're All Set! 🎉"
            subtitle="Mobile banking activated successfully."
            details={[
                ['Account', '****4821'],
                ['Username', 'john_doe'],
                ['Status', 'Active'],
                ['Biometric', 'Enabled'],
            ]}
            onDone={onDone}
            buttonText="Sign In Now"
        />
    );
};
