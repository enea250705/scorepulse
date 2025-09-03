import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../design/colors';
import { spacing, typography, borderRadius } from '../design/theme';
import type { EventType } from '../data/types/domain';

interface EventChipProps {
  type: EventType;
  minute?: number;
  size?: 'small' | 'medium' | 'large';
  showMinute?: boolean;
}

export function EventChip({ 
  type, 
  minute, 
  size = 'medium', 
  showMinute = true 
}: EventChipProps) {
  const getEventConfig = () => {
    switch (type) {
      case 'goal':
      case 'goal_pen':
      case 'goal_og':
        return {
          icon: 'football' as const,
          color: colors.events.goal,
          label: '⚽',
        };
      case 'yellow':
        return {
          icon: 'square' as const,
          color: colors.events.yellow,
          label: '🟨',
        };
      case 'red':
        return {
          icon: 'square' as const,
          color: colors.events.red,
          label: '🟥',
        };
      case 'sub_in':
      case 'sub_out':
        return {
          icon: 'swap-horizontal' as const,
          color: colors.events.sub,
          label: '🔄',
        };
      case 'var':
        return {
          icon: 'eye' as const,
          color: colors.events.var,
          label: 'VAR',
        };
      default:
        return {
          icon: 'information-circle' as const,
          color: colors.text.tertiary,
          label: '•',
        };
    }
  };

  const config = getEventConfig();
  
  const sizeConfig = {
    small: {
      container: { paddingHorizontal: 4, paddingVertical: 2 },
      text: { fontSize: 8 },
      icon: 10,
    },
    medium: {
      container: { paddingHorizontal: 6, paddingVertical: 3 },
      text: { fontSize: 10 },
      icon: 12,
    },
    large: {
      container: { paddingHorizontal: 8, paddingVertical: 4 },
      text: { fontSize: 12 },
      icon: 16,
    },
  };

  const currentSize = sizeConfig[size];

  return (
    <View 
      style={[
        styles.container,
        currentSize.container,
        { backgroundColor: config.color + '20', borderColor: config.color },
      ]}
    >
      <Text style={[styles.label, currentSize.text, { color: config.color }]}>
        {config.label}
      </Text>
      {showMinute && minute && (
        <Text style={[styles.minute, currentSize.text, { color: config.color }]}>
          {minute}'
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  label: {
    fontWeight: typography.weights.bold,
    textAlign: 'center',
  },
  minute: {
    fontWeight: typography.weights.medium,
  },
});