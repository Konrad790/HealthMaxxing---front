import React from "react";
import { View, Text, ScrollView } from "react-native";
import { MotiView } from "moti";
import { Colors } from "../../src/constants/theme";
import Ionicons from "@expo/vector-icons/Ionicons";
import Svg, { Path } from "react-native-svg";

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
      from={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "timing", duration: 600 }}
      style={{ backgroundColor: color }}
      className="pt-7 pb-5 rounded-[36px] mb-2 overflow-hidden"
    >
      <View className="flex-row justify-between items-start mb-6 px-7">
        <View>
          <Text className="text-black text-[22px] font-black tracking-tight leading-7">
            {title}
          </Text>
          <Text className="text-black/60 text-[10px] font-bold uppercase tracking-widest">
            Status: Optimized
          </Text>
        </View>
        <View className="items-end">
          <Text className="text-black text-2xl font-black">{value}</Text>
          <Text className="text-black/60 text-[9px] font-bold uppercase tracking-widest">
            {unit}
          </Text>
        </View>
      </View>

      {/* Mini Chart Area - Now Full Width */}
      <View className="w-full">
        <Svg
          width="100%"
          height="65"
          viewBox="0 0 100 40"
          preserveAspectRatio="none"
        >
          <Path
            d={`M0 35 Q 25 5, 50 30 T 100 15`}
            fill="transparent"
            stroke="rgba(0,0,0,0.8)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </Svg>
        <View className="flex-row justify-between mt-4 px-7">
          {["Su", "Ma", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
            <Text key={day} className="text-black/60 text-[10px] font-black">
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

export default function HealthOverviewScreen() {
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
          Health
        </Text>

        <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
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
      </ScrollView>
    </View>
  );
}
