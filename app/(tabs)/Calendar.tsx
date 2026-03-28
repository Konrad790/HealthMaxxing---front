import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { MotiView } from "moti";
import { Colors } from "../../src/constants/theme";
import Ionicons from "@expo/vector-icons/Ionicons";

const { width } = Dimensions.get("window");

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DATES = [24, 25, 26, 27, 28, 29, 30];
const HOURS = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
];

type CalendarEvent = {
  id: string;
  title: string;
  day: number; // index in DAYS
  startHour: number; // index in HOURS
  duration: number; // number of hour slots
  color: string;
  icon: string;
  isAI?: boolean;
};

const EVENTS: CalendarEvent[] = [
  {
    id: "1",
    title: "Morning Run",
    day: 0,
    startHour: 0,
    duration: 1,
    color: Colors.neonGreen,
    icon: "fitness",
  },
  {
    id: "2",
    title: "Meditation",
    day: 0,
    startHour: 2,
    duration: 1,
    color: Colors.electricBlue,
    icon: "leaf",
  },
  {
    id: "3",
    title: "Deep Work",
    day: 1,
    startHour: 1,
    duration: 3,
    color: Colors.pink,
    icon: "laptop",
  },
  {
    id: "4",
    title: "Power Nap",
    day: 1,
    startHour: 5,
    duration: 1,
    color: Colors.electricBlue,
    icon: "moon",
    isAI: true,
  },
  {
    id: "5",
    title: "Yoga",
    day: 2,
    startHour: 0,
    duration: 1,
    color: Colors.neonGreen,
    icon: "body",
  },
  {
    id: "6",
    title: "Team Call",
    day: 2,
    startHour: 2,
    duration: 2,
    color: Colors.yellow,
    icon: "call",
  },
  {
    id: "7",
    title: "Gym",
    day: 3,
    startHour: 4,
    duration: 2,
    color: Colors.pink,
    icon: "barbell",
  },
  {
    id: "8",
    title: "Snack Break",
    day: 3,
    startHour: 3,
    duration: 1,
    color: Colors.neonGreen,
    icon: "nutrition",
    isAI: true,
  },
  {
    id: "9",
    title: "Focus Block",
    day: 4,
    startHour: 1,
    duration: 3,
    color: Colors.electricBlue,
    icon: "flash",
  },
  {
    id: "10",
    title: "Walk",
    day: 4,
    startHour: 8,
    duration: 1,
    color: Colors.neonGreen,
    icon: "walk",
  },
  {
    id: "11",
    title: "Recovery",
    day: 5,
    startHour: 2,
    duration: 2,
    color: Colors.yellow,
    icon: "bed",
    isAI: true,
  },
  {
    id: "12",
    title: "Cooking",
    day: 6,
    startHour: 4,
    duration: 2,
    color: Colors.pink,
    icon: "restaurant",
  },
];

const MONTH_NAME = "March";

const DaySelector = ({
  selectedDay,
  onSelect,
}: {
  selectedDay: number;
  onSelect: (i: number) => void;
}) => (
  <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
    {DAYS.map((day, i) => {
      const isSelected = i === selectedDay;
      const isToday = i === 4; // Friday = today (March 28)
      return (
        <TouchableOpacity
          key={day}
          onPress={() => onSelect(i)}
          activeOpacity={0.8}
          style={{
            alignItems: "center",
            justifyContent: "center",
            width: 44,
            height: 64, // Fixed height for consistency
            borderRadius: 22,
            backgroundColor: isSelected ? "#FFFFFF" : "transparent",
          }}
        >
          <Text
            style={{
              color: isSelected ? "#000000" : Colors.textDim,
              fontSize: 10,
              fontWeight: "800",
              textTransform: "uppercase",
              letterSpacing: 1,
              marginBottom: 2,
            }}
          >
            {day}
          </Text>
          <Text
            style={{
              color: isSelected ? "#000000" : "#FFFFFF",
              fontSize: 18,
              fontWeight: "900",
            }}
          >
            {DATES[i]}
          </Text>

          {/* Consistent space for today dot to prevent layout shift */}
          <View
            style={{
              height: 6,
              marginTop: 2,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {isToday && (
              <View
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: isSelected ? "#000000" : Colors.neonGreen,
                }}
              />
            )}
          </View>
        </TouchableOpacity>
      );
    })}
  </View>
);

