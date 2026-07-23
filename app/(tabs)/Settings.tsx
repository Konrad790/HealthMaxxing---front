import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  Switch,
  StyleSheet,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useAuth } from '../../src/context/AuthContext';
import { useRouter } from 'expo-router';
import { ScreenContainer, TopHeader, HeroSection } from '../../src/components';

export default function SettingsScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [calendarSync, setCalendarSync] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/auth');
        },
      },
    ]);
  };

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Reusable Top Header */}
        <TopHeader badgeText="USER" />

        {/* Reusable Hero Section */}
        <HeroSection
          title="Account settings and info"
          subtitle={`Signed in as ${user?.email || 'user@healthmax.ai'}`}
        />

        {/* Massive Callout User Stats */}
        <View style={styles.calloutGrid}>
          <View style={styles.calloutRow}>
            <Text style={styles.calloutLabel}>Days Active</Text>
            <View style={styles.calloutValueBox}>
              <Text style={styles.calloutNumber}>14</Text>
            </View>
          </View>

          <View style={styles.calloutHairline} />

          <View style={styles.calloutRow}>
            <Text style={styles.calloutLabel}>AI Plans Generated</Text>
            <View style={styles.calloutValueBox}>
              <Text style={styles.calloutNumber}>08</Text>
            </View>
          </View>

          <View style={styles.calloutHairline} />

          <View style={styles.calloutRow}>
            <Text style={styles.calloutLabel}>Total Interventions Accepted</Text>
            <View style={styles.calloutValueBox}>
              <Text style={styles.calloutNumber}>23</Text>
            </View>
          </View>
        </View>

        {/* Editorial Hairline Table List for Preferences */}
        <View style={styles.tableList}>
          <Text style={styles.sectionHeader}>PREFERENCES</Text>

          <View style={styles.tableRow}>
            <Text style={styles.rowTitle}>Push Notifications</Text>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: 'rgba(255, 255, 255, 0.2)', true: '#FFFFFF' }}
              thumbColor={notificationsEnabled ? '#5fc039' : '#FFFFFF'}
            />
          </View>

          <View style={styles.tableRow}>
            <Text style={styles.rowTitle}>Calendar Auto-Sync</Text>
            <Switch
              value={calendarSync}
              onValueChange={setCalendarSync}
              trackColor={{ false: 'rgba(255, 255, 255, 0.2)', true: '#FFFFFF' }}
              thumbColor={calendarSync ? '#5fc039' : '#FFFFFF'}
            />
          </View>

          <View style={styles.tableRow}>
            <Text style={styles.rowTitle}>Terracotta Theme</Text>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: 'rgba(255, 255, 255, 0.2)', true: '#FFFFFF' }}
              thumbColor={darkMode ? '#5fc039' : '#FFFFFF'}
            />
          </View>
        </View>

        {/* System & Account Table List */}
        <View style={styles.tableList}>
          <Text style={styles.sectionHeader}>SYSTEM & ACCOUNT</Text>

          <View style={styles.tableRow}>
            <Text style={styles.rowTitle}>Apple Health / Google Fit</Text>
            <Text style={styles.rowStatus}>Connected</Text>
          </View>

          <View style={styles.tableRow}>
            <Text style={styles.rowTitle}>App Version</Text>
            <Text style={styles.rowStatus}>v3.0.0 Editorial</Text>
          </View>

          <TouchableOpacity onPress={handleLogout} activeOpacity={0.8} style={styles.tableRow}>
            <Text style={styles.rowSignOut}>Sign Out</Text>
            <Ionicons name="log-out-outline" size={18} color="#E54D32" />
          </TouchableOpacity>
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
    marginVertical: 14,
  },
  calloutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  calloutLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  calloutValueBox: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  calloutNumber: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: -1.5,
  },
  calloutHairline: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  tableList: {
    marginVertical: 12,
  },
  sectionHeader: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.12)',
  },
  rowTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  rowStatus: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 13,
    fontWeight: '700',
  },
  rowSignOut: {
    color: '#E54D32',
    fontSize: 15,
    fontWeight: '900',
  },
});
