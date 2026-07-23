import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MotiView } from 'moti';

interface HeroSectionProps {
  title: string | React.ReactNode;
  subtitle?: string;
  showDivider?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  showDivider = true,
}) => {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 15 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 600 }}
      style={styles.heroSection}
    >
      {typeof title === 'string' ? (
        <Text style={styles.heroTitle}>{title}</Text>
      ) : (
        title
      )}
      {subtitle && <Text style={styles.heroSub}>{subtitle}</Text>}
      {showDivider && <View style={styles.hairlineDivider} />}
    </MotiView>
  );
};

const styles = StyleSheet.create({
  heroSection: {
    marginVertical: 10,
  },
  heroTitle: {
    color: '#111111',
    fontSize: 40,
    fontWeight: '900',
    lineHeight: 46,
    letterSpacing: -1.6,
  },
  heroSub: {
    color: 'rgba(17, 17, 17, 0.65)',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 6,
  },
  hairlineDivider: {
    height: 1,
    backgroundColor: 'rgba(17, 17, 17, 0.15)',
    marginTop: 18,
  },
});
