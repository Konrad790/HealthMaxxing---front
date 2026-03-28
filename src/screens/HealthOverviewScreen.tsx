import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { MotiView } from 'moti';
import { Colors } from '../constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import Svg, { Path, Circle } from 'react-native-svg';

const ChartCard = ({ title, value, unit, color, data }: { title: string, value: string, unit: string, color: string, data: number[] }) => {
  return (
    <MotiView
      from={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'timing', duration: 600 }}
      className="bg-card p-6 rounded-3xl mb-6 border border-lightGrey"
    >
      <View className="flex-row justify-between items-center mb-6">
        <View>
          <Text className="text-white text-lg font-bold">{title}</Text>
          <Text className="text-textDim text-sm">Last 7 days</Text>
        </View>
        <View className="items-end">
          <Text style={{ color }} className="text-2xl font-bold">{value}</Text>
          <Text className="text-textDim text-xs">{unit}</Text>
        </View>
      </View>
      
      {/* Mini Chart Area */}
      <View className="h-40 w-full">
        <Svg width="100%" height="80%" viewBox="0 0 100 40">
          <Path
            d={`M0 30 Q 25 10, 50 25 T 100 20`}
            fill="transparent"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <Circle cx="0" cy="30" r="3" fill={color} />
          <Circle cx="25" cy="18" r="3" fill={color} />
          <Circle cx="50" cy="25" r="3" fill={color} />
          <Circle cx="75" cy="15" r="3" fill={color} />
          <Circle cx="100" cy="20" r="3" fill={color} />
        </Svg>
        <View className="flex-row justify-between mt-4">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
            <Text key={day} className="text-textDim text-[10px]">{day}</Text>
          ))}
        </View>
      </View>
    </MotiView>
  );
};

const HistoryItem = ({ title, subtitle, time, color }: { title: string, subtitle: string, time: string, color: string }) => (
  <View className="bg-card p-5 rounded-3xl mb-4 border border-lightGrey flex-row items-center">
    <View style={{ backgroundColor: color + '20' }} className="w-12 h-12 rounded-2xl items-center justify-center mr-4">
      <Ionicons name="checkmark-circle" size={24} color={color} />
    </View>
    <View className="flex-1">
      <Text className="text-white font-bold">{title}</Text>
      <Text className="text-textDim text-xs">{subtitle}</Text>
    </View>
    <Text className="text-textDim text-xs ml-4">{time}</Text>
  </View>
);

export const HealthOverviewScreen = () => {
  return (
    <View className="flex-1 bg-black px-6 pt-20">
      <Text className="text-white text-3xl font-bold mb-8">Health Overview</Text>
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 pb-10">
        <ChartCard title="Sleep Score" value="82" unit="/100" color={Colors.blue} data={[20, 30]} />
        <ChartCard title="Resting Heart Rate" value="62" unit="bpm" color={Colors.pink} data={[20, 30]} />
        <ChartCard title="Blood Sugar" value="95" unit="mg/dL" color={Colors.green} data={[20, 30]} />
        
        <Text className="text-white text-2xl font-bold mt-4 mb-6">AI History</Text>
        <HistoryItem title="Morning Workout" subtitle="Heart rate variability low" time="Today, 7:00 AM" color={Colors.blue} />
        <HistoryItem title="Power Nap" subtitle="Sleep debt from previous night" time="Yesterday, 2:50 PM" color={Colors.blue} />
        <HistoryItem title="Healthy Snack" subtitle="Blood sugar trending low" time="Yesterday, 11:30 AM" color={Colors.green} />
        <View className="h-32" />
      </ScrollView>
    </View>
  );
};
