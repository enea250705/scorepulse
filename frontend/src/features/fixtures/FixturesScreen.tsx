import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Ionicons } from '@expo/vector-icons';
import { format, addDays, subDays, startOfDay } from 'date-fns';
import { colors } from '../../design/colors';
import { spacing, typography } from '../../design/theme';
import { TopBar } from '../../components/TopBar';
import { MatchRow } from '../../components/MatchRow';
import { useFixtures } from '../../data/hooks/useFixtures';
import type { Sport } from '../../data/types/domain';

export function FixturesScreen() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSport, setSelectedSport] = useState<Sport | undefined>('football');
  
  const { data: fixtures, isLoading, error, refetch } = useFixtures(selectedDate, selectedSport);

  const handleDateChange = (direction: 'prev' | 'next') => {
    setSelectedDate(current => 
      direction === 'prev' ? subDays(current, 1) : addDays(current, 1)
    );
  };

  const isToday = (date: Date) => {
    return startOfDay(date).getTime() === startOfDay(new Date()).getTime();
  };

  const renderMatch = ({ item }: { item: any }) => (
    <MatchRow match={item} showDate={false} />
  );

  const renderHeader = () => (
    <View>
      {/* Date Navigation */}
      <View style={styles.dateContainer}>
        <TouchableOpacity 
          style={styles.dateButton}
          onPress={() => handleDateChange('prev')}
        >
          <Ionicons name="chevron-back" size={24} color={colors.text.primary} />
        </TouchableOpacity>
        
        <View style={styles.dateInfo}>
          <Text style={styles.dateText}>
            {isToday(selectedDate) ? 'Today' : format(selectedDate, 'EEEE')}
          </Text>
          <Text style={styles.dateSubtext}>
            {format(selectedDate, 'MMM dd, yyyy')}
          </Text>
        </View>
        
        <TouchableOpacity 
          style={styles.dateButton}
          onPress={() => handleDateChange('next')}
        >
          <Ionicons name="chevron-forward" size={24} color={colors.text.primary} />
        </TouchableOpacity>
      </View>

      {/* Results Count */}
      <View style={styles.countContainer}>
        <Text style={styles.countText}>
          {fixtures?.length || 0} matches scheduled
        </Text>
      </View>
    </View>
  );

  if (error) {
    return (
      <View style={styles.container}>
        <TopBar />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Failed to load fixtures</Text>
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
      
      <FlashList
        data={fixtures || []}
        renderItem={renderMatch}
        ListHeaderComponent={renderHeader}
        estimatedItemSize={100}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {isLoading ? 'Loading fixtures...' : 'No matches scheduled for this date'}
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
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  dateButton: {
    padding: spacing.sm,
    borderRadius: 8,
    backgroundColor: colors.background.tertiary,
  },
  dateInfo: {
    alignItems: 'center',
  },
  dateText: {
    color: colors.text.primary,
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
  dateSubtext: {
    color: colors.text.secondary,
    fontSize: typography.sizes.sm,
    marginTop: spacing.xs,
  },
  countContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  countText: {
    color: colors.text.secondary,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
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