import React from "react";
import { NativeTabs } from "expo-router/unstable-native-tabs";
import { BlurView } from "expo-blur";
import { StyleSheet } from "react-native";

export default function TabsLayout() {
  return (
    <NativeTabs
      screenOptions={{
        headerComponent: undefined,
        headerShown: true,
        headerTransparent: true,
        headerLargeTitle: true,
        headerBackground: () => (
          <BlurView
            intensity={100}
            tint="dark"
            style={StyleSheet.absoluteFill}
          />
        ),
        headerTitleStyle: { color: "white" },
        headerLargeTitleStyle: { color: "white", fontWeight: "900" },
        tabBarTranslucent: true,
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "#8E8E93",
      }}
    >
      <NativeTabs.Trigger
        name="index"
        options={{
          title: "Hi, Tomas",
          tabBarIcon: ({ focused }) => ({
            sfSymbol: focused ? "sun.max.fill" : "sun.max",
          }),
        }}
      />
      <NativeTabs.Trigger
        name="Health"
        options={{
          title: "Overview",
          icon: "heart",
        }}
      />
    </NativeTabs>
  );
}
