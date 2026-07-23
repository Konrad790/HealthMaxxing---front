import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface ScreenContainerProps {
  children: React.ReactNode;
  colors?: readonly [string, string, ...string[]];
  locations?: readonly [number, number, ...number[]];
  style?: ViewStyle;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  colors = ['#ECE7E2', '#5fc039ff', '#0F2623'],
  locations = [0, 0.4, 0.88],
  style,
}) => {
  return (
    <LinearGradient
      colors={colors}
      locations={locations}
      style={[styles.container, style]}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
