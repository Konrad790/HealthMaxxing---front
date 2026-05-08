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
  Dimensions,
  ScrollView,
} from 'react-native';
import { MotiView, MotiText } from 'moti';
import { Colors } from '../src/constants/theme';
import Svg, { Path } from 'react-native-svg';
import { useAuth } from '../src/context/AuthContext';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

// Animated background orbs
const BackgroundOrbs = () => (
  <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
    <MotiView
      from={{ opacity: 0.15, scale: 0.8 }}
      animate={{ opacity: 0.35, scale: 1.2 }}
      transition={{ type: 'timing', duration: 4000, loop: true }}
      style={{
        position: 'absolute',
        top: -60,
        right: -80,
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: Colors.pink,
      }}
    />
    <MotiView
      from={{ opacity: 0.1, scale: 1 }}
      animate={{ opacity: 0.25, scale: 1.3 }}
      transition={{ type: 'timing', duration: 5000, loop: true, delay: 1000 }}
      style={{
        position: 'absolute',
        bottom: 100,
        left: -100,
        width: 350,
        height: 350,
        borderRadius: 175,
        backgroundColor: Colors.electricBlue,
      }}
    />
    <MotiView
      from={{ opacity: 0.1, scale: 0.9 }}
      animate={{ opacity: 0.2, scale: 1.1 }}
      transition={{ type: 'timing', duration: 3500, loop: true, delay: 500 }}
      style={{
        position: 'absolute',
        top: height * 0.3,
        right: -50,
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: Colors.neonGreen,
      }}
    />
  </View>
);

