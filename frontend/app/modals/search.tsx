import React, { useState } from 'react';
import { View, StyleSheet, TextInput, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../src/design/colors';
import { spacing, typography, borderRadius } from '../../src/design/theme';
import { TeamBadge } from '../../src/components/TeamBadge';
import { PlayerAvatar } from '../../src/components/PlayerAvatar';
import { useSearch } from '../../src/data/hooks/useSearch';

export default function SearchModal() {
  const [query, setQuery] = useState('');
  const insets = useSafeAreaInsets();
  const { data: results, isLoading } = useSearch(query, query.length >= 2);

  const handleClose = () => {
    router.back();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={colors.text.secondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search teams, players, leagues..."
            placeholderTextColor={colors.text.tertiary}
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={20} color={colors.text.secondary} />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
          <Text style={styles.closeText}>Cancel</Text>
        </TouchableOpacity>
      </View>

      {/* Results */}
      <ScrollView style={styles.results} showsVerticalScrollIndicator={false}>
        {isLoading && query.length >= 2 && (
          <Text style={styles.loadingText}>Searching...</Text>
        )}

        {results && !isLoading && (
          <>
            {/* Teams */}
            {results.teams.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Teams</Text>
                {results.teams.map((team) => (
                  <TouchableOpacity 
                    key={team.id} 
                    style={styles.resultItem}
                    onPress={() => {
                      // Navigate to team details (placeholder)
                      router.back();
                    }}
                  >
                    <TeamBadge 
                      name={team.name} 
                      shortName={team.shortName}
                      size="small"
                      showName={false}
                    />
                    <View style={styles.resultInfo}>
                      <Text style={styles.resultName}>{team.name}</Text>
                      <Text style={styles.resultDescription}>
                        {team.leagueId.toUpperCase()}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Players */}
            {results.players.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Players</Text>
                {results.players.map((player) => (
                  <TouchableOpacity 
                    key={player.id} 
                    style={styles.resultItem}
                    onPress={() => {
                      // Navigate to player details (placeholder)
                      router.back();
                    }}
                  >
                    <PlayerAvatar name={player.name} size="small" />
                    <View style={styles.resultInfo}>
                      <Text style={styles.resultName}>{player.name}</Text>
                      <Text style={styles.resultDescription}>
                        {player.position} • {player.teamId.toUpperCase()}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Matches */}
            {results.matches.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Matches</Text>
                {results.matches.map((match) => (
                  <TouchableOpacity 
                    key={match.id} 
                    style={styles.resultItem}
                    onPress={() => {
                      router.back();
                      router.push(`/match/${match.id}`);
                    }}
                  >
                    <View style={styles.matchInfo}>
                      <Text style={styles.resultName}>
                        {match.homeId} vs {match.awayId}
                      </Text>
                      <Text style={styles.resultDescription}>
                        {match.status === 'live' ? 'Live' : 'Scheduled'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* No results */}
            {query.length >= 2 && !isLoading && 
             results.teams.length === 0 && 
             results.players.length === 0 && 
             results.matches.length === 0 && (
              <View style={styles.noResults}>
                <Text style={styles.noResultsText}>No results found</Text>
                <Text style={styles.noResultsSubtext}>
                  Try searching with different keywords
                </Text>
              </View>
            )}
          </>
        )}

        {/* Suggestions when no query */}
        {query.length === 0 && (
          <View style={styles.suggestions}>
            <Text style={styles.suggestionsTitle}>Popular searches</Text>
            {['Arsenal', 'Messi', 'Premier League', 'Real Madrid'].map((suggestion) => (
              <TouchableOpacity 
                key={suggestion}
                style={styles.suggestionItem}
                onPress={() => setQuery(suggestion)}
              >
                <Ionicons name="trending-up" size={16} color={colors.text.tertiary} />
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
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
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.md,
  },
  searchInput: {
    flex: 1,
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    marginLeft: spacing.sm,
  },
  closeButton: {
    padding: spacing.xs,
  },
  closeText: {
    color: colors.pulse.primary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
  },
  results: {
    flex: 1,
    padding: spacing.md,
  },
  loadingText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.md,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.separator,
  },
  resultInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  resultName: {
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
  },
  resultDescription: {
    color: colors.text.secondary,
    fontSize: typography.sizes.sm,
    marginTop: spacing.xs,
  },
  matchInfo: {
    flex: 1,
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  noResultsText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
    marginBottom: spacing.sm,
  },
  noResultsSubtext: {
    color: colors.text.tertiary,
    fontSize: typography.sizes.sm,
    textAlign: 'center',
  },
  suggestions: {
    paddingTop: spacing.md,
  },
  suggestionsTitle: {
    color: colors.text.primary,
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.md,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.separator,
  },
  suggestionText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
    marginLeft: spacing.sm,
  },
});