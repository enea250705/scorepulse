import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Animated } from 'react-native';
import { colors } from '../design/colors';
import { spacing, typography, borderRadius } from '../design/theme';

interface LiveBadgeProps {
  minute?: number;
  status: 'live' | 'ht' | 'ft' | 'scheduled';
  size?: 'small' | 'medium' | 'large';
}

export function LiveBadge({ minute, status, size = 'medium' }: LiveBadgeProps) {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (status === 'live') {
      const pulse = () => {
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ]).start(() => pulse());
      };
      pulse();
    }
  }, [status, pulseAnim]);

  const getStatusText = () => {
    switch (status) {
      case 'live':
        return minute ? `${minute}'` : 'LIVE';
      case 'ht':
        return 'HT';
      case 'ft':
        return 'FT';
      default:
        return '';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'live':
        return colors.status.live;
      case 'ht':
        return colors.status.warning;
      case 'ft':
        return colors.text.tertiary;
      default:
        return colors.text.tertiary;
    }
  };

  if (status === 'scheduled') {
    return null;
  }

  const sizeStyles = {
    small: { paddingHorizontal: 6, paddingVertical: 2, fontSize: 10 },
    medium: { paddingHorizontal: 8, paddingVertical: 4, fontSize: 12 },
    large: { paddingHorizontal: 10, paddingVertical: 6, fontSize: 14 },
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: getStatusColor(),
          transform: status === 'live' ? [{ scale: pulseAnim }] : [],
          paddingHorizontal: sizeStyles[size].paddingHorizontal,
          paddingVertical: sizeStyles[size].paddingVertical,
        },
      ]}
    >
      <Text style={[styles.text, { fontSize: sizeStyles[size].fontSize }]}>
        {getStatusText()}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 35,
  },
  text: {
    color: colors.text.primary,
    fontWeight: typography.weights.bold,
    textAlign: 'center',
  },
});