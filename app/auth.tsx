import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useAuth } from '../src/context/AuthContext';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ScreenContainer, TopHeader, HeroSection } from '../src/components';

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const passwordRef = useRef<TextInput>(null);
  const confirmRef = useRef<TextInput>(null);

  const { login, register } = useAuth();
  const router = useRouter();

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all required fields.');
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      if (isLogin) {
        await login(email.trim(), password);
      } else {
        await register(email.trim(), password);
      }
      router.replace('/(tabs)/Home');
    } catch (error: any) {
      Alert.alert(
        isLogin ? 'Login Failed' : 'Registration Failed',
        error.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSocialLogin = async (provider: 'Google' | 'Apple') => {
    setIsSubmitting(true);
    try {
      await login(`${provider.toLowerCase()}user@healthmax.ai`, 'password123');
      router.replace('/(tabs)/Home');
    } catch (error: any) {
      Alert.alert(`${provider} Sign-In`, `Logged in via ${provider} OAuth demo.`);
      router.replace('/(tabs)/Home');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Reusable Top Header */}
          <TopHeader badgeText="AUTH" />

          {/* Reusable Hero Section */}
          <HeroSection
            title={
              <Text style={styles.heroHeadline}>
                Log in or Sign up
              </Text>
            }
            showDivider={false}
          />

          {/* Underlined Tab Switcher */}
          <View style={styles.tabBar}>
            <TouchableOpacity
              onPress={() => setIsLogin(true)}
              activeOpacity={0.8}
              style={[styles.tabItem, isLogin && styles.tabItemActive]}
            >
              <Text style={[styles.tabText, isLogin && styles.tabTextActive]}>
                Sign In
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setIsLogin(false)}
              activeOpacity={0.8}
              style={[styles.tabItem, !isLogin && styles.tabItemActive]}
            >
              <Text style={[styles.tabText, !isLogin && styles.tabTextActive]}>
                Create Account
              </Text>
            </TouchableOpacity>
          </View>

          {/* Form Table List */}
          <View style={styles.formTable}>
            <View style={styles.formRow}>
              <Text style={styles.rowLabel}>Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="user@healthmax.ai"
                placeholderTextColor="rgba(17, 17, 17, 0.4)"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
                style={styles.rowInput}
              />
            </View>

            <View style={styles.formRow}>
              <Text style={styles.rowLabel}>Password</Text>
              <TextInput
                ref={passwordRef}
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor="rgba(17, 17, 17, 0.4)"
                secureTextEntry
                returnKeyType={isLogin ? 'go' : 'next'}
                onSubmitEditing={() => {
                  if (isLogin) handleSubmit();
                  else confirmRef.current?.focus();
                }}
                style={styles.rowInput}
              />
            </View>

            {!isLogin && (
              <View style={styles.formRow}>
                <Text style={styles.rowLabel}>Confirm</Text>
                <TextInput
                  ref={confirmRef}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="••••••••"
                  placeholderTextColor="rgba(17, 17, 17, 0.4)"
                  secureTextEntry
                  returnKeyType="go"
                  onSubmitEditing={handleSubmit}
                  style={styles.rowInput}
                />
              </View>
            )}
          </View>

          {/* Social Sign In Options */}
          <View style={styles.socialDividerRow}>
            <View style={styles.socialDividerLine} />
            <Text style={styles.socialDividerText}>OR CONTINUE WITH</Text>
            <View style={styles.socialDividerLine} />
          </View>

          <View style={styles.socialButtonsRow}>
            <TouchableOpacity
              onPress={() => handleSocialLogin('Google')}
              disabled={isSubmitting}
              activeOpacity={0.8}
              style={styles.socialBtn}
            >
              <Ionicons name="logo-google" size={18} color="#FFFFFF" />
              <Text style={styles.socialBtnText}>Google</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSocialLogin('Apple')}
              disabled={isSubmitting}
              activeOpacity={0.8}
              style={styles.socialBtn}
            >
              <Ionicons name="logo-apple" size={18} color="#FFFFFF" />
              <Text style={styles.socialBtnText}>Apple</Text>
            </TouchableOpacity>
          </View>

          {/* Bottom Action Row */}
          <View style={styles.bottomFooter}>
            <View />
            <TouchableOpacity
              onPress={handleSubmit}
              disabled={isSubmitting}
              activeOpacity={0.85}
              style={styles.actionBtn}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <>
                  <Text style={styles.actionBtnText}>
                    {isLogin ? 'Sign In' : 'Create Account'}
                  </Text>
                  <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
                </>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 40,
    justifyContent: 'space-between',
  },
  heroHeadline: {
    color: '#111111',
    fontSize: 38,
    fontWeight: '900',
    lineHeight: 44,
    letterSpacing: -1.5,
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(17, 17, 17, 0.15)',
    marginVertical: 18,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },
  tabItemActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#111111',
  },
  tabText: {
    color: 'rgba(17, 17, 17, 0.5)',
    fontSize: 14,
    fontWeight: '700',
  },
  tabTextActive: {
    color: '#111111',
    fontWeight: '900',
  },
  formTable: {
    marginVertical: 6,
  },
  formRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(17, 17, 17, 0.15)',
  },
  rowLabel: {
    width: 90,
    color: '#111111',
    fontSize: 14,
    fontWeight: '800',
  },
  rowInput: {
    flex: 1,
    color: '#111111',
    fontSize: 16,
    fontWeight: '700',
  },
  socialDividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  socialDividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(17, 17, 17, 0.15)',
  },
  socialDividerText: {
    paddingHorizontal: 10,
    fontSize: 10,
    fontWeight: '900',
    color: 'rgba(17, 17, 17, 0.5)',
    letterSpacing: 1.2,
  },
  socialButtonsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 10,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  socialBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    marginLeft: 8,
  },
  bottomFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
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
