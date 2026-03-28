import React from "react";
import { View, Text, TouchableOpacity, Dimensions } from "react-native";
import { MotiView, MotiText } from "moti";
import { Colors } from "../constants/theme";
import Svg, { Path } from "react-native-svg";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

const StarGraphic = () => {
  return (
    <View className="items-center justify-center">
      <MotiView
        from={{ opacity: 0, scale: 0.5, rotate: "0deg" }}
        animate={{ opacity: 1, scale: 1, rotate: "0deg" }}
        transition={{ type: "timing", duration: 1500 }}
        style={{ position: "absolute" }}
      >
        <Svg width={300} height={300} viewBox="0 0 100 100">
          <Path
            d="M50 0 L52 48 L100 50 L52 52 L50 100 L48 52 L0 50 L48 48 Z"
            fill={Colors.pink}
            opacity={0.5}
          />
        </Svg>
      </MotiView>
      <MotiView
        from={{ opacity: 0, scale: 0.3, rotate: "0deg" }}
        animate={{ opacity: 1, scale: 0.8, rotate: "45deg" }}
        transition={{ type: "timing", duration: 2000, delay: 200 }}
      >
        <Svg width={300} height={300} viewBox="0 0 100 100">
          <Path
            d="M50 0 L52 48 L100 50 L52 52 L50 100 L48 52 L0 50 L48 48 Z"
            fill={Colors.white}
          />
        </Svg>
      </MotiView>
    </View>
  );
};

//{ navigation }: any
export const IntroScreen = () => {
  const router = useRouter();

  return (
    <View className="flex-1 bg-black px-8 justify-between py-24">
      <View className="items-center mt-12">
        <StarGraphic />
      </View>

      <View>
        <MotiText
          from={{ opacity: 0, translateY: 30 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 500, type: "timing", duration: 800 }}
          className="text-white text-5xl font-bold leading-[1.1] tracking-tighter"
        >
          MANAGE YOUR{"\n"}HEALTH IN ONE{"\n"}PLACE
        </MotiText>

        <MotiView
          from={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1000, type: "timing", duration: 500 }}
          className="mt-16"
        >
          <TouchableOpacity
            onPress={() => router.replace("/(tabs)")}
            activeOpacity={0.9}
            className="bg-white h-20 rounded-full items-center justify-center shadow-lg"
          >
            <Text className="text-black font-black text-xl">Go ahead!</Text>
          </TouchableOpacity>
        </MotiView>
      </View>
    </View>
  );
};
