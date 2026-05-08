import React from "react";
import { View, Text, TouchableOpacity, Dimensions } from "react-native";
import { MotiView, MotiText } from "moti";
import { Colors } from "../src/constants/theme";
import Svg, { Path } from "react-native-svg";
import { useRouter } from "expo-router";
import { useAuth } from "../src/context/AuthContext";

const { width } = Dimensions.get("window");

const HealthGraphic = () => {
  return (
    <View className="items-center justify-center h-80">
      {/* Outer Pulse Rings */}
      {[1, 2, 3].map((i) => (
        <MotiView
          key={i}
          from={{ opacity: 0.3, scale: 0.8 }}
          animate={{ opacity: 0, scale: 1.5 }}
          transition={{
            type: "timing",
            duration: 2500,
            delay: i * 800,
            loop: true,
            repeatReverse: false,
          }}
          style={{
            position: "absolute",
            width: 280,
            height: 280,
            borderRadius: 140,
            borderWidth: 2,
            borderColor: Colors.pink,
          }}
        />
      ))}

      {/* Rotating optimization orbital */}
      <MotiView
        from={{ rotate: "0deg" }}
        animate={{ rotate: "360deg" }}
        transition={{
          type: "timing",
          duration: 10000,
          loop: true,
          repeatReverse: false,
        }}
        className="absolute w-72 h-72 rounded-full border border-white/10 items-center justify-start py-2"
      >
        <View className="w-3 h-3 rounded-full bg-vividYellow shadow-lg shadow-vividYellow" />
      </MotiView>

      {/* Central Neon Heart/Core */}
      <MotiView
        from={{ scale: 1 }}
        animate={{ scale: 1.15 }}
        transition={{
          type: "timing",
          duration: 900,
          loop: true,
        }}
        className="items-center justify-center"
      >
        <Svg width={180} height={180} viewBox="0 0 100 100">
          <Path
            d="M50 85 C 50 85 5 60 5 30 A 20 20 0 0 1 45 30 L 50 35 L 55 30 A 20 20 0 0 1 95 30 C 95 60 50 85 50 85 Z"
            fill="transparent"
            stroke={Colors.neonGreen}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </MotiView>

      {/* DNA-like floating nodes */}
      <MotiView
        from={{ opacity: 0.2, translateY: -20 }}
        animate={{ opacity: 0.8, translateY: 20 }}
        transition={{
          type: "timing",
          duration: 3000,
          loop: true,
        }}
        className="absolute mr-64"
      >
        <View className="w-2 h-2 rounded-full bg-electricBlue" />
        <View className="w-[1px] h-10 bg-electricBlue/30 mx-auto" />
        <View className="w-4 h-4 rounded-full bg-electricBlue shadow-xl" />
      </MotiView>

      <MotiView
        from={{ opacity: 0.2, translateY: 20 }}
        animate={{ opacity: 0.8, translateY: -20 }}
        transition={{
          type: "timing",
          duration: 3500,
          loop: true,
        }}
        className="absolute ml-64"
      >
        <View className="w-4 h-4 rounded-full bg-pink shadow-xl" />
        <View className="w-[1px] h-10 bg-pink/30 mx-auto" />
        <View className="w-2 h-2 rounded-full bg-pink" />
      </MotiView>
    </View>
  );
};

export default function IntroScreen() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  const handleContinue = () => {
    if (isAuthenticated) {
      router.replace("/(tabs)/Home");
    } else {
      router.replace("/auth");
    }
  };

  return (
    <View className="flex-1 bg-black px-8 justify-between py-24">
      <View className="items-center mt-12">
        <HealthGraphic />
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
            onPress={handleContinue}
            activeOpacity={0.9}
            className="bg-white rounded-full items-center justify-center shadow-lg"
            style={{ height: 60 }}
          >
            <Text className="text-black font-black text-xl">
              {isLoading ? "Loading..." : "Go ahead!"}
            </Text>
          </TouchableOpacity>
        </MotiView>
      </View>
    </View>
  );
}
