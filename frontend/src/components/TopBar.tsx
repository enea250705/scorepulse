import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { colors } from '../design/colors';
import { spacing, typography } from '../design/theme';

interface TopBarProps {
  title?: string;
  showSearch?: boolean;
  showProfile?: boolean;
}

export function TopBar({ title = 'ScorePulse', showSearch = true, showProfile = true }: TopBarProps) {
  const insets = useSafeAreaInsets();

  const handleSearchPress = () => {
    router.push('/modals/search');
  };

  const handleProfilePress = () => {
    router.push('/modals/settings');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.sm }]}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        
        <View style={styles.actions}>
          {showSearch && (
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handleSearchPress}
              activeOpacity={0.7}
            >
              <Ionicons name="search" size={24} color={colors.text.secondary} />
            </TouchableOpacity>
          )}
          
          {showProfile && (
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handleProfilePress}
              activeOpacity={0.7}
            >
              <Ionicons name="person-circle" size={24} color={colors.text.secondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.text.primary,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: spacing.xs,
    marginLeft: spacing.sm,
  },
});