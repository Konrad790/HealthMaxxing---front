import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  TextInput,
  StyleSheet,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { syncHealthData, generateRecommendations, type HealthDataPayload } from '../../src/services/api';
import { ScreenContainer, TopHeader, HeroSection } from '../../src/components';

const SLEEP_QUALITY_OPTIONS = ['Poor', 'Fair', 'Good', 'Excellent'] as const;

// --- Range Slider Component ---
const CustomRangeSlider = ({
  value,
  min,
  max,
  step = 0.5,
  unit,
  onValueChange,
}: {
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onValueChange: (val: number) => void;
}) => {
  const [trackWidth, setTrackWidth] = useState(0);

  const handleTouch = (evt: any) => {
    if (!trackWidth) return;
    const touchX = evt.nativeEvent.locationX;
    const ratio = Math.max(0, Math.min(1, touchX / trackWidth));
    const rawVal = min + ratio * (max - min);
    const steppedVal = Math.round(rawVal / step) * step;
    onValueChange(parseFloat(steppedVal.toFixed(1)));
  };

  const percentage = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));

  return (
    <View style={sliderStyles.container}>
      <View
        style={sliderStyles.trackBg}
        onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
        onTouchStart={handleTouch}
        onTouchMove={handleTouch}
      >
        <View style={[sliderStyles.trackFill, { width: `${percentage}%` }]} />
        <View style={[sliderStyles.thumb, { left: `${Math.min(94, Math.max(2, percentage))}%` }]} />
      </View>
      <View style={sliderStyles.labelsRow}>
        <Text style={sliderStyles.minMaxText}>{min} {unit}</Text>
        <Text style={sliderStyles.minMaxText}>{max} {unit}</Text>
      </View>
    </View>
  );
};

const sliderStyles = StyleSheet.create({
  container: {
    marginVertical: 10,
    width: '100%',
  },
  trackBg: {
    height: 14,
    borderRadius: 7,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    position: 'relative',
  },
  trackFill: {
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FFFFFF',
    position: 'absolute',
    left: 0,
  },
  thumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    position: 'absolute',
    top: -5,
    marginLeft: -12,
    borderWidth: 3,
    borderColor: '#5fc039',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  minMaxText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 11,
    fontWeight: '700',
  },
});

