import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { colors } from '../design/colors';
import { spacing, typography } from '../design/theme';

interface OfflineBannerProps {
  showCatchUpReplay?: boolean;
  missedEvents?: number;
}

export function OfflineBanner({ showCatchUpReplay = false, missedEvents = 0 }: OfflineBannerProps) {
  const [isOnline, setIsOnline] = useState(true);
  const [slideAnim] = useState(new Animated.Value(-50));

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const online = state.isConnected && state.isInternetReachable;
      setIsOnline(online ?? false);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!isOnline) {
      // Slide down animation
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    } else {
      // Slide up animation
      Animated.spring(slideAnim, {
        toValue: -50,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    }
  }, [isOnline, slideAnim]);

  if (isOnline && !showCatchUpReplay) {
    return null;
  }

  const getMessage = () => {
    if (showCatchUpReplay && missedEvents > 0) {
      return `While you were away: ${missedEvents} events`;
    }
    if (!isOnline) {
      return "You're offline - We'll catch you up when you're back";
    }
    return '';
  };

  const getBackgroundColor = () => {
    if (showCatchUpReplay) {
      return colors.pulse.primary;
    }
    return colors.status.warning;
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: getBackgroundColor(),
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <Text style={styles.text}>{getMessage()}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    zIndex: 1000,
  },
  text: {
    color: colors.text.primary,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    textAlign: 'center',
  },
});