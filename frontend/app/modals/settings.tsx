import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../src/design/colors';
import { spacing, typography, borderRadius } from '../../src/design/theme';
import { useSettingsStore } from '../../src/state/useSettingsStore';

export default function SettingsModal() {
  const insets = useSafeAreaInsets();
  const {
    theme,
    language,
    notificationsEnabled,
    soundEnabled,
    vibrationEnabled,
    setNotificationsEnabled,
    setSoundEnabled,
    setVibrationEnabled,
    setLanguage,
  } = useSettingsStore();

  const handleClose = () => {
    router.back();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleClose}>
          <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile</Text>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIcon}>
              <Ionicons name="person" size={20} color={colors.text.secondary} />
            </View>
            <View style={styles.settingInfo}>
              <Text style={styles.settingName}>Account</Text>
              <Text style={styles.settingDescription}>Manage your account settings</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.text.tertiary} />
          </TouchableOpacity>
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingIcon}>
              <Ionicons name="notifications" size={20} color={colors.text.secondary} />
            </View>
            <View style={styles.settingInfo}>
              <Text style={styles.settingName}>Push Notifications</Text>
              <Text style={styles.settingDescription}>Receive alerts for matches and events</Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{
                false: colors.background.tertiary,
                true: colors.pulse.primary + '40',
              }}
              thumbColor={notificationsEnabled ? colors.pulse.primary : colors.text.tertiary}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingIcon}>
              <Ionicons name="volume-high" size={20} color={colors.text.secondary} />
            </View>
            <View style={styles.settingInfo}>
              <Text style={styles.settingName}>Sound</Text>
              <Text style={styles.settingDescription}>Play sound with notifications</Text>
            </View>
            <Switch
              value={soundEnabled}
              onValueChange={setSoundEnabled}
              trackColor={{
                false: colors.background.tertiary,
                true: colors.pulse.primary + '40',
              }}
              thumbColor={soundEnabled ? colors.pulse.primary : colors.text.tertiary}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingIcon}>
              <Ionicons name="phone-portrait" size={20} color={colors.text.secondary} />
            </View>
            <View style={styles.settingInfo}>
              <Text style={styles.settingName}>Vibration</Text>
              <Text style={styles.settingDescription}>Vibrate with notifications</Text>
            </View>
            <Switch
              value={vibrationEnabled}
              onValueChange={setVibrationEnabled}
              trackColor={{
                false: colors.background.tertiary,
                true: colors.pulse.primary + '40',
              }}
              thumbColor={vibrationEnabled ? colors.pulse.primary : colors.text.tertiary}
            />
          </View>
        </View>

        {/* Display Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Display</Text>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIcon}>
              <Ionicons name="color-palette" size={20} color={colors.text.secondary} />
            </View>
            <View style={styles.settingInfo}>
              <Text style={styles.settingName}>Theme</Text>
              <Text style={styles.settingDescription}>Dark</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.text.tertiary} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => setLanguage(language === 'en' ? 'it' : 'en')}
          >
            <View style={styles.settingIcon}>
              <Ionicons name="language" size={20} color={colors.text.secondary} />
            </View>
            <View style={styles.settingInfo}>
              <Text style={styles.settingName}>Language</Text>
              <Text style={styles.settingDescription}>
                {language === 'en' ? 'English' : 'Italiano'}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.text.tertiary} />
          </TouchableOpacity>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIcon}>
              <Ionicons name="information-circle" size={20} color={colors.text.secondary} />
            </View>
            <View style={styles.settingInfo}>
              <Text style={styles.settingName}>About ScorePulse</Text>
              <Text style={styles.settingDescription}>Version 1.0.0</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.text.tertiary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIcon}>
              <Ionicons name="help-circle" size={20} color={colors.text.secondary} />
            </View>
            <View style={styles.settingInfo}>
              <Text style={styles.settingName}>Help & Support</Text>
              <Text style={styles.settingDescription}>Get help and contact support</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.text.tertiary} />
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            ScorePulse • Your ultimate sports companion
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: spacing.xs,
  },
  title: {
    color: colors.text.primary,
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.background.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.separator,
  },
  settingIcon: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingInfo: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  settingName: {
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
  },
  settingDescription: {
    color: colors.text.secondary,
    fontSize: typography.sizes.sm,
    marginTop: spacing.xs,
  },
  footer: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  footerText: {
    color: colors.text.tertiary,
    fontSize: typography.sizes.sm,
    textAlign: 'center',
  },
});