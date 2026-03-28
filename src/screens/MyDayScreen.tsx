import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { MotiView } from 'moti';
import { Colors } from '../constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';

const EnergyScore = () => (
  <View className="bg-card p-6 rounded-3xl mb-6 border border-lightGrey/50">
    <View className="flex-row justify-between items-center mb-4">
      <Text className="text-white text-xl font-bold">Energy Score</Text>
      <Text className="text-blue text-2xl font-bold">72%</Text>
    </View>
    <View className="h-2 bg-grey rounded-full overflow-hidden">
      <MotiView
        from={{ width: '0%' }}
        animate={{ width: '72%' }}
        transition={{ type: 'timing', duration: 1000, delay: 500 }}
        className="h-full bg-blue"
      />
    </View>
    <Text className="text-textDim mt-4 text-sm">Great! You're having a productive day.</Text>
  </View>
);

const TimelineItem = ({ time, title, duration, isAiSuggestion, color }: { time: string, title: string, duration?: string, isAiSuggestion?: boolean, color?: string }) => {
  return (
    <MotiView
      from={{ opacity: 0, translateX: -20 }}
      animate={{ opacity: 1, translateX: 0 }}
      transition={{ type: 'timing', duration: 500 }}
      className={`flex-row mb-6 ${isAiSuggestion ? 'items-start' : 'items-center'}`}
    >
      <View className="w-20">
        <Text className="text-textDim text-sm font-semibold">{time}</Text>
      </View>
      <View className={`flex-1 ${isAiSuggestion ? 'bg-blue/10 border border-blue/30' : 'bg-card border border-lightGrey/30'} p-5 rounded-3xl`}>
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            {isAiSuggestion && <Ionicons name="sparkles" size={16} color={Colors.blue} style={{ marginRight: 6 }} />}
            <Text className="text-white font-bold text-lg">{title}</Text>
          </View>
          {duration && <Text className="text-textDim text-xs">{duration}</Text>}
        </View>
        {isAiSuggestion && (
          <View className="mt-4">
            <View className="bg-blue/5 p-3 rounded-xl mb-4 border border-blue/10">
              <Text className="text-blue/80 text-sm">Why: Had sleep last night</Text>
            </View>
            <View className="flex-row space-x-3">
              <TouchableOpacity className="flex-1 bg-blue py-3 rounded-2xl items-center">
                <Text className="text-black font-bold">Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 border border-blue/50 py-3 rounded-2xl items-center">
                <Text className="text-blue font-bold">Reject</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </MotiView>
  );
};

export const MyDayScreen = () => {
  return (
    <View className="flex-1 bg-black px-6 pt-20">
      <Text className="text-white text-3xl font-bold mb-8">My Day</Text>
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <EnergyScore />
        
        <TimelineItem time="08:00 AM" title="Morning Meditation" duration="20 min" />
        <TimelineItem time="09:00 AM" title="Team Standup" duration="30 min" />
        <TimelineItem time="10:30 AM" title="Client Meeting" duration="1 hour" />
        <TimelineItem 
          time="11:30 AM" 
          title="Quick Nap" 
          duration="20 min" 
          isAiSuggestion={true} 
          color={Colors.blue} 
        />
        <TimelineItem time="01:30 PM" title="Lunch Break" duration="1 hour" />
        <TimelineItem 
          time="02:30 PM" 
          title="High-Protein Snack" 
          isAiSuggestion={true} 
          color={Colors.blue} 
        />
        <View className="h-20" />
      </ScrollView>
    </View>
  );
};
