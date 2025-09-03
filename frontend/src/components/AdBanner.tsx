import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../design/colors';
import { spacing, typography, borderRadius } from '../design/theme';

interface AdBannerProps {
  variant: 'banner' | 'interstitial';
  test?: boolean;
}

export function AdBanner({ variant, test = true }: AdBannerProps) {
  if (!test) {
    // In production, this would render actual ads
    return null;
  }

  const getBannerStyle = () => {
    switch (variant) {
      case 'banner':
        return {
          height: 80,
          backgroundColor: colors.background.tertiary,
          borderColor: colors.border,
        };
      case 'interstitial':
        return {
          height: 250,
          backgroundColor: colors.background.secondary,
          borderColor: colors.pulse.primary,
        };
      default:
        return {};
    }
  };

  return (
    <View style={[styles.container, getBannerStyle()]}>
      <Text style={styles.text}>
        Ad ({variant === 'banner' ? 'Banner' : 'Interstitial'})
      </Text>
      <Text style={styles.subtext}>
        Placeholder for {variant} advertisement
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: borderRadius.md,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.sm,
  },
  text: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    marginBottom: spacing.xs,
  },
  subtext: {
    color: colors.text.tertiary,
    fontSize: typography.sizes.sm,
    textAlign: 'center',
  },
});