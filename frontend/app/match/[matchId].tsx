import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../src/design/colors';
import { spacing, typography, borderRadius } from '../../src/design/theme';
import { TeamBadge } from '../../src/components/TeamBadge';
import { LiveBadge } from '../../src/components/LiveBadge';
import { EventChip } from '../../src/components/EventChip';
import { useMatch } from '../../src/data/hooks/useMatch';
import { teams } from '../../src/data/adapters/MockAdapter';

export default function MatchDetails() {
  const { matchId } = useLocalSearchParams<{ matchId: string }>();
  const insets = useSafeAreaInsets();
  
  const { data: matchData, isLoading, error } = useMatch(matchId!);

  const handleBack = () => {
    router.back();
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Match Details</Text>
        </View>
        <View style={styles.loading}>
          <Text style={styles.loadingText}>Loading match...</Text>
        </View>
      </View>
    );
  }

  if (error || !matchData) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Match Details</Text>
        </View>
        <View style={styles.error}>
          <Text style={styles.errorText}>Failed to load match details</Text>
        </View>
      </View>
    );
  }

  const { match, events } = matchData;
  const homeTeam = teams.find(t => t.id === match.homeId);
  const awayTeam = teams.find(t => t.id === match.awayId);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Match Details</Text>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="heart-outline" size={24} color={colors.text.secondary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Match Header */}
        <View style={styles.matchHeader}>
          <View style={styles.teamsContainer}>
            <View style={styles.teamSection}>
              <TeamBadge 
                name={homeTeam?.name || 'Home'} 
                shortName={homeTeam?.shortName}
                size="large"
              />
              <Text style={styles.teamName}>{homeTeam?.name || 'Home'}</Text>
            </View>

            <View style={styles.scoreSection}>
              <View style={styles.scoreContainer}>
                <Text style={styles.score}>
                  {match.score.home} - {match.score.away}
                </Text>
              </View>
              <LiveBadge 
                status={match.status} 
                minute={match.minute}
                size="medium"
              />
              {match.venue && (
                <Text style={styles.venue}>{match.venue}</Text>
              )}
            </View>

            <View style={styles.teamSection}>
              <TeamBadge 
                name={awayTeam?.name || 'Away'} 
                shortName={awayTeam?.shortName}
                size="large"
              />
              <Text style={styles.teamName}>{awayTeam?.name || 'Away'}</Text>
            </View>
          </View>
        </View>

        {/* Match Timeline */}
        <View style={styles.timeline}>
          <Text style={styles.sectionTitle}>Timeline</Text>
          
          {events.length > 0 ? (
            <View style={styles.eventsContainer}>
              {events.map((event) => (
                <View key={event.id} style={styles.eventRow}>
                  <Text style={styles.eventMinute}>{event.minute}'</Text>
                  <EventChip 
                    type={event.type} 
                    minute={event.minute}
                    showMinute={false}
                  />
                  <Text style={styles.eventDescription}>
                    {event.type === 'goal' && 'Goal scored'}
                    {event.type === 'yellow' && 'Yellow card'}
                    {event.type === 'red' && 'Red card'}
                    {event.type === 'sub_in' && 'Substitution'}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.noEvents}>No events yet</Text>
          )}
        </View>

        {/* Quick Stats */}
        {matchData.stats && (
          <View style={styles.stats}>
            <Text style={styles.sectionTitle}>Match Stats</Text>
            
            <View style={styles.statRow}>
              <Text style={styles.statValue}>{matchData.stats.possession.home}%</Text>
              <Text style={styles.statLabel}>Possession</Text>
              <Text style={styles.statValue}>{matchData.stats.possession.away}%</Text>
            </View>
            
            <View style={styles.statRow}>
              <Text style={styles.statValue}>{matchData.stats.shots.home}</Text>
              <Text style={styles.statLabel}>Shots</Text>
              <Text style={styles.statValue}>{matchData.stats.shots.away}</Text>
            </View>
            
            <View style={styles.statRow}>
              <Text style={styles.statValue}>{matchData.stats.shotsOnTarget.home}</Text>
              <Text style={styles.statLabel}>Shots on Target</Text>
              <Text style={styles.statValue}>{matchData.stats.shotsOnTarget.away}</Text>
            </View>
          </View>
        )}

        {/* Placeholder for Pulse Mode */}
        <View style={styles.pulseMode}>
          <Text style={styles.sectionTitle}>Pulse Mode</Text>
          <View style={styles.pulseContainer}>
            <Text style={styles.pulseText}>Live intensity visualization coming soon...</Text>
            <View style={styles.pulsePlaceholder}>
              <Text style={styles.pulseEmoji}>📈</Text>
            </View>
          </View>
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
  headerTitle: {
    color: colors.text.primary,
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
  actionButton: {
    padding: spacing.xs,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
  },
  error: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
  },
  matchHeader: {
    backgroundColor: colors.background.card,
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  teamsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  teamSection: {
    alignItems: 'center',
    flex: 1,
  },
  teamName: {
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  scoreSection: {
    alignItems: 'center',
    flex: 1,
  },
  scoreContainer: {
    marginBottom: spacing.sm,
  },
  score: {
    color: colors.text.primary,
    fontSize: typography.sizes.xxxl,
    fontWeight: typography.weights.bold,
    textAlign: 'center',
  },
  venue: {
    color: colors.text.tertiary,
    fontSize: typography.sizes.sm,
    marginTop: spacing.sm,
  },
  timeline: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  stats: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.md,
  },
  eventsContainer: {
    gap: spacing.md,
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  eventMinute: {
    color: colors.text.secondary,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    width: 30,
  },
  eventDescription: {
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    flex: 1,
  },
  noEvents: {
    color: colors.text.tertiary,
    fontSize: typography.sizes.md,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.separator,
  },
  statValue: {
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    width: 50,
    textAlign: 'center',
  },
  statLabel: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
    flex: 1,
    textAlign: 'center',
  },
  pulseMode: {
    padding: spacing.lg,
  },
  pulseContainer: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  pulseText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  pulsePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.pulse.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseEmoji: {
    fontSize: 24,
  },
});