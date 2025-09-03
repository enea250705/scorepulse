import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { colors } from '../../design/colors';
import { spacing, typography, borderRadius } from '../../design/theme';
import { TopBar } from '../../components/TopBar';
import { MatchRow } from '../../components/MatchRow';
import { TeamBadge } from '../../components/TeamBadge';
import { PlayerAvatar } from '../../components/PlayerAvatar';
import { useFavoritesStore } from '../../state/useFavoritesStore';
import { useLiveMatches } from '../../data/hooks/useLiveMatches';
import { teams, players } from '../../data/adapters/MockAdapter';

type TabType = 'teams' | 'players';

export function FavoritesScreen() {
  const [activeTab, setActiveTab] = useState<TabType>('teams');
  const { getFavoriteTeams, getFavoritePlayers } = useFavoritesStore();
  const { data: liveMatches } = useLiveMatches();

  const favoriteTeamIds = getFavoriteTeams();
  const favoritePlayerIds = getFavoritePlayers();

  const favoriteTeams = teams.filter(team => favoriteTeamIds.includes(team.id));
  const favoritePlayers = players.filter(player => favoritePlayerIds.includes(player.id));

  // Get matches involving favorite teams
  const favoriteMatches = liveMatches?.filter(match => 
    favoriteTeamIds.includes(match.homeId) || favoriteTeamIds.includes(match.awayId)
  ) || [];

  const renderTeamCard = ({ item: team }: { item: typeof teams[0] }) => (
    <View style={styles.card}>
      <TeamBadge 
        name={team.name} 
        shortName={team.shortName}
        size="large"
        showName={true}
      />
      <Text style={styles.cardTitle}>{team.name}</Text>
      <Text style={styles.cardSubtitle}>{team.leagueId.toUpperCase()}</Text>
    </View>
  );

  const renderPlayerCard = ({ item: player }: { item: typeof players[0] }) => {
    const team = teams.find(t => t.id === player.teamId);
    return (
      <View style={styles.card}>
        <PlayerAvatar 
          name={player.name}
          size="large"
        />
        <Text style={styles.cardTitle}>{player.name}</Text>
        <Text style={styles.cardSubtitle}>{team?.shortName || 'Unknown'}</Text>
        <Text style={styles.cardDetail}>{player.position}</Text>
      </View>
    );
  };

  const renderMatch = ({ item }: { item: any }) => (
    <MatchRow match={item} />
  );

  const renderTabContent = () => {
    if (activeTab === 'teams') {
      return (
        <View style={styles.tabContent}>
          {favoriteMatches.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🔴 Live Matches</Text>
              <FlashList
                data={favoriteMatches}
                renderItem={renderMatch}
                estimatedItemSize={100}
                scrollEnabled={false}
              />
            </View>
          )}
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>⭐ Favorite Teams ({favoriteTeams.length})</Text>
            {favoriteTeams.length > 0 ? (
              <FlashList
                data={favoriteTeams}
                renderItem={renderTeamCard}
                numColumns={2}
                estimatedItemSize={150}
                contentContainerStyle={styles.gridContent}
              />
            ) : (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No favorite teams yet</Text>
                <Text style={styles.emptySubtext}>
                  Tap the heart icon on any team to add them here
                </Text>
              </View>
            )}
          </View>
        </View>
      );
    }

    return (
      <View style={styles.tabContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⭐ Favorite Players ({favoritePlayers.length})</Text>
          {favoritePlayers.length > 0 ? (
            <FlashList
              data={favoritePlayers}
              renderItem={renderPlayerCard}
              numColumns={2}
              estimatedItemSize={150}
              contentContainerStyle={styles.gridContent}
            />
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No favorite players yet</Text>
              <Text style={styles.emptySubtext}>
                Follow players to track their performance and get alerts
              </Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <TopBar />
      
      {/* Tab Selector */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'teams' && styles.activeTab]}
          onPress={() => setActiveTab('teams')}
        >
          <Text style={[styles.tabText, activeTab === 'teams' && styles.activeTabText]}>
            Teams
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'players' && styles.activeTab]}
          onPress={() => setActiveTab('players')}
        >
          <Text style={[styles.tabText, activeTab === 'players' && styles.activeTabText]}>
            Players
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {renderTabContent()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.background.secondary,
    margin: spacing.md,
    borderRadius: borderRadius.md,
    padding: spacing.xs,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: colors.pulse.primary,
  },
  tabText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
  },
  activeTabText: {
    color: colors.text.primary,
    fontWeight: typography.weights.semibold,
  },
  scrollView: {
    flex: 1,
  },
  tabContent: {
    flex: 1,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.background.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    margin: spacing.xs,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    flex: 1,
    minHeight: 120,
  },
  cardTitle: {
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  cardSubtitle: {
    color: colors.text.secondary,
    fontSize: typography.sizes.sm,
    marginTop: spacing.xs,
  },
  cardDetail: {
    color: colors.text.tertiary,
    fontSize: typography.sizes.xs,
    marginTop: spacing.xs,
  },
  gridContent: {
    paddingHorizontal: spacing.md,
  },
  emptyContainer: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    color: colors.text.tertiary,
    fontSize: typography.sizes.sm,
    textAlign: 'center',
    lineHeight: 20,
  },
});