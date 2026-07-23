import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator, RefreshControl, StyleSheet } from 'react-native';
import { useAuth } from '../../src/context/AuthContext';
import {
  generateRecommendations,
  acceptAction,
  type PlannedAction,
  type RecommendationResponse,
} from '../../src/services/api';
import { ScreenContainer, TopHeader, HeroSection } from '../../src/components';

export default function MyDayScreen() {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState<RecommendationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAccepting, setIsAccepting] = useState<string | null>(null);
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'timeline'>('overview');

  const displayName = user?.email?.split('@')[0] || 'User';

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const state = {
        energy_level: 'high',
        readiness: 'positive',
        sleep_quality: 'Excellent',
        heart_rate: 68,
        sleep_duration: 8,
      };
      const result = await generateRecommendations(state);
      setRecommendations(result);
      setDismissedIds(new Set());
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to generate recommendations.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAccept = async (actionId: string) => {
    if (!recommendations) return;
    setIsAccepting(actionId);
    try {
      const action = recommendations.recommendations.find((r) => r.action_id === actionId);
      if (action) {
        await acceptAction(actionId, action as any);
        Alert.alert('Scheduled ✅', `"${action.title}" added to your calendar.`);
        setDismissedIds((prev) => new Set(prev).add(actionId));
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to accept action.');
    } finally {
      setIsAccepting(null);
    }
  };

  const handleSkip = (actionId: string) => {
    setDismissedIds((prev) => new Set(prev).add(actionId));
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await handleGenerate();
    setRefreshing(false);
  }, []);

  const visibleActions = recommendations?.recommendations.filter(
    (r) => !dismissedIds.has(r.action_id)
  ) || [];

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FFFFFF" />
        }
      >
        {/* Reusable Top Header */}
        <TopHeader badgeText="MENU" onBadgePress={handleGenerate} />

        {/* Reusable Hero Section */}
        <HeroSection
          title={`Welcome ${displayName}`}
          subtitle="Check your daily optimization and biometrics status"
        />

        {/* Big Numeric Callouts */}
        <View style={styles.calloutGrid}>
          <View style={styles.calloutRow}>
            <View style={styles.calloutLabelBox}>
              <Text style={styles.calloutLabel}>Energy score</Text>
              <Text style={styles.calloutSubLabel}>Active status</Text>
            </View>
            <View style={styles.calloutValueBox}>
              <Text style={styles.calloutNumber}>98</Text>
              <Text style={styles.calloutUnit}>%</Text>
            </View>
          </View>

          <View style={styles.calloutHairline} />

          <View style={styles.calloutRow}>
            <View style={styles.calloutLabelBox}>
              <Text style={styles.calloutLabel}>Optimization</Text>
              <Text style={styles.calloutSubLabel}>Performance level</Text>
            </View>
            <View style={styles.calloutValueBox}>
              <Text style={styles.calloutNumber}>94</Text>
              <Text style={styles.calloutUnit}>%</Text>
            </View>
          </View>
        </View>

        {/* Horizontal Navigation Sub-tabs */}
        <View style={styles.subTabBar}>
          <TouchableOpacity
            onPress={() => setActiveTab('overview')}
            activeOpacity={0.8}
            style={[styles.subTabItem, activeTab === 'overview' && styles.subTabActive]}
          >
            <Text style={[styles.subTabText, activeTab === 'overview' && styles.subTabTextActive]}>
              Overview
            </Text>
          </TouchableOpacity>
        </View>

        {/* Minimalist Editorial Table List */}
        <View style={styles.editorialTable}>
          {visibleActions.length > 0 ? (
            visibleActions.map((action) => (
              <View key={action.action_id} style={styles.tableRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.tableRowTitle}>{action.title}</Text>
                  <Text style={styles.tableRowReason}>{action.reason}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', marginLeft: 12 }}>
                  <Text style={styles.tableRowDuration}>{action.duration_minutes}m</Text>
                  <TouchableOpacity
                    onPress={() => handleAccept(action.action_id)}
                    disabled={isAccepting === action.action_id}
                    activeOpacity={0.7}
                    style={styles.tableAcceptBtn}
                  >
                    {isAccepting === action.action_id ? (
                      <ActivityIndicator color="#111111" size="small" />
                    ) : (
                      <Text style={styles.tableAcceptText}>Accept →</Text>
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyTableState}>
              <Text style={styles.emptyText}>
                {recommendations ? 'All interventions scheduled.' : 'No AI recommendations generated yet.'}
              </Text>
              <TouchableOpacity
                onPress={handleGenerate}
                disabled={isLoading}
                activeOpacity={0.8}
                style={styles.generateBtn}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.generateBtnText}>Generate AI Plan Now ↘</Text>
                )}
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 110,
  },
  calloutGrid: {
    marginVertical: 16,
  },
  calloutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  calloutLabelBox: {
    flex: 1,
  },
  calloutLabel: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  calloutSubLabel: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  calloutValueBox: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  calloutNumber: {
    color: '#FFFFFF',
    fontSize: 56,
    fontWeight: '900',
    letterSpacing: -2,
  },
  calloutUnit: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 20,
    fontWeight: '800',
    marginLeft: 4,
  },
  calloutHairline: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  subTabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.15)',
    marginVertical: 16,
  },
  subTabItem: {
    paddingVertical: 8,
    marginRight: 24,
  },
  subTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#FFFFFF',
  },
  subTabText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 13,
    fontWeight: '700',
  },
  subTabTextActive: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
  editorialTable: {
    marginVertical: 10,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.12)',
  },
  tableRowTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  tableRowReason: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
  tableRowDuration: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  tableAcceptBtn: {
    marginTop: 6,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tableAcceptText: {
    color: '#111111',
    fontSize: 11,
    fontWeight: '900',
  },
  emptyTableState: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 14,
  },
  generateBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  generateBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
