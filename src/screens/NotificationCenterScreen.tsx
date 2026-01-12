import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

type NotificationType =
  | "payment"
  | "job"
  | "reminder"
  | "system"
  | "job_request";

type Notification = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
  isUnread: boolean;
  actions?: { label: string; primary?: boolean }[];
};

const mockNotifications: Notification[] = [
  {
    id: "0",
    type: "job_request",
    title: "Người thuê đã chấp nhận đơn yêu cầu của bạn",
    message: "Vui lòng bấm xác nhận hoặc từ chối để tiếp tục.",
    time: "Vừa xong",
    isUnread: true,
    actions: [{ label: "Từ chối" }, { label: "Xác nhận", primary: true }],
  },
  {
    id: "1",
    type: "payment",
    title: "Tiền đã về ví",
    message: "Bạn vừa nhận được 500.000đ từ công việc dọn dẹp nhà tại Quận 3.",
    time: "Vừa xong",
    isUnread: true,
  },
  {
    id: "2",
    type: "job",
    title: "Bạn có 1 ứng viên mới",
    message: "Nguyễn Văn A đã ứng tuyển vào vị trí Thợ điện của bạn.",
    time: "15 phút trước",
    isUnread: true,
    actions: [{ label: "Xem hồ sơ", primary: true }, { label: "Nhắn tin" }],
  },
  {
    id: "3",
    type: "reminder",
    title: "Nhắc nhở: Lịch làm việc",
    message: "Bạn có lịch làm lúc 8h sáng mai tại Chung cư VinHomes, Quận 1.",
    time: "2 giờ trước",
    isUnread: false,
  },
  {
    id: "4",
    type: "system",
    title: "Cập nhật chính sách",
    message:
      "Chúng tôi vừa cập nhật chính sách bảo mật và điều khoản sử dụng. Vui lòng xem qua.",
    time: "Hôm qua",
    isUnread: false,
  },
];

const getNotificationIcon = (type: NotificationType) => {
  switch (type) {
    case "payment":
      return {
        name: "account-balance-wallet",
        color: "#10b981",
        bg: "rgba(16, 185, 129, 0.1)",
      };
    case "job":
      return {
        name: "person-add",
        color: colors.primary,
        bg: "rgba(56, 132, 255, 0.1)",
      };
    case "reminder":
      return { name: "alarm", color: "#f97316", bg: "rgba(249, 115, 22, 0.1)" };
    case "system":
      return { name: "security", color: "#6b7280", bg: "#f3f4f6" };
    case "job_request":
      return {
        name: "check-circle",
        color: "#10b981",
        bg: "rgba(16, 185, 129, 0.1)",
      };
  }
};

