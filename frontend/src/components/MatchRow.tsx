import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { format } from 'date-fns';
import { colors } from '../design/colors';
import { spacing, typography, borderRadius } from '../design/theme';
import type { Match } from '../data/types/domain';
import { LiveBadge } from './LiveBadge';
import { TeamBadge } from './TeamBadge';
import { EventChip } from './EventChip';
import { useFavoritesStore } from '../state/useFavoritesStore';
import { teams } from '../data/adapters/MockAdapter';

interface MatchRowProps {
  match: Match;
  showDate?: boolean;
  compact?: boolean;
}

export function MatchRow({ match, showDate = false, compact = false }: MatchRowProps) {
  const { isMatchFavorite, toggleMatch } = useFavoritesStore();
  const isFavorite = isMatchFavorite(match.id);

  const homeTeam = teams.find(t => t.id === match.homeId);
  const awayTeam = teams.find(t => t.id === match.awayId);

  const handlePress = () => {
    router.push(`/match/${match.id}`);
  };

  const handleFavoritePress = () => {
    toggleMatch(match.id);
  };

  const getMatchTime = () => {
    if (match.status === 'scheduled') {
      return format(new Date(match.startTime), 'HH:mm');
    }
    return null;
  };

  const recentEvents = [
    { type: 'goal' as const, minute: 23 },
    { type: 'yellow' as const, minute: 45 },
  ];

  return (
    <TouchableOpacity 
      style={[styles.container, compact && styles.compact]}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      {showDate && (
        <Text style={styles.date}>
          {format(new Date(match.startTime), 'MMM dd')}
        </Text>
      )}
      
      <View style={styles.content}>
        {/* Teams */}
        <View style={styles.teamsContainer}>
          <View style={styles.teamRow}>
            <TeamBadge 
              name={homeTeam?.name || 'Home'} 
              shortName={homeTeam?.shortName}
              size="small"
              showName={!compact}
            />
            <Text style={styles.teamName}>{homeTeam?.name || 'Home'}</Text>
          </View>
          
          <View style={styles.teamRow}>
            <TeamBadge 
              name={awayTeam?.name || 'Away'} 
              shortName={awayTeam?.shortName}
              size="small"
              showName={!compact}
            />
            <Text style={styles.teamName}>{awayTeam?.name || 'Away'}</Text>
          </View>
        </View>

        {/* Score and Status */}
        <View style={styles.centerContainer}>
          {match.status === 'scheduled' ? (
            <Text style={styles.time}>{getMatchTime()}</Text>
          ) : (
            <>
              <View style={styles.scoreContainer}>
                <Text style={styles.score}>
                  {match.score.home} - {match.score.away}
                </Text>
              </View>
              <LiveBadge 
                status={match.status} 
                minute={match.minute}
                size="small"
              />
            </>
          )}
        </View>

        {/* Events and Actions */}
        <View style={styles.rightContainer}>
          {!compact && match.status === 'live' && (
            <View style={styles.eventsContainer}>
              {recentEvents.map((event, index) => (
                <EventChip 
                  key={index} 
                  type={event.type} 
                  minute={event.minute}
                  size="small"
                />
              ))}
            </View>
          )}
          
          <TouchableOpacity 
            style={styles.favoriteButton}
            onPress={handleFavoritePress}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons 
              name={isFavorite ? "heart" : "heart-outline"} 
              size={18} 
              color={isFavorite ? colors.pulse.primary : colors.text.tertiary} 
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.card,
    borderRadius: borderRadius.md,
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  compact: {
    padding: spacing.sm,
  },
  date: {
    color: colors.text.tertiary,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    marginBottom: spacing.sm,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  teamsContainer: {
    flex: 1,
  },
  teamRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.xs,
  },
  teamName: {
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
    marginLeft: spacing.sm,
    flex: 1,
  },
  centerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.md,
  },
  scoreContainer: {
    marginBottom: spacing.xs,
  },
  score: {
    color: colors.text.primary,
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    textAlign: 'center',
  },
  time: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
  },
  rightContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    minHeight: 60,
  },
  eventsContainer: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  favoriteButton: {
    padding: spacing.xs,
  },
});