const LogoGraphic = () => (
  <View style={{ alignItems: 'center', justifyContent: 'center', height: 120 }}>
    {[1, 2].map((i) => (
      <MotiView
        key={i}
        from={{ opacity: 0.4, scale: 0.8 }}
        animate={{ opacity: 0, scale: 1.6 }}
        transition={{
          type: 'timing',
          duration: 2000,
          delay: i * 600,
          loop: true,
          repeatReverse: false,
        }}
        style={{
          position: 'absolute',
          width: 100,
          height: 100,
          borderRadius: 50,
          borderWidth: 2,
          borderColor: Colors.neonGreen,
        }}
      />
    ))}
    <MotiView
      from={{ scale: 0.95 }}
      animate={{ scale: 1.1 }}
      transition={{ type: 'timing', duration: 1200, loop: true }}
      style={{ alignItems: 'center', justifyContent: 'center' }}
    >
      <Svg width={64} height={64} viewBox="0 0 100 100">
        <Path
          d="M50 85 C 50 85 5 60 5 30 A 20 20 0 0 1 45 30 L 50 35 L 55 30 A 20 20 0 0 1 95 30 C 95 60 50 85 50 85 Z"
          fill="transparent"
          stroke={Colors.neonGreen}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </MotiView>
  </View>
);

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const passwordRef = useRef<TextInput>(null);
  const confirmRef = useRef<TextInput>(null);

  const { login, register } = useAuth();
  const router = useRouter();

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields.');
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

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <BackgroundOrbs />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: 'center',
            paddingHorizontal: 28,
            paddingVertical: 40,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <MotiView
            from={{ opacity: 0, translateY: 30 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 800 }}
          >
            {/* Logo */}
            <LogoGraphic />

            {/* Title */}
            <MotiText
              from={{ opacity: 0, translateY: 20 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: 'timing', duration: 600, delay: 200 }}
              style={{
                color: '#fff',
                fontSize: 36,
                fontWeight: '900',
                textAlign: 'center',
                letterSpacing: -1.5,
                marginTop: 16,
              }}
            >
              HealthMaxxing
            </MotiText>
            <MotiText
              from={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ type: 'timing', duration: 600, delay: 400 }}
              style={{
                color: Colors.textDim,
                fontSize: 14,
                fontWeight: '700',
                textAlign: 'center',
                textTransform: 'uppercase',
                letterSpacing: 3,
                marginTop: 6,
                marginBottom: 40,
              }}
            >
              {isLogin ? 'Welcome back' : 'Create account'}
            </MotiText>

            {/* Form */}
            <View style={{ gap: 14 }}>
              {/* Email Field */}
              <View
                style={{
                  backgroundColor: focusedField === 'email' ? '#1a1a1a' : '#111',
                  borderRadius: 20,
                  borderWidth: 1.5,
                  borderColor: focusedField === 'email' ? Colors.neonGreen + '80' : '#222',
                  paddingHorizontal: 20,
                  paddingVertical: 4,
                }}
              >
                <Text
                  style={{
                    color: Colors.textDim,
                    fontSize: 10,
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: 1.5,
                    marginTop: 12,
                  }}
                >
                  Email
                </Text>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="your@email.com"
                  placeholderTextColor="#333"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="next"
                  onSubmitEditing={() => passwordRef.current?.focus()}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  style={{
                    color: '#fff',
                    fontSize: 17,
                    fontWeight: '700',
                    paddingBottom: 12,
                    paddingTop: 4,
                  }}
                />
              </View>

              {/* Password Field */}
              <View
                style={{
                  backgroundColor: focusedField === 'password' ? '#1a1a1a' : '#111',
                  borderRadius: 20,
                  borderWidth: 1.5,
                  borderColor: focusedField === 'password' ? Colors.neonGreen + '80' : '#222',
                  paddingHorizontal: 20,
                  paddingVertical: 4,
                }}
              >
                <Text
                  style={{
                    color: Colors.textDim,
                    fontSize: 10,
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: 1.5,
                    marginTop: 12,
                  }}
                >
                  Password
                </Text>
                <TextInput
                  ref={passwordRef}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="••••••••"
                  placeholderTextColor="#333"
                  secureTextEntry
                  returnKeyType={isLogin ? 'go' : 'next'}
                  onSubmitEditing={() => {
                    if (isLogin) handleSubmit();
                    else confirmRef.current?.focus();
                  }}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  style={{
                    color: '#fff',
                    fontSize: 17,
                    fontWeight: '700',
                    paddingBottom: 12,
                    paddingTop: 4,
                  }}
                />
              </View>

              {/* Confirm Password (Register only) */}
              {!isLogin && (
                <MotiView
                  from={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ type: 'timing', duration: 300 }}
                >
                  <View
                    style={{
                      backgroundColor: focusedField === 'confirm' ? '#1a1a1a' : '#111',
                      borderRadius: 20,
                      borderWidth: 1.5,
                      borderColor: focusedField === 'confirm' ? Colors.neonGreen + '80' : '#222',
                      paddingHorizontal: 20,
                      paddingVertical: 4,
                    }}
                  >
                    <Text
                      style={{
                        color: Colors.textDim,
                        fontSize: 10,
                        fontWeight: '800',
                        textTransform: 'uppercase',
                        letterSpacing: 1.5,
                        marginTop: 12,
                      }}
                    >
                      Confirm Password
                    </Text>
                    <TextInput
                      ref={confirmRef}
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                      placeholder="••••••••"
                      placeholderTextColor="#333"
                      secureTextEntry
                      returnKeyType="go"
                      onSubmitEditing={handleSubmit}
                      onFocus={() => setFocusedField('confirm')}
                      onBlur={() => setFocusedField(null)}
                      style={{
                        color: '#fff',
                        fontSize: 17,
                        fontWeight: '700',
                        paddingBottom: 12,
                        paddingTop: 4,
                      }}
                    />
                  </View>
                </MotiView>
              )}
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleSubmit}
              disabled={isSubmitting}
              activeOpacity={0.85}
              style={{
                backgroundColor: Colors.neonGreen,
                borderRadius: 20,
                height: 60,
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 24,
                shadowColor: Colors.neonGreen,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 12,
              }}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#000" size="small" />
              ) : (
                <Text
                  style={{
                    color: '#000',
                    fontSize: 18,
                    fontWeight: '900',
                    letterSpacing: -0.3,
                  }}
                >
                  {isLogin ? 'Sign In' : 'Create Account'}
                </Text>
              )}
            </TouchableOpacity>

            {/* Divider */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginVertical: 28,
              }}
            >
              <View style={{ flex: 1, height: 1, backgroundColor: '#222' }} />
              <Text
                style={{
                  color: Colors.textDim,
                  fontSize: 11,
                  fontWeight: '700',
                  marginHorizontal: 16,
                  textTransform: 'uppercase',
                  letterSpacing: 2,
                }}
              >
                or
              </Text>
              <View style={{ flex: 1, height: 1, backgroundColor: '#222' }} />
            </View>

            {/* Social Auth Buttons */}
            <View style={{ gap: 12 }}>
              <TouchableOpacity
                activeOpacity={0.85}
                style={{
                  backgroundColor: '#111',
                  borderRadius: 20,
                  height: 56,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 1,
                  borderColor: '#222',
                }}
              >
                <Svg width={20} height={20} viewBox="0 0 48 48" style={{ marginRight: 12 }}>
                  <Path d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" fill="#FFC107"/>
                  <Path d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" fill="#FF3D00"/>
                  <Path d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0124 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" fill="#4CAF50"/>
                  <Path d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 01-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" fill="#1976D2"/>
                </Svg>
                <Text style={{ color: '#fff', fontSize: 15, fontWeight: '800' }}>
                  Continue with Google
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                style={{
                  backgroundColor: '#111',
                  borderRadius: 20,
                  height: 56,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 1,
                  borderColor: '#222',
                }}
              >
                <Svg width={20} height={20} viewBox="0 0 24 24" style={{ marginRight: 12 }}>
                  <Path
                    d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
                    fill="#fff"
                  />
                </Svg>
                <Text style={{ color: '#fff', fontSize: 15, fontWeight: '800' }}>
                  Continue with Apple
                </Text>
              </TouchableOpacity>
            </View>

            {/* Toggle Login/Register */}
            <TouchableOpacity
              onPress={toggleMode}
              activeOpacity={0.7}
              style={{ alignItems: 'center', marginTop: 32, paddingBottom: 20 }}
            >
              <Text style={{ color: Colors.textDim, fontSize: 14, fontWeight: '600' }}>
                {isLogin ? "Don't have an account? " : 'Already have an account? '}
                <Text style={{ color: Colors.neonGreen, fontWeight: '900' }}>
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </Text>
              </Text>
            </TouchableOpacity>
          </MotiView>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
