import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { useRouter } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ScreenContainer, TopHeader, HeroSection } from '../src/components';

export default function IntroScreen() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  const handleContinue = () => {
    if (isAuthenticated) {
      router.replace('/(tabs)/Home');
    } else {
      router.replace('/auth');
    }
  };

  return (
    <ScreenContainer style={styles.container}>
      {/* Reusable Top Header */}
      <TopHeader badgeText="WELCOME" />

      {/* Main Editorial Hero Section */}
      <View style={styles.heroWrapper}>
        <HeroSection
          title={
            <Text style={styles.heroHeadline}>
              Maximize Your{'\n'}daily health <Text style={styles.arrowSymbol}>↘</Text>
            </Text>
          }
          showDivider={true}
        />

        {/* Feature Highlights Table */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 600, delay: 350 }}
          style={styles.featureGrid}
        >
          <View style={styles.featureRow}>
            <Text style={styles.featureLabel}>AI Engine</Text>
            <Text style={styles.featureValue}>Gemini API</Text>
          </View>
          <View style={styles.featureRow}>
            <Text style={styles.featureLabel}>Biometrics</Text>
            <Text style={styles.featureValue}>Sleep, Sugar & Heart Rate</Text>
          </View>
          <View style={styles.featureRow}>
            <Text style={styles.featureLabel}>Schedule</Text>
            <Text style={styles.featureValue}>Auto-calendar sync</Text>
          </View>
        </MotiView>
      </View>

      {/* Bottom Action Footer */}
      <View style={styles.bottomFooter}>
        <View />
        <TouchableOpacity
          onPress={handleContinue}
          disabled={isLoading}
          activeOpacity={0.85}
          style={styles.actionBtn}
        >
          <Text style={styles.actionBtnText}>
            {isLoading ? 'Loading...' : 'Get started'}
          </Text>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 40,
    justifyContent: 'space-between',
  },
  heroWrapper: {
    marginTop: 10,
  },
  heroHeadline: {
    color: '#111111',
    fontSize: 42,
    fontWeight: '900',
    lineHeight: 48,
    letterSpacing: -1.8,
  },
  arrowSymbol: {
    fontSize: 38,
    fontWeight: '400',
  },
  featureGrid: {
    gap: 12,
    marginTop: 10,
  },
  featureRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.12)',
  },
  featureLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    fontWeight: '600',
  },
  featureValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  bottomFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    marginRight: 8,
  },
});
