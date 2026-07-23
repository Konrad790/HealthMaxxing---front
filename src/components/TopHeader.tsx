import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface TopHeaderProps {
  title?: string;
  badgeText?: string;
  onBadgePress?: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  title = 'HealthMax',
  badgeText = 'MENU',
  onBadgePress,
}) => {
  return (
    <View style={styles.topHeader}>
      <Text style={styles.brandTitle}>{title}</Text>
      <TouchableOpacity
        onPress={onBadgePress}
        disabled={!onBadgePress}
        activeOpacity={onBadgePress ? 0.7 : 1}
        style={styles.menuPill}
      >
        <View style={styles.menuDash} />
        <Text style={styles.menuText}>{badgeText}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  brandTitle: {
    color: '#111111',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  menuPill: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuDash: {
    width: 14,
    height: 2,
    backgroundColor: '#111111',
    marginRight: 6,
  },
  menuText: {
    color: '#111111',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
});
