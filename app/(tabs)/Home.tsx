import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { MotiView, MotiText } from "moti";
import { Colors } from "../../src/constants/theme";
import Ionicons from "@expo/vector-icons/Ionicons";

const EnergyScore = () => (
  <View className="bg-vividYellow p-6 rounded-3xl mb-8 border border-white/5">
    <View className="flex-row justify-between items-start mb-8">
      <View>
        <Text className="text-black text-2xl font-black tracking-tight">
          Energy Score
        </Text>
        <Text className="text-black/60 text-sm font-bold uppercase tracking-widest">
          Active Status
        </Text>
      </View>
      <View className="w-12 h-12 bg-black rounded-full items-center justify-center">
        <Ionicons name="sparkles" size={24} color={Colors.yellow} />
      </View>
    </View>

    <View className="relative h-12 justify-center">
      <View className="h-[2px] bg-black/20 w-full" />
      <MotiView
        from={{ left: "0%" }}
        animate={{ left: "72%" }}
        transition={{ type: "timing", duration: 1500, delay: 500 }}
        className="absolute w-8 h-8 bg-black rounded-full border-4 border-vividYellow shadow-xl items-center justify-center"
        style={{ transform: [{ translateX: -16 }] }}
      >
        <View className="w-2 h-2 bg-vividYellow rounded-full" />
      </MotiView>
      <View
        className="absolute left-[30%] w-4 h-4 bg-black/40 rounded-full"
        style={{ transform: [{ translateX: -8 }] }}
      />
    </View>

    <View className="flex-row justify-between mt-4">
      <Text className="text-black font-black text-lg">72%</Text>
      <Text className="text-black/60 font-bold text-xs uppercase tracking-widest">
        Optimization: High
      </Text>
    </View>
  </View>
);

const TimelineItem = ({
  time,
  title,
  duration,
  isAiSuggestion,
  color = Colors.electricBlue,
}: {
  time: string;
  title: string;
  duration?: string;
  isAiSuggestion?: boolean;
  color?: string;
}) => {
  return (
    <MotiView
      from={{ opacity: 0, translateX: -20 }}
      animate={{ opacity: 1, translateX: 0 }}
      transition={{ type: "timing", duration: 500 }}
      className={`flex-row mb-8 ${isAiSuggestion ? "items-start" : "items-center"}`}
    >
      <View className="w-20">
        <Text className="text-textDim text-sm font-black tracking-tighter">
          {time.split(" ")[0]}
        </Text>
        <Text className="text-textDim text-[10px] font-bold opacity-50 uppercase">
          {time.split(" ")[1]}
        </Text>
      </View>
      <View
        className={`flex-1 ${isAiSuggestion ? "bg-card border-l-4" : "bg-card"} p-5 rounded-3xl border border-white/5`}
        style={isAiSuggestion ? { borderLeftColor: color } : {}}
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            {isAiSuggestion && (
              <Ionicons
                name="flash"
                size={16}
                color={color}
                style={{ marginRight: 8 }}
              />
            )}
            <Text className="text-white font-black text-xl tracking-tight">
              {title}
            </Text>
          </View>
          {duration && (
            <Text className="text-textDim text-xs font-bold">{duration}</Text>
          )}
        </View>

        {isAiSuggestion && (
          <MotiView
            from={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ delay: 800 }}
            className="mt-6"
          >
            <View className="bg-white/5 p-4 rounded-2xl mb-5 border border-white/10">
              <Text className="text-textDim text-sm leading-relaxed">
                AI Suggestion based on your low sleep debt from last night.
              </Text>
            </View>
            <View className="flex-row gap-x-4">
              <TouchableOpacity className="flex-1 h-14 bg-white rounded-2xl items-center justify-center">
                <Text className="text-black font-black">Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 h-14 border border-white/20 rounded-2xl items-center justify-center">
                <Text className="text-white font-black">Skip</Text>
              </TouchableOpacity>
            </View>
          </MotiView>
        )}
      </View>
    </MotiView>
  );
};

export default function MyDayScreen() {
  return (
    <View className="flex-1 bg-black">
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 px-4"
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingBottom: 100, paddingTop: 32 }}
      >
        <Text
          className="text-white font-black tracking-tight mb-6 mt-2"
          style={{ fontSize: 32 }}
        >
          Hi, Tomas
        </Text>

        <EnergyScore />

        <Text className="text-white text-2xl font-black mb-8 tracking-tight">
          Timeline
        </Text>

        <TimelineItem time="08:00 AM" title="Meditation" duration="20m" />
        <TimelineItem time="09:00 AM" title="Deep Work" duration="2h" />
        <TimelineItem
          time="11:30 AM"
          title="Quick Nap"
          duration="20m"
          isAiSuggestion={true}
          color={Colors.electricBlue}
        />
        <TimelineItem time="01:30 PM" title="Healthy Lunch" duration="1h" />
        <TimelineItem
          time="02:30 PM"
          title="Protein Snack"
          isAiSuggestion={true}
          color={Colors.neonGreen}
        />
      </ScrollView>
    </View>
  );
}
