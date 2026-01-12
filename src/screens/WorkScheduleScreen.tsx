import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

type WorkSchedule = {
  id: string;
  title: string;
  time: string;
  location: string;
  status: "active" | "upcoming" | "pending";
  icon: string;
  progress?: number;
};

const mockSchedules: WorkSchedule[] = [
  {
    id: "1",
    title: "Dọn dẹp căn hộ",
    time: "08:00 - 11:00",
    location: "123 Đường Lê Lợi, P. Bến Thành, Quận 1, TP.HCM",
    status: "active",
    icon: "cleaning-services",
    progress: 65,
  },
  {
    id: "2",
    title: "Phụ hồ công trình",
    time: "13:00 - 17:00",
    location: "456 Nguyễn Trãi, Phường 8, Quận 5",
    status: "upcoming",
    icon: "construction",
  },
  {
    id: "3",
    title: "Chuyển đồ",
    time: "18:00 - 20:00",
    location: "789 CMT8, Phường 11, Quận 3",
    status: "pending",
    icon: "local-shipping",
  },
];

const daysOfWeek = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

// Generate calendar days for the month
const generateCalendarDays = () => {
  const days = [];
  // Empty cells for start of month (starting on Wednesday = 2 empty cells)
  days.push({ day: 0, hasEvent: false, isToday: false }); // Monday
  days.push({ day: 0, hasEvent: false, isToday: false }); // Tuesday

  // Days 1-30
  const eventsOnDays = [2, 4, 5, 8, 11]; // Days with events
  for (let i = 1; i <= 30; i++) {
    days.push({
      day: i,
      hasEvent: eventsOnDays.includes(i),
      isToday: i === 15,
    });
  }

  return days;
};

