import React, { useEffect, useState } from 'react';
import {
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { useAuth } from '../context/AuthContext';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { Button } from './Button';
import { TermsCheckbox } from './TermsCheckbox';

interface LegalModalProps {
  visible: boolean;
  onAccept: () => void;
  onClose: () => void;
  // Google sign-up: the user must tick the consent checkbox before accepting (registration has its own checkbox)
  requireConsent?: boolean;
  acceptLoading?: boolean;
}

// Terms of Service / Privacy Policy sheet, shared by registration and the first Google sign-in
export const LegalModal: React.FC<LegalModalProps> = ({
  visible,
  onAccept,
  onClose,
  requireConsent = false,
  acceptLoading = false,
}) => {
  const { t } = useAuth();
  const [consentChecked, setConsentChecked] = useState(false);

  // Every opening starts unticked, so consent is always given for the current request
  useEffect(() => {
    if (visible) setConsentChecked(false);
  }, [visible]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView
        style={styles.modalContainer}
      >
        <View style={styles.modalHeader}>
          <View>
            <Text style={styles.modalEyebrow}>
              FOODSHARE
            </Text>

            <Text style={styles.modalTitle}>
              {t('legal_title')}
            </Text>
          </View>

          <TouchableOpacity
            onPress={onClose}
            style={styles.closeButton}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel={t('close')}
          >
            <Ionicons
              name="close"
              size={22}
              color={COLORS.textMain}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.modalBody}
          showsVerticalScrollIndicator={false}
        >
          {requireConsent && (
            <Text style={styles.consentIntro}>
              {t('terms_required_msg')}
            </Text>
          )}

          <Text style={styles.modalHeading}>
            1. {t('terms_of_service')}
          </Text>

          <Text style={styles.modalText}>
            {t('legal_tos_body')}
          </Text>

          <Text style={styles.modalHeading}>
            2. {t('privacy_policy')}
          </Text>

          <Text style={styles.modalText}>
            {t('legal_privacy_body')}
          </Text>

          <Text style={styles.modalHeading}>
            3. {t('legal_docs_heading')}
          </Text>

          <Text style={styles.modalText}>
            {t('legal_docs_body')}
          </Text>
        </ScrollView>

        <View style={styles.modalFooter}>
          {requireConsent && (
            <View style={styles.consentRow}>
              <TermsCheckbox
                checked={consentChecked}
                onToggle={() => setConsentChecked(!consentChecked)}
              />
              {/* Prefix/middle/suffix are separate keys because word order differs between EN/HU/TR */}
              <Text style={styles.consentText}>
                {t('terms_agree_prefix')}
                <Text style={styles.consentEmphasis}>{t('terms_of_service')}</Text>
                {t('terms_agree_middle')}
                <Text style={styles.consentEmphasis}>{t('privacy_policy')}</Text>
                {t('terms_agree_suffix')}
              </Text>
            </View>
          )}

          <Button
            title={t('legal_accept_btn')}
            onPress={onAccept}
            disabled={requireConsent && !consentChecked}
            loading={acceptLoading}
            variant="primary"
          />
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,

    backgroundColor: COLORS.background,
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.lg,

    backgroundColor: COLORS.surface,

    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  modalEyebrow: {
    fontSize: 10,
    fontWeight: '800',

    color: COLORS.primary,

    letterSpacing: 1,
  },

  modalTitle: {
    marginTop: 2,

    fontSize: 20,
    fontWeight: '800',

    color: COLORS.textMain,
  },

  closeButton: {
    width: 42,
    height: 42,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: SIZES.radius,

    backgroundColor: COLORS.surfaceSecondary,

    borderWidth: 1,
    borderColor: COLORS.border,
  },

  modalBody: {
    flex: 1,

    paddingHorizontal: SPACING.xxl,
  },

  modalHeading: {
    fontSize: 16,
    fontWeight: '800',

    color: COLORS.textMain,

    marginTop: SPACING.xxl,
    marginBottom: SPACING.sm,
  },

  modalText: {
    fontSize: 14,
    lineHeight: 23,

    color: COLORS.textSub,
  },

  modalFooter: {
    padding: SPACING.xxl,

    backgroundColor: COLORS.surface,

    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  /* Google sign-up only */

  consentIntro: {
    marginTop: SPACING.xxl,

    fontSize: 14,
    lineHeight: 21,
    fontWeight: '700',

    color: COLORS.textMain,
  },

  consentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    marginBottom: SPACING.lg,
  },

  consentText: {
    flex: 1,

    fontSize: 13,
    lineHeight: 20,

    color: COLORS.textSub,
  },

  consentEmphasis: {
    fontWeight: '700',

    color: COLORS.primary,
  },
});
