import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useTheme } from '../../theme';
import { Badge, Header, Input, Button } from '../../components';
import { typography, spacing, borderRadius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { ACCOUNT_PROFILE } from '../../utils/accountConfig';
import { triggerLightHaptic } from '../../utils/haptics';

interface ProfileManagementScreenProps {
    onBack: () => void;
}

export const ProfileManagementScreen = ({ onBack }: ProfileManagementScreenProps) => {
    const { theme } = useTheme();
    const [isEditing, setIsEditing] = useState(false);

    // User data (editable fields)
    const [phone, setPhone] = useState<string>(ACCOUNT_PROFILE.phone);
    const [email, setEmail] = useState<string>(ACCOUNT_PROFILE.email);
    const [address, setAddress] = useState<string>(ACCOUNT_PROFILE.address);

    // Read-only data
    const profileData = {
        fullName: ACCOUNT_PROFILE.fullName,
        firstName: ACCOUNT_PROFILE.firstName,
        lastName: ACCOUNT_PROFILE.lastName,
        dateOfBirth: ACCOUNT_PROFILE.dateOfBirth,
        nationalId: ACCOUNT_PROFILE.nationalId,
        customerSince: ACCOUNT_PROFILE.customerSince,
    };

    const handleSave = () => {
        // Simulate save operation
        setIsEditing(false);
        // In real app, would call API to update profile
    };

    const handleCancel = () => {
        // Reset to original values
        setPhone(ACCOUNT_PROFILE.phone);
        setEmail(ACCOUNT_PROFILE.email);
        setAddress(ACCOUNT_PROFILE.address);
        setIsEditing(false);
    };

    const ReadOnlyField = ({ label, value, icon }: { label: string; value: string; icon: string }) => (
        <View style={{ marginBottom: spacing.base }}>
            <Text style={{
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.semibold,
                color: theme.featuredCardSubtitle,
                marginBottom: 6,
            }}>
                {label}
            </Text>
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: theme.inputBg,
                borderRadius: borderRadius.md,
                paddingHorizontal: spacing.md,
                paddingVertical: spacing.md,
                borderWidth: 1.5,
                borderColor: theme.inputBorder,
            }}>
                <Ionicons name={icon as any} size={20} color={theme.textSecondary} style={{ marginRight: spacing.sm }} />
                <Text style={{
                    flex: 1,
                    fontSize: typography.fontSize.md,
                    color: theme.text,
                }}>
                    {value}
                </Text>
                <Badge
                    label="Verified"
                    tone="success"
                    icon={<Ionicons name="shield-checkmark" size={14} color={theme.success} />}
                />
            </View>
        </View>
    );

    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <Header
                title="Profile"
                onBack={onBack}
                right={
                    !isEditing ? (
                        <TouchableOpacity onPress={() => {
                            triggerLightHaptic();
                            setIsEditing(true);
                        }}>
                            <Text style={{
                                fontSize: typography.fontSize.base,
                                fontWeight: typography.fontWeight.semibold,
                                color: theme.primary,
                            }}>
                                Edit
                            </Text>
                        </TouchableOpacity>
                    ) : null
                }
            />

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ padding: spacing.lg }}
            >
                {/* Profile Photo Section */}
                <View style={{ alignItems: 'center', marginBottom: spacing.xl }}>
                    <Image
                        source={require('../../../assets/profile.jpg')}
                        style={{
                            width: 100,
                            height: 100,
                            borderRadius: 50,
                            marginBottom: spacing.md,
                        }}
                    />
                    <Text style={{
                        fontSize: typography.fontSize['2xl'],
                        fontWeight: typography.fontWeight.bold,
                        color: theme.text,
                        marginBottom: spacing.xs,
                    }}>
                        {profileData.fullName}
                    </Text>
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: spacing.xs,
                    }}>
                        <Ionicons name="shield-checkmark" size={16} color={theme.primary} />
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            color: theme.textSecondary,
                        }}>
                            Verified Customer
                        </Text>
                    </View>
                    <Text style={{
                        fontSize: typography.fontSize.sm,
                        color: theme.textLight,
                        marginTop: spacing.xs,
                    }}>
                        Member since {profileData.customerSince}
                    </Text>
                </View>

                {/* Personal Information (Read-Only) */}
                <View style={{
                    backgroundColor: theme.featuredCardBg,
                    borderRadius: borderRadius['2xl'],
                    padding: spacing.base,
                    marginBottom: spacing.lg,
                    borderWidth: 1.5,
                    borderColor: theme.featuredCardBorder,
                    shadowColor: theme.featuredCardShadow,
                    shadowOffset: { width: 0, height: 6 },
                    shadowOpacity: 0.25,
                    shadowRadius: 12,
                    elevation: 6,
                }}>
                    <Text style={{
                        fontSize: typography.fontSize.lg,
                        fontWeight: typography.fontWeight.bold,
                        color: theme.featuredCardTitle,
                        marginBottom: spacing.base,
                    }}>
                        Personal Information
                    </Text>

                    <ReadOnlyField label="Full Name" value={profileData.fullName} icon="person-outline" />
                    <ReadOnlyField label="Date of Birth" value={profileData.dateOfBirth} icon="calendar-outline" />
                    <ReadOnlyField label="National ID" value={profileData.nationalId} icon="card-outline" />
                </View>

                {/* Contact Information (Editable) */}
                <View style={{
                    backgroundColor: theme.featuredCardBg,
                    borderRadius: borderRadius['2xl'],
                    padding: spacing.base,
                    marginBottom: spacing.lg,
                    borderWidth: 1.5,
                    borderColor: theme.featuredCardBorder,
                    shadowColor: theme.featuredCardShadow,
                    shadowOffset: { width: 0, height: 6 },
                    shadowOpacity: 0.25,
                    shadowRadius: 12,
                    elevation: 6,
                }}>
                    <Text style={{
                        fontSize: typography.fontSize.lg,
                        fontWeight: typography.fontWeight.bold,
                        color: theme.featuredCardTitle,
                        marginBottom: spacing.base,
                    }}>
                        Contact Information
                    </Text>

                    {/* Phone Number */}
                    <View style={{ marginBottom: spacing.base }}>
                        <View style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 6,
                        }}>
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                fontWeight: typography.fontWeight.semibold,
                                color: theme.textSecondary,
                            }}>
                                Phone Number
                            </Text>
                            {!isEditing && (
                                <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    gap: 4,
                                }}>
                                    <Ionicons name="shield-checkmark" size={14} color={theme.success} />
                                    <Text style={{
                                        fontSize: typography.fontSize.xs,
                                        color: theme.success,
                                        fontWeight: typography.fontWeight.semibold,
                                    }}>
                                        Verified
                                    </Text>
                                </View>
                            )}
                        </View>
                        {isEditing ? (
                            <View>
                                <Input
                                    value={phone}
                                    onChange={setPhone}
                                    placeholder="+855 12 998 877"
                                    keyboardType="phone-pad"
                                    icon={<Ionicons name="phone-portrait-outline" size={20} color={theme.textSecondary} />}
                                />
                                <Text style={{
                                    fontSize: typography.fontSize.xs,
                                    color: theme.warning,
                                    marginTop: 4,
                                    marginLeft: 4,
                                }}>
                                    ⚠️ Changing phone number requires OTP verification
                                </Text>
                            </View>
                        ) : (
                            <View style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                backgroundColor: theme.inputBg,
                                borderRadius: borderRadius.md,
                                paddingHorizontal: spacing.md,
                                paddingVertical: spacing.md,
                                borderWidth: 1.5,
                                borderColor: theme.inputBorder,
                            }}>
                                <Ionicons name="phone-portrait-outline" size={20} color={theme.textSecondary} style={{ marginRight: spacing.sm }} />
                                <Text style={{
                                    flex: 1,
                                    fontSize: typography.fontSize.md,
                                    color: theme.text,
                                }}>
                                    {phone}
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* Email */}
                    {isEditing ? (
                        <Input
                            label="Email Address"
                            value={email}
                            onChange={setEmail}
                            placeholder="nob.hokleng@gmail.com"
                            keyboardType="email-address"
                            icon={<Ionicons name="mail-outline" size={20} color={theme.textSecondary} />}
                        />
                    ) : (
                        <View style={{ marginBottom: spacing.base }}>
                            <Text style={{
                                fontSize: typography.fontSize.sm,
                                fontWeight: typography.fontWeight.semibold,
                                color: theme.textSecondary,
                                marginBottom: 6,
                            }}>
                                Email Address
                            </Text>
                            <View style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                backgroundColor: theme.inputBg,
                                borderRadius: borderRadius.md,
                                paddingHorizontal: spacing.md,
                                paddingVertical: spacing.md,
                                borderWidth: 1.5,
                                borderColor: theme.inputBorder,
                            }}>
                                <Ionicons name="mail-outline" size={20} color={theme.textSecondary} style={{ marginRight: spacing.sm }} />
                                <Text style={{
                                    flex: 1,
                                    fontSize: typography.fontSize.md,
                                    color: theme.text,
                                }}>
                                    {email}
                                </Text>
                            </View>
                        </View>
                    )}

                    {/* Address */}
                    <View style={{ marginBottom: 0 }}>
                        <Text style={{
                            fontSize: typography.fontSize.sm,
                            fontWeight: typography.fontWeight.semibold,
                            color: theme.textSecondary,
                            marginBottom: 6,
                        }}>
                            Address
                        </Text>
                        {isEditing ? (
                            <View style={{
                                backgroundColor: theme.inputBg,
                                borderRadius: borderRadius.md,
                                borderWidth: 1.5,
                                borderColor: theme.inputBorder,
                                paddingHorizontal: spacing.md,
                                paddingVertical: spacing.sm,
                            }}>
                                <Input
                                    value={address}
                                    onChange={setAddress}
                                    placeholder="Enter your address"
                                    icon={<Ionicons name="location-outline" size={20} color={theme.textSecondary} />}
                                />
                            </View>
                        ) : (
                            <View style={{
                                flexDirection: 'row',
                                backgroundColor: theme.inputBg,
                                borderRadius: borderRadius.md,
                                paddingHorizontal: spacing.md,
                                paddingVertical: spacing.md,
                                borderWidth: 1.5,
                                borderColor: theme.inputBorder,
                            }}>
                                <Ionicons name="location-outline" size={20} color={theme.textSecondary} style={{ marginRight: spacing.sm, marginTop: 2 }} />
                                <Text style={{
                                    flex: 1,
                                    fontSize: typography.fontSize.md,
                                    color: theme.text,
                                    lineHeight: 20,
                                }}>
                                    {address}
                                </Text>
                            </View>
                        )}
                    </View>
                </View>

                {/* Action Buttons (when editing) */}
                {isEditing && (
                    <View style={{ gap: spacing.md, marginTop: spacing.md }}>
                        <Button onPress={handleSave}>
                            Save Changes
                        </Button>
                        <TouchableOpacity
                            onPress={() => {
                                triggerLightHaptic();
                                handleCancel();
                            }}
                            style={{
                                padding: spacing.base,
                                borderRadius: borderRadius.lg,
                                borderWidth: 1.5,
                                borderColor: theme.border,
                                alignItems: 'center',
                            }}
                        >
                            <Text style={{
                                fontSize: typography.fontSize.base,
                                fontWeight: typography.fontWeight.semibold,
                                color: theme.text,
                            }}>
                                Cancel
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}
            </ScrollView>
        </View>
    );
};