export default function NotificationCenterScreen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [filter, setFilter] = useState<"all" | "job" | "payment" | "news">(
    "all"
  );

  const unreadCount = mockNotifications.filter((n) => n.isUnread).length;

  const handleActionPress = (notifId: string, actionLabel: string) => {
    if (notifId === "0" && actionLabel === "Xác nhận") {
      // Navigate to JobLocation screen
      navigation.navigate("JobLocation");
    } else if (notifId === "0" && actionLabel === "Từ chối") {
      // Handle reject action
      console.log("Job rejected");
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <MaterialIcons name="arrow-back" size={24} color="#101318" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Trung tâm Thông báo</Text>
        <TouchableOpacity style={styles.headerButton} activeOpacity={0.7}>
          <MaterialIcons name="checklist" size={24} color="#101318" />
        </TouchableOpacity>
      </View>

      {/* Filter Chips */}
      <View style={styles.filterContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          <TouchableOpacity
            style={[
              styles.filterChip,
              filter === "all" && styles.filterChipActive,
            ]}
            onPress={() => setFilter("all")}
            activeOpacity={0.8}
          >
            <MaterialIcons
              name="tune"
              size={18}
              color={filter === "all" ? colors.white : "#6b7280"}
            />
            <Text
              style={[
                styles.filterText,
                filter === "all" && styles.filterTextActive,
              ]}
            >
              Tất cả
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterChip,
              filter === "job" && styles.filterChipActive,
            ]}
            onPress={() => setFilter("job")}
            activeOpacity={0.8}
          >
            <MaterialIcons
              name="work"
              size={18}
              color={filter === "job" ? colors.white : "#6b7280"}
            />
            <Text
              style={[
                styles.filterText,
                filter === "job" && styles.filterTextActive,
              ]}
            >
              Việc làm
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterChip,
              filter === "payment" && styles.filterChipActive,
            ]}
            onPress={() => setFilter("payment")}
            activeOpacity={0.8}
          >
            <MaterialIcons
              name="payments"
              size={18}
              color={filter === "payment" ? colors.white : "#6b7280"}
            />
            <Text
              style={[
                styles.filterText,
                filter === "payment" && styles.filterTextActive,
              ]}
            >
              Thanh toán
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterChip,
              filter === "news" && styles.filterChipActive,
            ]}
            onPress={() => setFilter("news")}
            activeOpacity={0.8}
          >
            <MaterialIcons
              name="campaign"
              size={18}
              color={filter === "news" ? colors.white : "#6b7280"}
            />
            <Text
              style={[
                styles.filterText,
                filter === "news" && styles.filterTextActive,
              ]}
            >
              Tin tức
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Notifications List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
      >
        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>MỚI NHẤT</Text>
          {unreadCount > 0 && (
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.markReadText}>Đánh dấu đã đọc</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Notification Items */}
        {mockNotifications.slice(0, 2).map((notif) => {
          const iconConfig = getNotificationIcon(notif.type);
          return (
            <TouchableOpacity
              key={notif.id}
              style={[
                styles.notificationItem,
                notif.isUnread && styles.notificationItemUnread,
              ]}
              activeOpacity={0.9}
            >
              {notif.isUnread && <View style={styles.unreadDot} />}

              <View
                style={[styles.notifIcon, { backgroundColor: iconConfig.bg }]}
              >
                <MaterialIcons
                  name={iconConfig.name as any}
                  size={24}
                  color={iconConfig.color}
                />
              </View>

              <View style={styles.notifContent}>
                <Text style={styles.notifTitle}>{notif.title}</Text>
                <Text style={styles.notifMessage}>{notif.message}</Text>
                {notif.actions && (
                  <View style={styles.notifActions}>
                    {notif.actions.map((action, idx) => (
                      <TouchableOpacity
                        key={idx}
                        style={[
                          styles.actionButton,
                          action.primary && styles.actionButtonPrimary,
                        ]}
                        activeOpacity={0.7}
                        onPress={() =>
                          handleActionPress(notif.id, action.label)
                        }
                      >
                        <Text
                          style={[
                            styles.actionText,
                            action.primary && styles.actionTextPrimary,
                          ]}
                        >
                          {action.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
                <Text
                  style={[
                    styles.notifTime,
                    notif.isUnread && styles.notifTimeUnread,
                  ]}
                >
                  {notif.time}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Previous Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>TRƯỚC ĐÓ</Text>
        </View>

        {mockNotifications.slice(2).map((notif) => {
          const iconConfig = getNotificationIcon(notif.type);
          return (
            <TouchableOpacity
              key={notif.id}
              style={styles.notificationItem}
              activeOpacity={0.9}
            >
              <View
                style={[styles.notifIcon, { backgroundColor: iconConfig.bg }]}
              >
                <MaterialIcons
                  name={iconConfig.name as any}
                  size={24}
                  color={iconConfig.color}
                />
              </View>

              <View style={styles.notifContent}>
                <Text style={styles.notifTitle}>{notif.title}</Text>
                <Text style={styles.notifMessage}>{notif.message}</Text>
                <Text style={styles.notifTime}>{notif.time}</Text>
              </View>

              <MaterialIcons name="chevron-right" size={20} color="#d1d5db" />
            </TouchableOpacity>
          );
        })}

        {/* End Message */}
        <View style={styles.endMessage}>
          <MaterialIcons name="check-circle" size={16} color="#9ca3af" />
          <Text style={styles.endText}>Bạn đã xem hết thông báo</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fc",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "rgba(255,255,255,0.8)",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(229,231,235,0.5)",
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#101318",
  },
  filterContainer: {
    backgroundColor: "#f8f9fc",
    paddingTop: 16,
    paddingBottom: 8,
  },
  filterScroll: {
    paddingHorizontal: 16,
    gap: 12,
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  filterText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6b7280",
  },
  filterTextActive: {
    color: colors.white,
    fontWeight: "800",
  },
  scrollContent: {
    padding: 16,
    gap: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: "800",
    color: "#9ca3af",
    letterSpacing: 1,
  },
  markReadText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.primary,
  },
  notificationItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    position: "relative",
  },
  notificationItemUnread: {
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  unreadDot: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.6,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
    elevation: 4,
  },
  notifIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  notifContent: {
    flex: 1,
    gap: 4,
    paddingRight: 20,
  },
  notifTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
  },
  notifMessage: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6b7280",
    lineHeight: 20,
  },
  notifActions: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },
  actionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#f3f4f6",
  },
  actionButtonPrimary: {
    backgroundColor: "rgba(56, 132, 255, 0.1)",
  },
  actionText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#6b7280",
  },
  actionTextPrimary: {
    color: colors.primary,
  },
  notifTime: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9ca3af",
    marginTop: 4,
  },
  notifTimeUnread: {
    color: colors.primary,
  },
  endMessage: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingVertical: 32,
  },
  endText: {
    fontSize: 12,
    color: "#9ca3af",
  },
});
