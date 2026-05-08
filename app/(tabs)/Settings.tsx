import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';
import { MotiView } from 'moti';
import { Colors } from '../../src/constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useAuth } from '../../src/context/AuthContext';
import { useRouter } from 'expo-router';

const SettingsGroup = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View style={{ marginBottom: 24 }}>
    <Text
      style={{
        color: Colors.textDim,
        fontSize: 11,
        fontWeight: '800',
        textTransform: 'uppercase',
        letterSpacing: 2,
        marginBottom: 10,
        marginLeft: 4,
      }}
    >
      {title}
    </Text>
    <View
      style={{
        backgroundColor: '#111',
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#1a1a1a',
      }}
    >
      {children}
    </View>
  </View>
);

const SettingsRow = ({
  icon,
  iconColor = Colors.textDim,
  label,
  value,
  onPress,
  isLast = false,
  rightElement,
  destructive = false,
}: {
  icon: string;
  iconColor?: string;
  label: string;
  value?: string;
  onPress?: () => void;
  isLast?: boolean;
  rightElement?: React.ReactNode;
  destructive?: boolean;
}) => (
  <TouchableOpacity
    onPress={onPress}
    disabled={!onPress && !rightElement}
    activeOpacity={0.7}
    style={{
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 16,
      paddingHorizontal: 20,
      borderBottomWidth: isLast ? 0 : 1,
      borderBottomColor: '#1a1a1a',
    }}
  >
    <View
      style={{
        width: 36,
        height: 36,
        borderRadius: 12,
        backgroundColor: iconColor + '15',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
      }}
    >
      <Ionicons name={icon as any} size={18} color={iconColor} />
    </View>
    <Text
      style={{
        flex: 1,
        color: destructive ? Colors.pink : '#fff',
        fontSize: 16,
        fontWeight: '700',
      }}
    >
      {label}
    </Text>
    {rightElement || (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {value && (
          <Text style={{ color: Colors.textDim, fontSize: 14, fontWeight: '600', marginRight: 8 }}>
            {value}
          </Text>
        )}
        {onPress && <Ionicons name="chevron-forward" size={16} color={Colors.textDim} />}
      </View>
    )}
  </TouchableOpacity>
);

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

  const displayName = user?.email?.split('@')[0] || 'User';
  const initials = displayName.substring(0, 2).toUpperCase();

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
            marginBottom: 28,
            marginTop: 8,
          }}
        >
          Settings
        </Text>

        {/* Profile Card */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 500 }}
          style={{
            backgroundColor: '#111',
            borderRadius: 28,
            padding: 24,
            marginBottom: 28,
            borderWidth: 1,
            borderColor: '#1a1a1a',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {/* Avatar */}
            <View
              style={{
                width: 68,
                height: 68,
                borderRadius: 24,
                backgroundColor: Colors.neonGreen + '15',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 18,
                borderWidth: 2,
                borderColor: Colors.neonGreen + '30',
              }}
            >
              <Text style={{ color: Colors.neonGreen, fontSize: 24, fontWeight: '900' }}>
                {initials}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: '#fff', fontSize: 20, fontWeight: '900', letterSpacing: -0.5 }}>
                {displayName}
              </Text>
              <Text style={{ color: Colors.textDim, fontSize: 13, fontWeight: '600', marginTop: 2 }}>
                {user?.email || 'Not signed in'}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 8,
                  backgroundColor: Colors.neonGreen + '10',
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 8,
                  alignSelf: 'flex-start',
                }}
              >
                <View
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: Colors.neonGreen,
                    marginRight: 6,
                  }}
                />
                <Text style={{ color: Colors.neonGreen, fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1 }}>
                  {user?.auth_provider === 'google' ? 'Google Account' : 'Active'}
                </Text>
              </View>
            </View>
          </View>

          {/* Stats Row */}
          <View
            style={{
              flexDirection: 'row',
              marginTop: 20,
              backgroundColor: 'rgba(255,255,255,0.03)',
              borderRadius: 18,
              padding: 16,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.05)',
            }}
          >
            {[
              { label: 'Days Active', value: '14', color: Colors.neonGreen },
              { label: 'AI Plans', value: '8', color: Colors.electricBlue },
              { label: 'Accepted', value: '23', color: Colors.yellow },
            ].map((stat, i) => (
              <View
                key={stat.label}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  borderRightWidth: i < 2 ? 1 : 0,
                  borderRightColor: 'rgba(255,255,255,0.05)',
                }}
              >
                <Text style={{ color: stat.color, fontSize: 22, fontWeight: '900' }}>{stat.value}</Text>
                <Text
                  style={{
                    color: Colors.textDim,
                    fontSize: 9,
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    marginTop: 2,
                  }}
                >
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>
        </MotiView>

        {/* Preferences */}
        <SettingsGroup title="Preferences">
          <SettingsRow
            icon="notifications-outline"
            iconColor={Colors.electricBlue}
            label="Notifications"
            rightElement={
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#222', true: Colors.neonGreen + '40' }}
                thumbColor={notificationsEnabled ? Colors.neonGreen : '#666'}
              />
            }
          />
          <SettingsRow
            icon="calendar-outline"
            iconColor={Colors.yellow}
            label="Calendar Sync"
            rightElement={
              <Switch
                value={calendarSync}
                onValueChange={setCalendarSync}
                trackColor={{ false: '#222', true: Colors.neonGreen + '40' }}
                thumbColor={calendarSync ? Colors.neonGreen : '#666'}
              />
            }
          />
          <SettingsRow
            icon="moon-outline"
            iconColor={Colors.pink}
            label="Dark Mode"
            isLast
            rightElement={
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: '#222', true: Colors.neonGreen + '40' }}
                thumbColor={darkMode ? Colors.neonGreen : '#666'}
              />
            }
          />
        </SettingsGroup>

        {/* Health Integration */}
        <SettingsGroup title="Health Integration">
          <SettingsRow
            icon="fitness-outline"
            iconColor={Colors.neonGreen}
            label="Apple Health"
            value="Connected"
            onPress={() => {}}
          />
          <SettingsRow
            icon="watch-outline"
            iconColor={Colors.electricBlue}
            label="Wearable Sync"
            value="Not Set"
            onPress={() => {}}
          />
          <SettingsRow
            icon="analytics-outline"
            iconColor={Colors.yellow}
            label="Data Export"
            isLast
            onPress={() => Alert.alert('Export', 'Your health data export will be prepared.')}
          />
        </SettingsGroup>

        {/* About */}
        <SettingsGroup title="About">
          <SettingsRow
            icon="information-circle-outline"
            iconColor={Colors.textDim}
            label="App Version"
            value="1.0.0"
          />
          <SettingsRow
            icon="document-text-outline"
            iconColor={Colors.textDim}
            label="Terms of Service"
            onPress={() => {}}
          />
          <SettingsRow
            icon="shield-checkmark-outline"
            iconColor={Colors.textDim}
            label="Privacy Policy"
            isLast
            onPress={() => {}}
          />
        </SettingsGroup>

        {/* Sign Out */}
        <SettingsGroup title="Account">
          <SettingsRow
            icon="log-out-outline"
            iconColor={Colors.pink}
            label="Sign Out"
            destructive
            isLast
            onPress={handleLogout}
          />
        </SettingsGroup>
      </ScrollView>
    </View>
  );
}
