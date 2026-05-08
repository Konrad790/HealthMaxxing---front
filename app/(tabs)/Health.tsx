import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { MotiView } from 'moti';
import { Colors } from '../../src/constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { syncHealthData, generateRecommendations, type HealthDataPayload } from '../../src/services/api';

const SLEEP_QUALITY_OPTIONS = ['Poor', 'Fair', 'Good', 'Excellent'] as const;
const SLEEP_QUALITY_COLORS: Record<string, string> = {
  Poor: Colors.pink,
  Fair: Colors.yellow,
  Good: Colors.electricBlue,
  Excellent: Colors.neonGreen,
};

const SLEEP_QUALITY_ICONS: Record<string, string> = {
  Poor: 'sad-outline',
  Fair: 'remove-circle-outline',
  Good: 'happy-outline',
  Excellent: 'sparkles',
};

const SliderTrack = ({
  value,
  min,
  max,
  step,
  onValueChange,
  color,
  label,
  unit,
  icon,
}: {
  value: number;
  min: number;
  max: number;
  step: number;
  onValueChange: (v: number) => void;
  color: string;
  label: string;
  unit: string;
  icon: string;
}) => {
  const steps = Math.round((max - min) / step);
  const filledSteps = Math.round((value - min) / step);
  const progress = (value - min) / (max - min);

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 500 }}
      style={{
        backgroundColor: '#111',
        borderRadius: 28,
        padding: 24,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#1a1a1a',
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 14,
              backgroundColor: color + '15',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}
          >
            <Ionicons name={icon as any} size={20} color={color} />
          </View>
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: -0.3 }}>
            {label}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
          <Text style={{ color, fontSize: 28, fontWeight: '900', letterSpacing: -1 }}>
            {value}
          </Text>
          <Text style={{ color: Colors.textDim, fontSize: 12, fontWeight: '700', marginLeft: 4 }}>
            {unit}
          </Text>
        </View>
      </View>

      {/* Custom segmented slider */}
      <View style={{ flexDirection: 'row', gap: 3 }}>
        {Array.from({ length: steps }, (_, i) => {
          const isFilled = i < filledSteps;
          return (
            <TouchableOpacity
              key={i}
              onPress={() => onValueChange(min + (i + 1) * step)}
              activeOpacity={0.7}
              style={{
                flex: 1,
                height: 8,
                borderRadius: 4,
                backgroundColor: isFilled ? color : '#222',
              }}
            />
          );
        })}
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
        <Text style={{ color: Colors.textDim, fontSize: 10, fontWeight: '700' }}>{min}</Text>
        <Text style={{ color: Colors.textDim, fontSize: 10, fontWeight: '700' }}>{max}</Text>
      </View>
    </MotiView>
  );
};