export default function HealthInputScreen() {
  const [sleepDuration, setSleepDuration] = useState(7.5);
  const [sleepQuality, setSleepQuality] = useState<typeof SLEEP_QUALITY_OPTIONS[number]>('Good');
  const [heartRate, setHeartRate] = useState(68);
  const [bloodSugar, setBloodSugar] = useState('95');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const payload: HealthDataPayload = {
        sleep_duration_hours: sleepDuration,
        sleep_quality: sleepQuality,
        heart_rate: heartRate,
        blood_sugar: bloodSugar ? parseFloat(bloodSugar) : null,
      };
      await syncHealthData(payload);
      Alert.alert('Success ✨', 'Biometrics data synced!');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to sync health data.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGenerateRecommendations = async () => {
    setIsGenerating(true);
    try {
      const state = {
        sleep_duration: sleepDuration,
        sleep_quality: sleepQuality,
        heart_rate: heartRate,
        blood_sugar: bloodSugar ? parseFloat(bloodSugar) : null,
        energy_level: sleepQuality === 'Excellent' ? 'high' : sleepQuality === 'Good' ? 'moderate' : 'low',
        readiness: sleepDuration >= 7 && heartRate < 75 ? 'positive' : 'negative',
      };
      const result = await generateRecommendations(state);
      Alert.alert(
        'Gemini Interventions 🤖',
        `${result.health_summary}\n\n${result.recommendations.length} action steps generated.`
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to generate recommendations.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Reusable Top Header */}
        <TopHeader badgeText="CHECK" />

        {/* Reusable Hero Section */}
        <HeroSection
          title="Biometrics check-in"
          subtitle="Sync or record daily parameters using range sliders"
        />


        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={isSubmitting}
            activeOpacity={0.8}
            style={styles.syncBtn}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#111111" size="small" />
            ) : (
              <Text style={styles.syncBtnText}>Sync Metrics</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleGenerateRecommendations}
            disabled={isGenerating}
            activeOpacity={0.8}
            style={styles.aiBtn}
          >
            {isGenerating ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.aiBtnText}>Fix my plan</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Callout Metrics */}
        <View style={styles.calloutGrid}>
          <View style={styles.calloutRow}>
            <Text style={styles.calloutLabel}>Sleep Duration</Text>
            <View style={styles.calloutValueBox}>
              <Text style={styles.calloutNumber}>{sleepDuration}</Text>
              <Text style={styles.calloutUnit}>hrs</Text>
            </View>
          </View>

          <View style={styles.calloutHairline} />

          <View style={styles.calloutRow}>
            <Text style={styles.calloutLabel}>Resting Heart Rate</Text>
            <View style={styles.calloutValueBox}>
              <Text style={styles.calloutNumber}>{heartRate}</Text>
              <Text style={styles.calloutUnit}>bpm</Text>
            </View>
          </View>
        </View>

        {/* Hairline Editorial List Table with Range Sliders */}
        <View style={styles.tableList}>
          {/* Sleep Duration Range Slider */}
          <View style={styles.tableRow}>
            <View style={styles.tableRowHeader}>
              <Text style={styles.tableLabel}>Sleep Duration</Text>
              <Text style={styles.tableValue}>{sleepDuration} hrs</Text>
            </View>
            <CustomRangeSlider
              value={sleepDuration}
              min={0}
              max={12}
              step={0.5}
              unit="hrs"
              onValueChange={setSleepDuration}
            />
          </View>

          {/* Heart Rate Range Slider */}
          <View style={styles.tableRow}>
            <View style={styles.tableRowHeader}>
              <Text style={styles.tableLabel}>Heart Rate</Text>
              <Text style={styles.tableValue}>{heartRate} bpm</Text>
            </View>
            <CustomRangeSlider
              value={heartRate}
              min={40}
              max={140}
              step={1}
              unit="bpm"
              onValueChange={setHeartRate}
            />
          </View>

          {/* Sleep Quality */}
          <View style={styles.tableRow}>
            <View style={styles.tableRowHeader}>
              <Text style={styles.tableLabel}>Sleep Quality</Text>
              <Text style={styles.tableValue}>{sleepQuality}</Text>
            </View>
            <View style={styles.sliderPills}>
              {SLEEP_QUALITY_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt}
                  onPress={() => setSleepQuality(opt)}
                  activeOpacity={0.7}
                  style={[styles.pillOption, sleepQuality === opt && styles.pillOptionActive]}
                >
                  <Text style={[styles.pillText, sleepQuality === opt && styles.pillTextActive]}>
                    {opt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Blood Sugar */}
          <View style={styles.tableRow}>
            <View style={styles.tableRowHeader}>
              <Text style={styles.tableLabel}>Blood Sugar (mg/dL)</Text>
              <TextInput
                value={bloodSugar}
                onChangeText={setBloodSugar}
                placeholder="95"
                placeholderTextColor="rgba(255, 255, 255, 0.4)"
                keyboardType="numeric"
                style={styles.inlineInput}
              />
            </View>
          </View>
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
    paddingVertical: 8,
  },
  calloutLabel: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  calloutValueBox: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  calloutNumber: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: -1.5,
  },
  calloutUnit: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 18,
    fontWeight: '800',
    marginLeft: 4,
  },
  calloutHairline: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  tableList: {
    marginVertical: 10,
  },
  tableRow: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.12)',
  },
  tableRowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  tableLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    fontWeight: '600',
  },
  tableValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  sliderPills: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
    marginTop: 6,
  },
  pillOption: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  pillOptionActive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
  },
  pillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  pillTextActive: {
    color: '#111111',
    fontWeight: '900',
  },
  inlineInput: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    textAlign: 'right',
    minWidth: 60,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 16,
  },
  syncBtn: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  syncBtnText: {
    color: '#111111',
    fontSize: 14,
    fontWeight: '900',
  },
  aiBtn: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  aiBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
