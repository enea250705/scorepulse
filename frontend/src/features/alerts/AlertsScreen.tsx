import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../design/colors';
import { spacing, typography, borderRadius } from '../../design/theme';
import { TopBar } from '../../components/TopBar';
import { useAlertsStore } from '../../state/useAlertsStore';
import { useNotifications } from '../../providers/NotificationsProvider';

export function AlertsScreen() {
  const {
    globalAlerts,
    updateGlobalAlerts,
    getAllPlayerRules,
    getAllTeamRules,
    getRulesSummary,
  } = useAlertsStore();

  const { scheduleLocalNotification } = useNotifications();
  const [expandedSection, setExpandedSection] = useState<string | null>('global');

  const playerRules = getAllPlayerRules();
  const teamRules = getAllTeamRules();

  const handleGlobalAlertToggle = (key: keyof typeof globalAlerts) => {
    updateGlobalAlerts({ [key]: !globalAlerts[key] });
    
    // Show test notification
    if (!globalAlerts[key]) {
      scheduleLocalNotification(
        'Alert Enabled',
        `You'll now receive ${key} notifications`
      );
    }
  };

  const renderGlobalAlerts = () => (
    <View style={styles.section}>
      <TouchableOpacity
        style={styles.sectionHeader}
        onPress={() => setExpandedSection(expandedSection === 'global' ? null : 'global')}
      >
        <Text style={styles.sectionTitle}>🌍 Global Alerts</Text>
        <Ionicons
          name={expandedSection === 'global' ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={colors.text.secondary}
        />
      </TouchableOpacity>

      {expandedSection === 'global' && (
        <View style={styles.sectionContent}>
          <AlertToggle
            label="Goals scored"
            description="Get notified when any goal is scored"
            value={globalAlerts.goals}
            onToggle={() => handleGlobalAlertToggle('goals')}
            icon="football"
          />
          <AlertToggle
            label="Red cards"
            description="Get notified for red card incidents"
            value={globalAlerts.redCards}
            onToggle={() => handleGlobalAlertToggle('redCards')}
            icon="square"
            iconColor={colors.events.red}
          />
          <AlertToggle
            label="Match start"
            description="Get notified when matches kick off"
            value={globalAlerts.kickoff}
            onToggle={() => handleGlobalAlertToggle('kickoff')}
            icon="play"
          />
          <AlertToggle
            label="Full time"
            description="Get notified when matches end"
            value={globalAlerts.fullTime}
            onToggle={() => handleGlobalAlertToggle('fullTime')}
            icon="stop"
          />
          <AlertToggle
            label="VAR decisions"
            description="Get notified for VAR reviews and decisions"
            value={globalAlerts.varDecisions}
            onToggle={() => handleGlobalAlertToggle('varDecisions')}
            icon="eye"
            iconColor={colors.events.var}
          />
        </View>
      )}
    </View>
  );

  const renderPlayerRules = () => (
    <View style={styles.section}>
      <TouchableOpacity
        style={styles.sectionHeader}
        onPress={() => setExpandedSection(expandedSection === 'players' ? null : 'players')}
      >
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>👤 Player Alerts</Text>
          <Text style={styles.sectionCount}>({playerRules.length})</Text>
        </View>
        <Ionicons
          name={expandedSection === 'players' ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={colors.text.secondary}
        />
      </TouchableOpacity>

      {expandedSection === 'players' && (
        <View style={styles.sectionContent}>
          {playerRules.length > 0 ? (
            playerRules.map((rule, index) => (
              <View key={rule.playerId} style={styles.ruleCard}>
                <Text style={styles.ruleTitle}>Player {rule.playerId}</Text>
                <Text style={styles.ruleDescription}>
                  Custom alerts configured
                </Text>
              </View>
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No player alerts set up</Text>
              <Text style={styles.emptySubtext}>
                Go to a player's profile to set up custom alerts
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );

  const renderTeamRules = () => (
    <View style={styles.section}>
      <TouchableOpacity
        style={styles.sectionHeader}
        onPress={() => setExpandedSection(expandedSection === 'teams' ? null : 'teams')}
      >
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>🏆 Team Alerts</Text>
          <Text style={styles.sectionCount}>({teamRules.length})</Text>
        </View>
        <Ionicons
          name={expandedSection === 'teams' ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={colors.text.secondary}
        />
      </TouchableOpacity>

      {expandedSection === 'teams' && (
        <View style={styles.sectionContent}>
          {teamRules.length > 0 ? (
            teamRules.map((rule, index) => (
              <View key={rule.teamId} style={styles.ruleCard}>
                <Text style={styles.ruleTitle}>Team {rule.teamId}</Text>
                <Text style={styles.ruleDescription}>
                  Custom alerts configured
                </Text>
              </View>
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No team alerts set up</Text>
              <Text style={styles.emptySubtext}>
                Go to a team's profile to set up custom alerts
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <TopBar />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Notifications</Text>
          <Text style={styles.subtitle}>{getRulesSummary()}</Text>
        </View>

        {renderGlobalAlerts()}
        {renderPlayerRules()}
        {renderTeamRules()}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Manage your notification preferences to stay updated with your favorite teams and players.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

interface AlertToggleProps {
  label: string;
  description: string;
  value: boolean;
  onToggle: () => void;
  icon: string;
  iconColor?: string;
}

function AlertToggle({ 
  label, 
  description, 
  value, 
  onToggle, 
  icon,
  iconColor = colors.text.secondary 
}: AlertToggleProps) {
  return (
    <View style={styles.alertToggle}>
      <View style={styles.alertInfo}>
        <View style={styles.alertHeader}>
          <Ionicons name={icon as any} size={18} color={iconColor} />
          <Text style={styles.alertLabel}>{label}</Text>
        </View>
        <Text style={styles.alertDescription}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{
          false: colors.background.tertiary,
          true: colors.pulse.primary + '40',
        }}
        thumbColor={value ? colors.pulse.primary : colors.text.tertiary}
        ios_backgroundColor={colors.background.tertiary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: spacing.lg,
    paddingBottom: spacing.sm,
  },
  title: {
    color: colors.text.primary,
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.xs,
  },
  subtitle: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
  },
  section: {
    marginBottom: spacing.md,
    backgroundColor: colors.background.card,
    marginHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
  },
  sectionCount: {
    color: colors.text.secondary,
    fontSize: typography.sizes.md,
    marginLeft: spacing.xs,
  },
  sectionContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  alertToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.separator,
  },
  alertInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  alertLabel: {
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
    marginLeft: spacing.sm,
  },
  alertDescription: {
    color: colors.text.secondary,
    fontSize: typography.sizes.sm,
    lineHeight: 18,
  },
  ruleCard: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.sm,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  ruleTitle: {
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    marginBottom: spacing.xs,
  },
  ruleDescription: {
    color: colors.text.secondary,
    fontSize: typography.sizes.sm,
  },
  emptyContainer: {
    padding: spacing.lg,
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
    lineHeight: 18,
  },
  footer: {
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  footerText: {
    color: colors.text.tertiary,
    fontSize: typography.sizes.sm,
    textAlign: 'center',
    lineHeight: 20,
  },
});