export default function HealthInputScreen() {
  const [sleepDuration, setSleepDuration] = useState(7);
  const [sleepQuality, setSleepQuality] = useState<typeof SLEEP_QUALITY_OPTIONS[number]>('Good');
  const [heartRate, setHeartRate] = useState(72);
  const [bloodSugar, setBloodSugar] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
      setSubmitted(true);
      Alert.alert('Success ✨', 'Health data synced successfully!');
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
        readiness: sleepDuration >= 7 && heartRate < 80 ? 'positive' : 'negative',
      };
      const result = await generateRecommendations(state);
      Alert.alert(
        'AI Recommendations 🤖',
        `${result.health_summary}\n\n${result.recommendations.length} suggestions generated for today.`
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to generate recommendations.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingBottom: 100, paddingTop: 32 }}
      >
        <Text
          style={{
            color: '#fff',
            fontWeight: '900',
            fontSize: 32,
            letterSpacing: -1,
            marginBottom: 6,
            marginTop: 8,
          }}
        >
          Health Check-In
        </Text>
        <Text
          style={{
            color: Colors.textDim,
            fontSize: 14,
            fontWeight: '600',
            marginBottom: 28,
          }}
        >
          Log your current state to get personalized AI recommendations
        </Text>

        {/* Sleep Duration */}
        <SliderTrack
          value={sleepDuration}
          min={0}
          max={12}
          step={0.5}
          onValueChange={setSleepDuration}
          color={Colors.electricBlue}
          label="Sleep Duration"
          unit="hours"
          icon="moon"
        />

        {/* Heart Rate */}
        <SliderTrack
          value={heartRate}
          min={40}
          max={120}
          step={2}
          onValueChange={setHeartRate}
          color={Colors.pink}
          label="Heart Rate"
          unit="bpm"
          icon="heart"
        />

        {/* Sleep Quality */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 500, delay: 200 }}
          style={{
            backgroundColor: '#111',
            borderRadius: 28,
            padding: 24,
            marginBottom: 14,
            borderWidth: 1,
            borderColor: '#1a1a1a',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 18 }}>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 14,
                backgroundColor: SLEEP_QUALITY_COLORS[sleepQuality] + '15',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
              }}
            >
              <Ionicons name="bed-outline" size={20} color={SLEEP_QUALITY_COLORS[sleepQuality]} />
            </View>
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: -0.3 }}>
              Sleep Quality
            </Text>
          </View>

          <View style={{ flexDirection: 'row', gap: 8 }}>
            {SLEEP_QUALITY_OPTIONS.map((quality) => {
              const isActive = sleepQuality === quality;
              const color = SLEEP_QUALITY_COLORS[quality];
              return (
                <TouchableOpacity
                  key={quality}
                  onPress={() => setSleepQuality(quality)}
                  activeOpacity={0.8}
                  style={{
                    flex: 1,
                    paddingVertical: 14,
                    borderRadius: 16,
                    backgroundColor: isActive ? color : '#1a1a1a',
                    alignItems: 'center',
                    borderWidth: 1,
                    borderColor: isActive ? color : '#222',
                  }}
                >
                  <Ionicons
                    name={SLEEP_QUALITY_ICONS[quality] as any}
                    size={20}
                    color={isActive ? '#000' : Colors.textDim}
                    style={{ marginBottom: 4 }}
                  />
                  <Text
                    style={{
                      color: isActive ? '#000' : Colors.textDim,
                      fontSize: 10,
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      letterSpacing: 0.5,
                    }}
                  >
                    {quality}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </MotiView>

        {/* Blood Sugar (Optional) */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 500, delay: 300 }}
          style={{
            backgroundColor: '#111',
            borderRadius: 28,
            padding: 24,
            marginBottom: 14,
            borderWidth: 1,
            borderColor: '#1a1a1a',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 18 }}>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 14,
                backgroundColor: Colors.neonGreen + '15',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
              }}
            >
              <Ionicons name="water-outline" size={20} color={Colors.neonGreen} />
            </View>
            <View>
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: -0.3 }}>
                Blood Sugar
              </Text>
              <Text style={{ color: Colors.textDim, fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 }}>
                Optional
              </Text>
            </View>
          </View>

          <View
            style={{
              backgroundColor: '#1a1a1a',
              borderRadius: 16,
              paddingHorizontal: 20,
              paddingVertical: 14,
              flexDirection: 'row',
              alignItems: 'center',
              borderWidth: 1,
              borderColor: '#222',
            }}
          >
            <TextInput
              value={bloodSugar}
              onChangeText={setBloodSugar}
              placeholder="e.g. 95"
              placeholderTextColor="#333"
              keyboardType="numeric"
              style={{
                flex: 1,
                color: '#fff',
                fontSize: 24,
                fontWeight: '900',
                letterSpacing: -0.5,
              }}
            />
            <Text style={{ color: Colors.textDim, fontSize: 14, fontWeight: '700' }}>
              mg/dL
            </Text>
          </View>
        </MotiView>

        {/* Submit Button */}
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={isSubmitting}
          activeOpacity={0.85}
          style={{
            backgroundColor: Colors.neonGreen,
            borderRadius: 22,
            height: 62,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 10,
            shadowColor: Colors.neonGreen,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 12,
          }}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#000" size="small" />
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="cloud-upload-outline" size={22} color="#000" style={{ marginRight: 10 }} />
              <Text style={{ color: '#000', fontSize: 17, fontWeight: '900', letterSpacing: -0.3 }}>
                Sync Health Data
              </Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Generate AI Recommendations */}
        <TouchableOpacity
          onPress={handleGenerateRecommendations}
          disabled={isGenerating}
          activeOpacity={0.85}
          style={{
            backgroundColor: '#111',
            borderRadius: 22,
            height: 62,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 12,
            borderWidth: 1.5,
            borderColor: Colors.electricBlue + '40',
          }}
        >
          {isGenerating ? (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <ActivityIndicator color={Colors.electricBlue} size="small" style={{ marginRight: 10 }} />
              <Text style={{ color: Colors.electricBlue, fontSize: 15, fontWeight: '800' }}>
                AI is analyzing...
              </Text>
            </View>
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="sparkles" size={22} color={Colors.electricBlue} style={{ marginRight: 10 }} />
              <Text style={{ color: Colors.electricBlue, fontSize: 17, fontWeight: '900', letterSpacing: -0.3 }}>
                Get AI Recommendations
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
