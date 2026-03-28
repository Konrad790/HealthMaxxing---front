import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { MotiView } from "moti";
import { Colors } from "../constants/theme";
import Ionicons from "@expo/vector-icons/Ionicons";
import Svg, { Path, Circle } from "react-native-svg";

const ChartCard = ({
  title,
  value,
  unit,
  color,
  data,
}: {
  title: string;
  value: string;
  unit: string;
  color: string;
  data: number[];
}) => {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: "timing", duration: 600 }}
      className="bg-card p-6 rounded-3xl mb-6 border border-white/5"
    >
      <View className="flex-row justify-between items-start mb-6">
        <View>
          <Text className="text-white text-xl font-black tracking-tight">
            {title}
          </Text>
          <Text className="text-textDim text-sm mt-1">Last 7 days</Text>
        </View>
        <View className="items-end">
          <Text style={{ color }} className="text-3xl font-black">
            {value}
          </Text>
          <Text className="text-textDim text-xs font-bold uppercase tracking-widest">
            {unit}
          </Text>
        </View>
      </View>

      {/* Mini Chart Area */}
      <View className="h-32 w-full">
        <Svg width="100%" height="100%" viewBox="0 0 100 40">
          <Path
            d={`M0 35 Q 25 5, 50 30 T 100 15`}
            fill="transparent"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </Svg>
        <View className="flex-row justify-between mt-4">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
            <Text key={day} className="text-textDim text-[10px] font-bold">
              {day}
            </Text>
          ))}
        </View>
      </View>
    </MotiView>
  );
};

const HistoryItem = ({
  title,
  subtitle,
  time,
  color,
}: {
  title: string;
  subtitle: string;
  time: string;
  color: string;
}) => (
  <View className="bg-card p-5 rounded-3xl mb-4 border border-white/5 flex-row items-center">
    <View
      style={{ backgroundColor: color + "15" }}
      className="w-14 h-14 rounded-3xl items-center justify-center mr-5"
    >
      <Ionicons name="sparkles" size={24} color={color} />
    </View>
    <View className="flex-1">
      <Text className="text-white font-black text-lg">{title}</Text>
      <Text className="text-textDim text-xs font-medium mt-1">{subtitle}</Text>
    </View>
    <View className="items-end ml-4">
      <Text className="text-textDim text-[10px] font-bold uppercase">
        {time.split(",")[0]}
      </Text>
      <Text className="text-textDim text-[10px] font-medium">
        {time.split(",")[1]}
      </Text>
    </View>
  </View>
);

export const HealthOverviewScreen = () => {
  return (
    <View className="flex-1 bg-black">
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 px-4"
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingBottom: 100, paddingTop: 16 }}
      >
        <ChartCard
          title="Sleep Score"
          value="82"
          unit="/100"
          color={Colors.blue}
          data={[20, 30]}
        />
        <ChartCard
          title="Resting Heart Rate"
          value="62"
          unit="bpm"
          color={Colors.pink}
          data={[20, 30]}
        />
        <ChartCard
          title="Blood Sugar"
          value="95"
          unit="mg/dL"
          color={Colors.neonGreen}
          data={[20, 30]}
        />

        <Text className="text-white text-2xl font-black mt-8 mb-6 tracking-tight">
          AI Insights
        </Text>
        <HistoryItem
          title="Morning Workout"
          subtitle="Heart rate variability low"
          time="Today, 7:00 AM"
          color={Colors.blue}
        />
        <HistoryItem
          title="Power Nap"
          subtitle="Sleep debt from last night"
          time="Yesterday, 2:50 PM"
          color={Colors.pink}
        />
        <HistoryItem
          title="Healthy Snack"
          subtitle="Blood sugar trending low"
          time="Yesterday, 11:30 AM"
          color={Colors.neonGreen}
        />
      </ScrollView>
    </View>
  );
};
