import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../design/colors';
import { spacing, typography, borderRadius } from '../design/theme';

interface TeamBadgeProps {
  name: string;
  shortName?: string;
  logoUrl?: string;
  size?: 'small' | 'medium' | 'large';
  showName?: boolean;
}

export function TeamBadge({ 
  name, 
  shortName, 
  logoUrl, 
  size = 'medium', 
  showName = true 
}: TeamBadgeProps) {
  const sizeConfig = {
    small: { 
      containerSize: 24, 
      fontSize: typography.sizes.xs,
      textSize: 8,
    },
    medium: { 
      containerSize: 32, 
      fontSize: typography.sizes.sm,
      textSize: 10,
    },
    large: { 
      containerSize: 48, 
      fontSize: typography.sizes.md,
      textSize: 12,
    },
  };

  const config = sizeConfig[size];
  const displayName = shortName || name.substring(0, 3).toUpperCase();

  return (
    <View style={styles.container}>
      <View 
        style={[
          styles.badge,
          {
            width: config.containerSize,
            height: config.containerSize,
          },
        ]}
      >
        <Text 
          style={[
            styles.badgeText,
            { fontSize: config.textSize },
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {displayName}
        </Text>
      </View>
      
      {showName && (
        <Text 
          style={[styles.name, { fontSize: config.fontSize }]}
          numberOfLines={1}
        >
          {shortName || name}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  badge: {
    backgroundColor: colors.background.tertiary,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  badgeText: {
    color: colors.text.primary,
    fontWeight: typography.weights.bold,
    textAlign: 'center',
  },
  name: {
    color: colors.text.secondary,
    fontWeight: typography.weights.medium,
    textAlign: 'center',
    maxWidth: 60,
  },
});