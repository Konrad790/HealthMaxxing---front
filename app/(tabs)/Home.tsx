import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator, RefreshControl } from 'react-native';
import { MotiView, MotiText } from 'moti';
import { Colors } from '../../src/constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useAuth } from '../../src/context/AuthContext';
import {
  generateRecommendations,
  acceptAction,
  type PlannedAction,
  type RecommendationResponse,
} from '../../src/services/api';

const ACTION_COLORS: Record<string, string> = {
  walk: Colors.neonGreen,
  nap: Colors.electricBlue,
  meal: Colors.yellow,
  bedtime: Colors.pink,
};

const ACTION_ICONS: Record<string, string> = {
  walk: 'walk',
  nap: 'moon',
  meal: 'restaurant',
  bedtime: 'bed',
};

const EnergyScore = ({ summary }: { summary: string | null }) => {
  // Derive a score from summary or show default
  const score = summary ? (summary.toLowerCase().includes('good') || summary.toLowerCase().includes('positive') ? 82 : summary.toLowerCase().includes('moderate') ? 65 : 48) : 72;
  const optimization = score >= 75 ? 'High' : score >= 50 ? 'Moderate' : 'Low';
  const scoreColor = score >= 75 ? Colors.neonGreen : score >= 50 ? Colors.yellow : Colors.pink;

  return (
    <View
      style={{
        backgroundColor: scoreColor,
        padding: 24,
        borderRadius: 28,
        marginBottom: 24,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <View>
          <Text style={{ color: '#000', fontSize: 22, fontWeight: '900', letterSpacing: -0.5 }}>
            Energy Score
          </Text>
          <Text
            style={{
              color: 'rgba(0,0,0,0.5)',
              fontSize: 10,
              fontWeight: '800',
              textTransform: 'uppercase',
              letterSpacing: 2,
            }}
          >
            Active Status
          </Text>
        </View>
        <View
          style={{
            width: 48,
            height: 48,
            backgroundColor: '#000',
            borderRadius: 24,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="sparkles" size={24} color={scoreColor} />
        </View>
      </View>

      {/* Score bar */}
      <View style={{ position: 'relative', height: 48, justifyContent: 'center' }}>
        <View style={{ height: 2, backgroundColor: 'rgba(0,0,0,0.15)', width: '100%' }} />
        <MotiView
          from={{ left: '0%' }}
          animate={{ left: `${score}%` as any }}
          transition={{ type: 'timing', duration: 1500, delay: 300 }}
          style={{
            position: 'absolute',
            width: 32,
            height: 32,
            backgroundColor: '#000',
            borderRadius: 16,
            borderWidth: 4,
            borderColor: scoreColor,
            alignItems: 'center',
            justifyContent: 'center',
            transform: [{ translateX: -16 }],
          }}
        >
          <View style={{ width: 8, height: 8, backgroundColor: scoreColor, borderRadius: 4 }} />
        </MotiView>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
        <Text style={{ color: '#000', fontWeight: '900', fontSize: 20 }}>{score}%</Text>
        <Text
          style={{
            color: 'rgba(0,0,0,0.5)',
            fontWeight: '800',
            fontSize: 10,
            textTransform: 'uppercase',
            letterSpacing: 2,
          }}
        >
          Optimization: {optimization}
        </Text>
      </View>

      {summary && (
        <View
          style={{
            backgroundColor: 'rgba(0,0,0,0.08)',
            borderRadius: 16,
            padding: 14,
            marginTop: 14,
          }}
        >
          <Text style={{ color: 'rgba(0,0,0,0.7)', fontSize: 13, fontWeight: '600', lineHeight: 18 }}>
            {summary}
          </Text>
        </View>
      )}
    </View>
  );
};

const TimelineItem = ({
  action,
  onAccept,
  onSkip,
  isAccepting,
}: {
  action: PlannedAction;
  onAccept: (id: string) => void;
  onSkip: (id: string) => void;
  isAccepting: string | null;
}) => {
  const color = ACTION_COLORS[action.type] || Colors.electricBlue;
  const icon = ACTION_ICONS[action.type] || 'flash';
  const time = new Date(action.suggested_start_time);
  const timeStr = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  const [timePart, ampm] = timeStr.split(' ');

  return (
    <MotiView
      from={{ opacity: 0, translateX: -20 }}
      animate={{ opacity: 1, translateX: 0 }}
      transition={{ type: 'timing', duration: 500 }}
      style={{ flexDirection: 'row', marginBottom: 20 }}
    >
      {/* Time column */}
      <View style={{ width: 72 }}>
        <Text style={{ color: Colors.textDim, fontSize: 14, fontWeight: '900', letterSpacing: -0.5 }}>
          {timePart}
        </Text>
        <Text
          style={{
            color: Colors.textDim,
            fontSize: 9,
            fontWeight: '800',
            textTransform: 'uppercase',
            opacity: 0.5,
          }}
        >
          {ampm}
        </Text>
      </View>

      {/* Card */}
      <View
        style={{
          flex: 1,
          backgroundColor: '#111',
          borderRadius: 24,
          padding: 18,
          borderWidth: 1,
          borderColor: '#1a1a1a',
          borderLeftWidth: 4,
          borderLeftColor: color,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 10,
                backgroundColor: color + '15',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 10,
              }}
            >
              <Ionicons name={icon as any} size={16} color={color} />
            </View>
            <View>
              <Text style={{ color: '#fff', fontWeight: '900', fontSize: 17, letterSpacing: -0.3 }}>
                {action.title}
              </Text>
              <Text style={{ color: Colors.textDim, fontSize: 11, fontWeight: '700' }}>
                {action.duration_minutes}m · {action.type}
              </Text>
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: color + '15',
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 8,
            }}
          >
            <Ionicons name="sparkles" size={10} color={color} style={{ marginRight: 3 }} />
            <Text style={{ color, fontSize: 9, fontWeight: '900' }}>AI</Text>
          </View>
        </View>

        {/* Reason */}
        <View
          style={{
            backgroundColor: 'rgba(255,255,255,0.03)',
            borderRadius: 14,
            padding: 12,
            marginTop: 12,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.05)',
          }}
        >
          <Text style={{ color: Colors.textDim, fontSize: 12, lineHeight: 18, fontWeight: '500' }}>
            {action.reason}
          </Text>
        </View>

        {/* Actions */}
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
          <TouchableOpacity
            onPress={() => onAccept(action.action_id)}
            disabled={isAccepting === action.action_id}
            activeOpacity={0.85}
            style={{
              flex: 1,
              height: 46,
              backgroundColor: '#fff',
              borderRadius: 14,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {isAccepting === action.action_id ? (
              <ActivityIndicator color="#000" size="small" />
            ) : (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="checkmark-circle" size={18} color="#000" style={{ marginRight: 6 }} />
                <Text style={{ color: '#000', fontWeight: '900', fontSize: 14 }}>Accept</Text>
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => onSkip(action.action_id)}
            activeOpacity={0.85}
            style={{
              flex: 1,
              height: 46,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.12)',
              borderRadius: 14,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '900', fontSize: 14 }}>Skip</Text>
          </TouchableOpacity>
        </View>
      </View>
    </MotiView>
  );
};

const EmptyState = ({ onGenerate, isLoading }: { onGenerate: () => void; isLoading: boolean }) => (
  <MotiView
    from={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ type: 'timing', duration: 600 }}
    style={{
      backgroundColor: '#111',
      borderRadius: 28,
      padding: 32,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#1a1a1a',
    }}
  >
    <View
      style={{
        width: 72,
        height: 72,
        borderRadius: 24,
        backgroundColor: Colors.electricBlue + '15',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
      }}
    >
      <Ionicons name="sparkles" size={36} color={Colors.electricBlue} />
    </View>
    <Text
      style={{
        color: '#fff',
        fontSize: 20,
        fontWeight: '900',
        letterSpacing: -0.5,
        marginBottom: 8,
        textAlign: 'center',
      }}
    >
      No recommendations yet
    </Text>
    <Text
      style={{
        color: Colors.textDim,
        fontSize: 14,
        fontWeight: '500',
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 24,
      }}
    >
      Log your health data in the Health tab, then generate AI-powered schedule suggestions.
    </Text>
    <TouchableOpacity
      onPress={onGenerate}
      disabled={isLoading}
      activeOpacity={0.85}
      style={{
        backgroundColor: Colors.electricBlue,
        borderRadius: 18,
        height: 52,
        paddingHorizontal: 28,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
      }}
    >
      {isLoading ? (
        <ActivityIndicator color="#000" size="small" />
      ) : (
        <>
          <Ionicons name="flash" size={20} color="#000" style={{ marginRight: 8 }} />
          <Text style={{ color: '#000', fontSize: 16, fontWeight: '900' }}>Generate Plan</Text>
        </>
      )}
    </TouchableOpacity>
  </MotiView>
);

export default function MyDayScreen() {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState<RecommendationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAccepting, setIsAccepting] = useState<string | null>(null);
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());
  const [refreshing, setRefreshing] = useState(false);

  const displayName = user?.email?.split('@')[0] || 'User';
  const greeting = (() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  })();

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const state = {
        energy_level: 'moderate',
        readiness: 'positive',
        sleep_quality: 'Good',
        heart_rate: 72,
        sleep_duration: 7,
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
        Alert.alert('Scheduled ✅', `"${action.title}" has been added to your calendar.`);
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
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingBottom: 100, paddingTop: 32 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.neonGreen} />
        }
      >
        {/* Greeting */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <View>
            <Text
              style={{
                color: Colors.textDim,
                fontSize: 13,
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: 2,
              }}
            >
              {greeting}
            </Text>
            <Text style={{ color: '#fff', fontWeight: '900', fontSize: 32, letterSpacing: -1, marginTop: 2 }}>
              {displayName}
            </Text>
          </View>
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: Colors.neonGreen + '15',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 2,
              borderColor: Colors.neonGreen + '30',
            }}
          >
            <Text style={{ color: Colors.neonGreen, fontSize: 20, fontWeight: '900' }}>
              {displayName.charAt(0).toUpperCase()}
            </Text>
          </View>
        </View>

        {/* Energy Score */}
        <EnergyScore summary={recommendations?.health_summary || null} />

        {/* Timeline Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: '900', letterSpacing: -0.5 }}>
            AI Timeline
          </Text>
          {recommendations && (
            <TouchableOpacity
              onPress={handleGenerate}
              disabled={isLoading}
              activeOpacity={0.7}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#111',
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: '#1a1a1a',
              }}
            >
              <Ionicons name="refresh" size={14} color={Colors.textDim} style={{ marginRight: 6 }} />
              <Text style={{ color: Colors.textDim, fontSize: 12, fontWeight: '800' }}>Refresh</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Recommendations */}
        {visibleActions.length > 0 ? (
          visibleActions.map((action) => (
            <TimelineItem
              key={action.action_id}
              action={action}
              onAccept={handleAccept}
              onSkip={handleSkip}
              isAccepting={isAccepting}
            />
          ))
        ) : (
          <EmptyState onGenerate={handleGenerate} isLoading={isLoading} />
        )}

        {/* Skipped Interventions */}
        {recommendations && recommendations.skipped_interventions.length > 0 && (
          <View style={{ marginTop: 20 }}>
            <Text
              style={{
                color: Colors.textDim,
                fontSize: 14,
                fontWeight: '800',
                textTransform: 'uppercase',
                letterSpacing: 2,
                marginBottom: 12,
              }}
            >
              Skipped by AI
            </Text>
            {recommendations.skipped_interventions.map((skip, i) => (
              <View
                key={i}
                style={{
                  backgroundColor: '#111',
                  borderRadius: 18,
                  padding: 16,
                  marginBottom: 8,
                  flexDirection: 'row',
                  alignItems: 'center',
                  borderWidth: 1,
                  borderColor: '#1a1a1a',
                }}
              >
                <View
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 10,
                    backgroundColor: Colors.textDim + '15',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 12,
                  }}
                >
                  <Ionicons
                    name="remove-circle-outline"
                    size={16}
                    color={Colors.textDim}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: '#fff', fontWeight: '800', fontSize: 14, textTransform: 'capitalize' }}>
                    {skip.type}
                  </Text>
                  <Text style={{ color: Colors.textDim, fontSize: 12, marginTop: 2, fontWeight: '500' }}>
                    {skip.reason}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