const EventBlock = ({
  event,
  hourHeight,
}: {
  event: CalendarEvent;
  hourHeight: number;
}) => {
  const height = event.duration * hourHeight - 6;
  return (
    <MotiView
      from={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "timing", duration: 400 }}
      style={{
        position: "absolute",
        top: event.startHour * hourHeight + 3,
        left: 0,
        right: 0,
        height,
        backgroundColor: event.color + "18",
        borderRadius: 20,
        borderLeftWidth: 4,
        borderLeftColor: event.color,
        padding: 14,
        justifyContent: "space-between",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        {event.isAI && (
          <Ionicons
            name="sparkles"
            size={12}
            color={event.color}
            style={{ marginRight: 6 }}
          />
        )}
        <Text style={{ color: "#FFFFFF", fontWeight: "900", fontSize: 15 }}>
          {event.title}
        </Text>
      </View>
      <Text style={{ color: Colors.textDim, fontSize: 10, fontWeight: "700" }}>
        {HOURS[event.startHour]} –{" "}
        {HOURS[event.startHour + event.duration] || "21:00"}
      </Text>
    </MotiView>
  );
};

const WeekTimeline = ({ selectedDay }: { selectedDay: number }) => {
  const hourHeight = 88; // Enlarged for better visibility
  const dayEvents = EVENTS.filter((e) => e.day === selectedDay);

  return (
    <View style={{ flexDirection: "row", flex: 1 }}>
      {/* Hour labels */}
      <View style={{ width: 52, paddingTop: 4 }}>
        {HOURS.map((hour, i) => (
          <View
            key={hour}
            style={{ height: hourHeight, justifyContent: "flex-start" }}
          >
            <Text
              style={{ color: Colors.textDim, fontSize: 11, fontWeight: "800" }}
            >
              {hour}
            </Text>
          </View>
        ))}
      </View>

      {/* Timeline grid + events */}
      <View style={{ flex: 1, position: "relative" }}>
        {HOURS.map((hour, i) => (
          <View
            key={hour}
            style={{
              height: hourHeight,
              borderTopWidth: 1,
              borderTopColor: Colors.lightGrey + "20", // Subtler grid
            }}
          />
        ))}

        {/* Events layered on top */}
        {dayEvents.map((event) => (
          <EventBlock key={event.id} event={event} hourHeight={hourHeight} />
        ))}

        {/* Current time indicator (for today) */}
        {selectedDay === 4 && (
          <View
            style={{
              position: "absolute",
              top: 7.5 * hourHeight, // ~15:30
              left: 0,
              right: 0,
              flexDirection: "row",
              alignItems: "center",
              zIndex: 10,
            }}
          >
            <View
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: Colors.pink,
              }}
            />
            <View
              style={{
                flex: 1,
                height: 2,
                backgroundColor: Colors.pink,
              }}
            />
          </View>
        )}
      </View>
    </View>
  );
};