export default function WorkScheduleScreen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [selectedDate, setSelectedDate] = useState(5);
  const [currentMonth, setCurrentMonth] = useState("Tháng 11, 2023");

  const renderCalendarDay = (
    day: number,
    hasEvent?: boolean,
    isToday?: boolean
  ) => {
    const isSelected = day === selectedDate;

    return (
      <TouchableOpacity
        key={day}
        style={styles.calendarDay}
        onPress={() => setSelectedDate(day)}
        activeOpacity={0.7}
      >
        {isSelected ? (
          <View style={styles.selectedDayCircle}>
            <Text style={styles.selectedDayText}>{day}</Text>
          </View>
        ) : isToday ? (
          <View style={styles.todayCircle}>
            <Text style={styles.todayText}>{day}</Text>
          </View>
        ) : (
          <Text style={styles.dayText}>{day}</Text>
        )}
        {hasEvent && !isSelected && <View style={styles.eventDot} />}
        {hasEvent && isSelected && <View style={styles.eventDotSelected} />}
      </TouchableOpacity>
    );
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "active":
        return {
          bg: "rgba(16, 185, 129, 0.1)",
          text: "#10b981",
          label: "Đang thực hiện",
        };
      case "upcoming":
        return {
          bg: "#f3f4f6",
          text: "#6b7280",
          label: "Sắp tới",
        };
      case "pending":
        return {
          bg: "rgba(59, 130, 246, 0.1)",
          text: "#3b82f6",
          label: "Chờ xác nhận",
        };
      default:
        return {
          bg: "#f3f4f6",
          text: "#6b7280",
          label: "Sắp tới",
        };
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton} activeOpacity={0.7}>
          <MaterialIcons name="chevron-left" size={24} color="#6b7280" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{currentMonth}</Text>
        <TouchableOpacity style={styles.headerButton} activeOpacity={0.7}>
          <MaterialIcons name="chevron-right" size={24} color="#6b7280" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 120 },
        ]}
      >
        {/* Calendar Section */}
        <View style={styles.calendarSection}>
          {/* Days of Week */}
          <View style={styles.weekDaysRow}>
            {daysOfWeek.map((day) => (
              <View key={day} style={styles.weekDayCell}>
                <Text style={styles.weekDayText}>{day}</Text>
              </View>
            ))}
          </View>

          {/* Calendar Grid */}
          <View style={styles.calendarGrid}>
            {generateCalendarDays().map((dayData, index) => {
              if (dayData.day === 0) {
                // Empty cell
                return (
                  <View key={`empty-${index}`} style={styles.calendarDay} />
                );
              }
              return renderCalendarDay(
                dayData.day,
                dayData.hasEvent,
                dayData.isToday
              );
            })}
          </View>

          {/* Drag Indicator */}
          <View style={styles.dragIndicator} />
        </View>

        {/* Schedule List */}
        <View style={styles.scheduleSection}>
          <View style={styles.scheduleSectionHeader}>
            <Text style={styles.scheduleSectionTitle}>Lịch làm hôm nay</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>
                {mockSchedules.length} công việc
              </Text>
            </View>
          </View>

          <View style={styles.scheduleList}>
            {mockSchedules.map((schedule) => {
              const statusStyle = getStatusStyle(schedule.status);
              const isActive = schedule.status === "active";

              return (
                <TouchableOpacity
                  key={schedule.id}
                  style={[
                    styles.scheduleCard,
                    isActive && styles.scheduleCardActive,
                  ]}
                  activeOpacity={0.9}
                  onPress={() => {
                    if (schedule.status === "active") {
                      navigation.navigate("CheckOut");
                    } else if (schedule.status === "upcoming") {
                      navigation.navigate("CheckIn");
                    }
                  }}
                >
                  {isActive && <View style={styles.activeIndicator} />}

                  <View style={styles.scheduleCardContent}>
                    {/* Header */}
                    <View style={styles.scheduleCardHeader}>
                      <View
                        style={[
                          styles.statusBadge,
                          { backgroundColor: statusStyle.bg },
                        ]}
                      >
                        <Text
                          style={[
                            styles.statusBadgeText,
                            { color: statusStyle.text },
                          ]}
                        >
                          {statusStyle.label}
                        </Text>
                      </View>
                      <Text
                        style={[
                          styles.scheduleTime,
                          isActive && styles.scheduleTimeActive,
                        ]}
                      >
                        {schedule.time}
                      </Text>
                    </View>

                    {/* Body */}
                    <View style={styles.scheduleCardBody}>
                      <View
                        style={[
                          styles.scheduleIcon,
                          isActive
                            ? styles.scheduleIconActive
                            : styles.scheduleIconInactive,
                        ]}
                      >
                        <MaterialIcons
                          name={schedule.icon as any}
                          size={24}
                          color={isActive ? colors.primary : "#6b7280"}
                        />
                      </View>

                      <View style={styles.scheduleInfo}>
                        <Text style={styles.scheduleTitle}>
                          {schedule.title}
                        </Text>
                        <View style={styles.scheduleLocation}>
                          <MaterialIcons
                            name="location-on"
                            size={16}
                            color="#9ca3af"
                          />
                          <Text style={styles.scheduleLocationText}>
                            {schedule.location}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* Progress Bar for Active */}
                  {isActive && schedule.progress && (
                    <View style={styles.progressBarContainer}>
                      <View
                        style={[
                          styles.progressBarFill,
                          { width: `${schedule.progress}%` },
                        ]}
                      />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={[styles.bottomNav, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("WorkerHome")}
        >
          <MaterialIcons name="home" size={26} color="#9ca3af" />
          <Text style={styles.navItemText}>Trang chủ</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItemActive}>
          <MaterialIcons
            name="calendar-month"
            size={26}
            color={colors.primary}
          />
          <Text style={styles.navItemActiveText}>Lịch làm</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("NotificationCenter")}
        >
          <View style={styles.notificationIconContainer}>
            <MaterialIcons name="notifications" size={26} color="#9ca3af" />
            <View style={styles.notificationDot} />
          </View>
          <Text style={styles.navItemText}>Thông báo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("AccountSettings")}
        >
          <MaterialIcons name="account-circle" size={26} color="#9ca3af" />
          <Text style={styles.navItemText}>Tài khoản</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: colors.white,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e7eb",
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  scrollContent: {
    paddingTop: 8,
  },
  calendarSection: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    marginBottom: 16,
  },
  weekDaysRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  weekDayCell: {
    flex: 1,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  weekDayText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#9ca3af",
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  calendarDay: {
    width: `${100 / 7 - 1.2}%`,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  dayText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  selectedDayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  selectedDayText: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.white,
  },
  todayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  todayText: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.primary,
  },
  eventDot: {
    position: "absolute",
    bottom: 8,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#d1d5db",
  },
  eventDotSelected: {
    position: "absolute",
    bottom: 4,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.primary,
  },
  dragIndicator: {
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#e5e7eb",
    alignSelf: "center",
    marginTop: 12,
  },
  scheduleSection: {
    paddingHorizontal: 16,
  },
  scheduleSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  scheduleSectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  countBadge: {
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  countBadgeText: {
    fontSize: 12,
    fontWeight: "800",
    color: colors.primary,
  },
  scheduleList: {
    gap: 16,
  },
  scheduleCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    borderWidth: 1,
    borderColor: "transparent",
    position: "relative",
  },
  scheduleCardActive: {
    borderColor: "rgba(56, 132, 255, 0.2)",
    shadowOpacity: 0.1,
    elevation: 4,
  },
  activeIndicator: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 6,
    backgroundColor: colors.primary,
  },
  scheduleCardContent: {
    padding: 16,
    paddingLeft: 22,
  },
  scheduleCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: "800",
  },
  scheduleTime: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  scheduleTimeActive: {
    color: colors.primary,
  },
  scheduleCardBody: {
    flexDirection: "row",
    gap: 16,
  },
  scheduleIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  scheduleIconActive: {
    backgroundColor: "rgba(56, 132, 255, 0.1)",
  },
  scheduleIconInactive: {
    backgroundColor: "#f3f4f6",
  },
  scheduleInfo: {
    flex: 1,
    gap: 6,
  },
  scheduleTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
  },
  scheduleLocation: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
  },
  scheduleLocationText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#6b7280",
    lineHeight: 18,
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: "#f3f4f6",
    marginTop: 8,
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },
  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e5e7eb",
    paddingTop: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
    elevation: 8,
  },
  navItem: {
    alignItems: "center",
    gap: 4,
    width: 64,
  },
  navItemActive: {
    alignItems: "center",
    gap: 4,
    width: 64,
  },
  navItemText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#9ca3af",
  },
  navItemActiveText: {
    fontSize: 10,
    fontWeight: "800",
    color: colors.primary,
  },
  notificationIconContainer: {
    position: "relative",
  },
  notificationDot: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#ef4444",
    borderWidth: 2,
    borderColor: colors.white,
  },
});
