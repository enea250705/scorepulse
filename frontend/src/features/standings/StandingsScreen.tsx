import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { colors } from '../../design/colors';
import { spacing, typography, borderRadius } from '../../design/theme';
import { TopBar } from '../../components/TopBar';
import { TeamBadge } from '../../components/TeamBadge';
import { useStandings } from '../../data/hooks/useStandings';
import { leagues, teams } from '../../data/adapters/MockAdapter';
import type { StandingRow } from '../../data/types/domain';

export function StandingsScreen() {
  const [selectedLeague, setSelectedLeague] = useState('pl');
  const { data: standings, isLoading, error } = useStandings(selectedLeague);

  const renderLeagueChip = (league: typeof leagues[0]) => (
    <TouchableOpacity
      key={league.id}
      style={[
        styles.leagueChip,
        selectedLeague === league.id && styles.leagueChipActive,
      ]}
      onPress={() => setSelectedLeague(league.id)}
    >
      <Text
        style={[
          styles.leagueText,
          selectedLeague === league.id && styles.leagueTextActive,
        ]}
      >
        {league.name}
      </Text>
    </TouchableOpacity>
  );

  const renderStandingRow = ({ item, index }: { item: StandingRow; index: number }) => {
    const team = teams.find(t => t.id === item.teamId);
    const isTopFour = index < 4;
    const isRelegation = index >= (standings?.length || 0) - 3;

    return (
      <View style={[
        styles.standingRow,
        isTopFour && styles.topFourRow,
        isRelegation && styles.relegationRow,
      ]}>
        <View style={styles.positionContainer}>
          <Text style={[
            styles.position,
            isTopFour && styles.topFourText,
            isRelegation && styles.relegationText,
          ]}>
            {item.position}
          </Text>
        </View>

        <View style={styles.teamContainer}>
          <TeamBadge 
            name={team?.name || 'Unknown'} 
            shortName={team?.shortName}
            size="small"
            showName={false}
          />
          <Text style={styles.teamName} numberOfLines={1}>
            {team?.name || 'Unknown'}
          </Text>
        </View>

        <View style={styles.statsContainer}>
          <Text style={styles.stat}>{item.played}</Text>
          <Text style={styles.stat}>{item.won}</Text>
          <Text style={styles.stat}>{item.draw}</Text>
          <Text style={styles.stat}>{item.lost}</Text>
          <Text style={styles.stat}>{item.goalsFor}</Text>
          <Text style={styles.stat}>{item.goalsAgainst}</Text>
          <Text style={[styles.stat, styles.goalDifference]}>
            {item.goalDifference > 0 ? '+' : ''}{item.goalDifference}
          </Text>
          <Text style={[styles.stat, styles.points]}>{item.points}</Text>
        </View>

        <View style={styles.formContainer}>
          {item.form?.slice(-5).map((result, idx) => (
            <View
              key={idx}
              style={[
                styles.formDot,
                result === 'W' && styles.winDot,
                result === 'D' && styles.drawDot,
                result === 'L' && styles.lossDot,
              ]}
            />
          ))}
        </View>
      </View>
    );
  };

  const renderHeader = () => (
    <View>
      {/* League Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.leaguesContainer}
      >
        {leagues.map(renderLeagueChip)}
      </ScrollView>

      {/* Table Header */}
      <View style={styles.tableHeader}>
        <View style={styles.positionContainer}>
          <Text style={styles.headerText}>#</Text>
        </View>
        <View style={styles.teamContainer}>
          <Text style={styles.headerText}>Team</Text>
        </View>
        <View style={styles.statsContainer}>
          <Text style={styles.headerStat}>P</Text>
          <Text style={styles.headerStat}>W</Text>
          <Text style={styles.headerStat}>D</Text>
          <Text style={styles.headerStat}>L</Text>
          <Text style={styles.headerStat}>GF</Text>
          <Text style={styles.headerStat}>GA</Text>
          <Text style={styles.headerStat}>GD</Text>
          <Text style={styles.headerStat}>Pts</Text>
        </View>
        <View style={styles.formContainer}>
          <Text style={styles.headerText}>Form</Text>
        </View>
      </View>
    </View>
  );

  if (error) {
    return (
      <View style={styles.container}>
        <TopBar />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Failed to load standings</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TopBar />
      
      <FlashList
        data={standings || []}
        renderItem={renderStandingRow}
        ListHeaderComponent={renderHeader}
        estimatedItemSize={60}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {isLoading ? 'Loading standings...' : 'No standings available'}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  leaguesContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  leagueChip: {
    backgroundColor: colors.background.tertiary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  leagueChipActive: {
    backgroundColor: colors.pulse.primary,
    borderColor: colors.pulse.primary,
  },
  leagueText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
  },
  leagueTextActive: {
    color: colors.text.primary,
    fontWeight: typography.weights.semibold,
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.background.secondary,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  standingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.separator,
    backgroundColor: colors.background.card,
  },
  topFourRow: {
    borderLeftWidth: 3,
    borderLeftColor: colors.events.goal,
  },
  relegationRow: {
    borderLeftWidth: 3,
    borderLeftColor: colors.events.red,
  },
  positionContainer: {
    width: 30,
    alignItems: 'center',
  },
  position: {
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
  },
  topFourText: {
    color: colors.events.goal,
  },
  relegationText: {
    color: colors.events.red,
  },
  teamContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  teamName: {
    color: colors.text.primary,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    marginLeft: spacing.sm,
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 200,
    justifyContent: 'space-between',
  },
  stat: {
    color: colors.text.secondary,
    fontSize: typography.sizes.sm,
    textAlign: 'center',
    minWidth: 20,
  },
  goalDifference: {
    fontWeight: typography.weights.medium,
  },
  points: {
    color: colors.text.primary,
    fontWeight: typography.weights.bold,
  },
  formContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 60,
    justifyContent: 'flex-end',
    gap: 2,
  },
  formDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.text.tertiary,
  },
  winDot: {
    backgroundColor: colors.events.goal,
  },
  drawDot: {
    backgroundColor: colors.events.yellow,
  },
  lossDot: {
    backgroundColor: colors.events.red,
  },
  headerText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
    textTransform: 'uppercase',
  },
  headerStat: {
    color: colors.text.secondary,
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
    textAlign: 'center',
    minWidth: 20,
    textTransform: 'uppercase',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  errorText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
    textAlign: 'center',
  },
  emptyContainer: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
    textAlign: 'center',
  },
});