import React from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { MotiView, MotiText } from 'moti';
import { Colors } from '../constants/theme';
import Svg, { Path } from 'react-native-svg';

const { width } = Dimensions.get('window');

const StarGraphic = () => {
  return (
    <MotiView
      from={{ opacity: 0, scale: 0.5, rotate: '0deg' }}
      animate={{ opacity: 1, scale: 1, rotate: '15deg' }}
      transition={{ type: 'timing', duration: 1500 }}
      style={{ alignItems: 'center', justifyContent: 'center' }}
    >
      <Svg width={300} height={300} viewBox="0 0 100 100">
        <Path
          d="M50 0 L53 47 L100 50 L53 53 L50 100 L47 53 L0 50 L47 47 Z"
          fill={Colors.pink}
        />
        <Path
          d="M50 10 L51.5 48.5 L90 50 L51.5 51.5 L50 90 L48.5 51.5 L10 50 L48.5 48.5 Z"
          fill={Colors.white}
          opacity={0.3}
        />
      </Svg>
    </MotiView>
  );
};

export const IntroScreen = ({ navigation }: any) => {
  return (
    <View className="flex-1 bg-black px-6 justify-between py-20">
      <View className="items-center mt-10">
        <StarGraphic />
      </View>

      <View>
        <MotiText
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 500, type: 'timing', duration: 800 }}
          className="text-white text-5xl font-bold leading-tight"
          style={{ fontFamily: 'System' }}
        >
          MANAGE YOUR{"\n"}HEALTH IN ONE{"\n"}PLACE
        </MotiText>

        <MotiView
          from={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1000, type: 'timing', duration: 500 }}
          className="mt-12"
        >
          <TouchableOpacity
            onPress={() => navigation.navigate('Main')}
            activeOpacity={0.8}
            className="bg-white py-5 rounded-full items-center"
          >
            <Text className="text-black font-bold text-lg">Go ahead</Text>
          </TouchableOpacity>
        </MotiView>
      </View>
    </View>
  );
};
