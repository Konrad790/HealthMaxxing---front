import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { ScreenContainer, TopHeader, HeroSection } from "../../src/components";

const MONTHS = ["AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER"];
const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const DATES = [24, 25, 26, 27, 28, 29, 30];

type CalendarEvent = {
  id: string;
  title: string;
  day: number;
  time: string;
  duration: string;
  category: string;
  isAI?: boolean;
};

const EVENTS: CalendarEvent[] = [
  { id: "1", title: "Morning Hydration & Run", day: 4, time: "08:00", duration: "45m", category: "Fitness" },
  { id: "2", title: "Deep Work Focus Block", day: 4, time: "10:00", duration: "120m", category: "Productivity" },
  { id: "3", title: "Post-Lunch Walk", day: 4, time: "14:00", duration: "20m", category: "Recovery", isAI: true },
  { id: "4", title: "Power Nap Interventions", day: 4, time: "15:30", duration: "30m", category: "Rest", isAI: true },
  { id: "5", title: "Evening Gym Session", day: 4, time: "18:00", duration: "60m", category: "Fitness" },
  { id: "6", title: "Bedtime Wind Down", day: 4, time: "22:00", duration: "30m", category: "Sleep", isAI: true },
];

export default function CalendarScreen() {
  const [selectedMonth, setSelectedMonth] = useState(2); // OCTOBER
  const [selectedDay, setSelectedDay] = useState(4); // FRI (28)
  const [activeTab, setActiveTab] = useState<'overview' | 'schedule'>('overview');

  const dayEvents = EVENTS.filter((e) => e.day === selectedDay);
  const aiEvents = dayEvents.filter((e) => e.isAI);
  const displayedEvents = activeTab === 'overview' ? aiEvents : dayEvents;

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Reusable Top Header */}
        <TopHeader badgeText="PLAN" />

        {/* Reusable Hero Section */}
        <HeroSection
          title="Your schedule"
          subtitle="Check generated suggestions below"
        />

        {/* Horizontal Month Navigation Bar */}
        <View style={styles.monthBar}>
          {MONTHS.map((month, i) => {
            const isSelected = i === selectedMonth;
            return (
              <TouchableOpacity
                key={month}
                onPress={() => setSelectedMonth(i)}
                activeOpacity={0.8}
                style={styles.monthItem}
              >
                <Text style={[styles.monthText, isSelected && styles.monthTextActive]}>
                  {month}
                </Text>
                {isSelected && <View style={styles.monthIndicator} />}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Day Selector Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daySelectorContainer}
        >
          {DAYS.map((day, i) => {
            const isSelected = i === selectedDay;
            return (
              <TouchableOpacity
                key={day}
                onPress={() => setSelectedDay(i)}
                activeOpacity={0.8}
                style={[styles.dayCard, isSelected && styles.dayCardActive]}
              >
                <Text style={[styles.dayText, isSelected && styles.dayTextActive]}>
                  {day}
                </Text>
                <Text style={[styles.dateNumber, isSelected && styles.dateNumberActive]}>
                  {DATES[i]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Sub Navigation Bar */}
        <View style={styles.subTabBar}>
          <TouchableOpacity
            onPress={() => setActiveTab('overview')}
            activeOpacity={0.8}
            style={[styles.subTabItem, activeTab === 'overview' && styles.subTabActive]}
          >
            <Text style={[styles.subTabText, activeTab === 'overview' && styles.subTabTextActive]}>
              Overview ({aiEvents.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('schedule')}
            activeOpacity={0.8}
            style={[styles.subTabItem, activeTab === 'schedule' && styles.subTabActive]}
          >
            <Text style={[styles.subTabText, activeTab === 'schedule' && styles.subTabTextActive]}>
              Timeline ({dayEvents.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Minimalist Editorial Schedule Table */}
        <View style={styles.editorialTable}>
          {displayedEvents.length > 0 ? (
            displayedEvents.map((event) => (
              <View key={event.id} style={styles.tableRow}>
                <View style={styles.tableTimeBox}>
                  <Text style={styles.tableTimeText}>{event.time}</Text>
                  <Text style={styles.tableDurationText}>{event.duration}</Text>
                </View>
                <View style={styles.tableDetailBox}>
                  <View style={styles.titleRow}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    {event.isAI && (
                      <View style={styles.aiBadge}>
                        <Text style={styles.aiBadgeText}>AI</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.eventCategory}>{event.category}</Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>Brak propozycji AI na ten dzień</Text>
              <Text style={styles.emptySubText}>
                Wygeneruj nowe rekomendacje na stronie głównej lub wybierz inny dzień w kalendarzu.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 110,
  },
  monthBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(17, 17, 17, 0.15)',
  },
  monthItem: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  monthText: {
    color: 'rgba(17, 17, 17, 0.5)',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  monthTextActive: {
    color: '#111111',
  },
  monthIndicator: {
    height: 2,
    width: '100%',
    backgroundColor: '#111111',
    marginTop: 4,
  },
  daySelectorContainer: {
    paddingVertical: 14,
    gap: 10,
  },
  dayCard: {
    width: 52,
    height: 64,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  dayCardActive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
  },
  dayText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 10,
    fontWeight: '800',
  },
  dayTextActive: {
    color: '#111111',
  },
  dateNumber: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    marginTop: 2,
  },
  dateNumberActive: {
    color: '#111111',
  },
  subTabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.15)',
    marginVertical: 14,
  },
  subTabItem: {
    paddingVertical: 8,
    marginRight: 24,
  },
  subTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#FFFFFF',
  },
  subTabText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 13,
    fontWeight: '700',
  },
  subTabTextActive: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
  editorialTable: {
    marginVertical: 10,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.12)',
  },
  tableTimeBox: {
    width: 64,
  },
  tableTimeText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },
  tableDurationText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  tableDetailBox: {
    flex: 1,
    marginLeft: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eventTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  aiBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  aiBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
  },
  eventCategory: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
  emptyState: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
  },
  emptySubText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});
