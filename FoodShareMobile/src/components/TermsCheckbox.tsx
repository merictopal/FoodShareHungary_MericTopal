import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { COLORS, SPACING } from '../constants/theme';

interface TermsCheckboxProps {
  checked: boolean;
  onToggle: () => void;
}

// Consent checkbox shared by the registration form and the legal modal (Google sign-up)
export const TermsCheckbox: React.FC<TermsCheckboxProps> = ({ checked, onToggle }) => (
  <TouchableOpacity
    activeOpacity={0.8}
    onPress={onToggle}
    accessibilityRole="checkbox"
    accessibilityState={{ checked }}
    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    style={[styles.checkbox, checked && styles.checkboxActive]}
  >
    {checked && (
      <Ionicons
        name="checkmark"
        size={16}
        color={COLORS.white}
      />
    )}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  checkbox: {
    width: 22,
    height: 22,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 6,

    borderWidth: 1.5,
    borderColor: COLORS.borderStrong,

    backgroundColor: COLORS.surface,

    marginRight: SPACING.md,
    marginTop: 1,
  },

  checkboxActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
});
