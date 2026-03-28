import React from "react";
import { View, Text } from "react-native";

export default function SettingsScreen() {
  return (
    <View className="flex-1 bg-black justify-center items-center">
      <Text className="text-white text-2xl font-black tracking-tighter">
        Settings
      </Text>
      <Text className="text-white/50 text-sm mt-2 font-bold tracking-widest uppercase">
        Coming soon
      </Text>
    </View>
  );
}
