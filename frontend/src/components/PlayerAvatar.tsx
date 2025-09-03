import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../design/colors';
import { typography, borderRadius } from '../design/theme';

interface PlayerAvatarProps {
  name: string;
  avatarUrl?: string;
  size?: 'small' | 'medium' | 'large';
  rating?: number;
}

export function PlayerAvatar({ 
  name,
  avatarUrl,
  size = 'medium',
  rating,
}: PlayerAvatarProps) {
  const sizeConfig = {
    small: { 
      containerSize: 24, 
      fontSize: 10,
    },
    medium: { 
      containerSize: 40, 
      fontSize: 14,
    },
    large: { 
      containerSize: 60, 
      fontSize: 20,
    },
  };

  const config = sizeConfig[size];
  const initials = name
    .split(' ')
    .map(word => word[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  const getRatingColor = (rating: number) => {
    if (rating >= 8.5) return colors.events.goal;
    if (rating >= 7.5) return colors.status.warning;
    if (rating >= 6.5) return colors.status.info;
    return colors.text.tertiary;
  };

  return (
    <View style={styles.container}>
      <View 
        style={[
          styles.avatar,
          {
            width: config.containerSize,
            height: config.containerSize,
          },
        ]}
      >
        <Text 
          style={[
            styles.initials,
            { fontSize: config.fontSize },
          ]}
        >
          {initials}
        </Text>
      </View>
      
      {rating && (
        <View 
          style={[
            styles.ratingBadge,
            { backgroundColor: getRatingColor(rating) },
          ]}
        >
          <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  avatar: {
    backgroundColor: colors.pulse.primary,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.background.tertiary,
  },
  initials: {
    color: colors.text.primary,
    fontWeight: typography.weights.bold,
    textAlign: 'center',
  },
  ratingBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    minWidth: 20,
    alignItems: 'center',
  },
  ratingText: {
    color: colors.text.primary,
    fontSize: 8,
    fontWeight: typography.weights.bold,
  },
});