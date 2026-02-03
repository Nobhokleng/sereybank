import * as Haptics from 'expo-haptics';

const canUseHaptics = () => {
    return typeof Haptics?.impactAsync === 'function';
};

export const triggerLightHaptic = () => {
    if (!canUseHaptics()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => { });
};

export const triggerMediumHaptic = () => {
    if (!canUseHaptics()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => { });
};