const UpcomingCard = ({ event }: { event: CalendarEvent }) => (
  <MotiView
    from={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ type: "timing", duration: 400 }}
    style={{
      backgroundColor: event.color, // Solid vibrant background
      borderRadius: 18,
      padding: 12,
      marginRight: 10,
      borderWidth: 0,
      alignSelf: "center", // Helps with vertical centering in some contexts
    }}
  >
    <View
      style={{ flexDirection: "row", alignItems: "center", marginBottom: 5 }}
    >
      <View
        style={{
          width: 24,
          height: 24,
          borderRadius: 12,
          backgroundColor: "rgba(0,0,0,0.1)",
          justifyContent: "center",
          alignItems: "center",
          marginRight: 6,
        }}
      >
        <Ionicons name={event.icon as any} size={14} color="#000000" />
      </View>
      <Text
        style={{
          color: "#000000",
          fontWeight: "900",
          fontSize: 13,
          letterSpacing: -0.2,
        }}
      >
        {event.title}
      </Text>
    </View>

    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Text
        style={{ color: "rgba(0,0,0,0.6)", fontSize: 10, fontWeight: "800" }}
      >
        {HOURS[event.startHour]} –{" "}
        {HOURS[event.startHour + event.duration] || "21:00"}
      </Text>
      {event.isAI && (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginLeft: 8,
            backgroundColor: "rgba(0,0,0,0.1)",
            paddingHorizontal: 6,
            paddingVertical: 3,
            borderRadius: 8,
          }}
        >
          <Ionicons
            name="sparkles"
            size={8}
            color="#000000"
            style={{ marginRight: 3 }}
          />
          <Text style={{ color: "#000000", fontSize: 8.5, fontWeight: "900" }}>
            AI
          </Text>
        </View>
      )}
    </View>
  </MotiView>
);

export default function CalendarScreen() {
  const [selectedDay, setSelectedDay] = useState(4); // default Friday (today)
  const [isTodayCollapsed, setIsTodayCollapsed] = useState(false);
  const todayEvents = EVENTS.filter((e) => e.day === selectedDay);

  return (
    <View style={{ flex: 1, backgroundColor: "#000000", paddingTop: 60 }}>
      {/* Header - More Compact */}
      <View style={{ paddingHorizontal: 24, marginBottom: 10 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: 14,
          }}
        >
          <View>
            <Text
              style={{
                color: Colors.textDim,
                fontSize: 11,
                fontWeight: "800",
                textTransform: "uppercase",
                letterSpacing: 1.2,
              }}
            >
              Planned Calls
            </Text>
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 30,
                fontWeight: "900",
                letterSpacing: -1,
              }}
            >
              Calendar
            </Text>
          </View>
          <TouchableOpacity
            style={{
              width: 38,
              height: 38,
              borderRadius: 19,
              backgroundColor: Colors.card,
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 1,
              borderColor: Colors.lightGrey + "50",
              position: "absolute",
              right: -10,
            }}
          >
            <Ionicons name="add" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Upcoming events (horizontal) - Compact spacing */}
        {todayEvents.length > 0 && (
          <View style={{ marginBottom: 14 }}>
            <TouchableOpacity
              onPress={() => setIsTodayCollapsed(!isTodayCollapsed)}
              activeOpacity={0.7}
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <Text
                style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "900" }}
              >
                Today
              </Text>
              <MotiView
                animate={{ rotate: isTodayCollapsed ? "0deg" : "180deg" }}
                transition={{ type: "timing", duration: 300 }}
              >
                <Ionicons name="chevron-up" size={18} color={Colors.textDim} />
              </MotiView>
            </TouchableOpacity>

            <MotiView
              animate={{
                height: isTodayCollapsed ? 0 : 115,
                opacity: isTodayCollapsed ? 0 : 1,
              }}
              transition={{ type: "timing", duration: 300 }}
              style={{ overflow: "hidden" }}
            >
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingRight: 24 }}
              >
                {todayEvents.map((event) => (
                  <UpcomingCard key={event.id} event={event} />
                ))}
              </ScrollView>
            </MotiView>
          </View>
        )}

        {/* Month badge - Compact spacing */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <TouchableOpacity style={{ marginRight: 10 }}>
            <Ionicons name="chevron-back" size={16} color={Colors.textDim} />
          </TouchableOpacity>
          <Text style={{ color: "#FFFFFF", fontSize: 17, fontWeight: "900" }}>
            {MONTH_NAME}
          </Text>
          <TouchableOpacity style={{ marginLeft: 10 }}>
            <Ionicons name="chevron-forward" size={16} color={Colors.textDim} />
          </TouchableOpacity>
        </View>

        {/* Day selector - Compact spacing */}
        <DaySelector selectedDay={selectedDay} onSelect={setSelectedDay} />
      </View>

      {/* Weekly timeline - Priority Section */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}
      >
        <WeekTimeline selectedDay={selectedDay} />
      </ScrollView>
    </View>
  );
}
