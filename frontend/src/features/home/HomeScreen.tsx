import React, { useState, useMemo } from 'react';
import { View, StyleSheet, ScrollView, Text, TouchableOpacity, RefreshControl } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { colors } from '../../design/colors';
import { spacing, typography } from '../../design/theme';
import { TopBar } from '../../components/TopBar';
import { MatchRow } from '../../components/MatchRow';
import { OfflineBanner } from '../../components/OfflineBanner';
import { AdBanner } from '../../components/AdBanner';
import { useLiveMatchesWithFavorites } from '../../data/hooks/useLiveMatches';
import { useFavoritesStore } from '../../state/useFavoritesStore';
import type { Sport } from '../../data/types/domain';

const SPORT_FILTERS = [
  { id: 'all', name: 'All', sport: undefined },
  { id: 'football', name: 'Football', sport: 'football' as Sport },
  { id: 'basketball', name: 'Basketball', sport: 'basketball' as Sport },
  { id: 'tennis', name: 'Tennis', sport: 'tennis' as Sport },
];

export function HomeScreen() {
  const [selectedSport, setSelectedSport] = useState<Sport | undefined>(undefined);
  const favoriteTeams = useFavoritesStore(state => state.getFavoriteTeams());
  
  const { 
    data: matches, 
    favoriteMatches, 
    regularMatches, 
    isLoading, 
    error, 
    refetch 
  } = useLiveMatchesWithFavorites(selectedSport, favoriteTeams);

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const renderSportFilter = ({ item }: { item: typeof SPORT_FILTERS[0] }) => (
    <TouchableOpacity
      style={[
        styles.filterChip,
        selectedSport === item.sport && styles.filterChipActive,
      ]}
      onPress={() => setSelectedSport(item.sport)}
    >
      <Text
        style={[
          styles.filterText,
          selectedSport === item.sport && styles.filterTextActive,
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderMatch = ({ item }: { item: any }) => (
    <MatchRow match={item} />
  );

  const renderListHeader = () => (
    <View>
      {/* Sport Filters */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersContainer}
      >
        {SPORT_FILTERS.map((filter) => (
          <TouchableOpacity
            key={filter.id}
            style={[
              styles.filterChip,
              selectedSport === filter.sport && styles.filterChipActive,
            ]}
            onPress={() => setSelectedSport(filter.sport)}
          >
            <Text
              style={[
                styles.filterText,
                selectedSport === filter.sport && styles.filterTextActive,
              ]}
            >
              {filter.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Favorite Matches Section */}
      {favoriteMatches.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⭐ Your Matches</Text>
          {favoriteMatches.map((match) => (
            <MatchRow key={match.id} match={match} />
          ))}
        </View>
      )}

      {/* Live Matches Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          🔴 Live Matches ({regularMatches.length})
        </Text>
      </View>
    </View>
  );

  const renderListFooter = () => (
    <View style={styles.footer}>
      <AdBanner variant="banner" />
    </View>
  );

  if (error) {
    return (
      <View style={styles.container}>
        <TopBar />
        <OfflineBanner />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Failed to load matches</Text>
          <TouchableOpacity style={styles.retryButton} onPress={() => refetch()}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TopBar />
      <OfflineBanner />
      
      <FlashList
        data={regularMatches}
        renderItem={renderMatch}
        ListHeaderComponent={renderListHeader}
        ListFooterComponent={renderListFooter}
        estimatedItemSize={100}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.pulse.primary}
            colors={[colors.pulse.primary]}
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {isLoading ? 'Loading matches...' : 'No live matches right now'}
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
  filtersContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  filterChip: {
    backgroundColor: colors.background.tertiary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.pulse.primary,
    borderColor: colors.pulse.primary,
  },
  filterText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
  },
  filterTextActive: {
    color: colors.text.primary,
    fontWeight: typography.weights.semibold,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  footer: {
    padding: spacing.md,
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
    marginBottom: spacing.md,
  },
  retryButton: {
    backgroundColor: colors.pulse.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  retryText: {
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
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