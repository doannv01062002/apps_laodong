import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

type Worker = {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar: string;
  icon: string;
  iconColor: string;
  isActive: boolean;
};

type HistoryWorker = {
  id: string;
  name: string;
  role: string;
  date: string;
  rating: number;
  avatar: string;
};

const activeWorkers: Worker[] = [
  {
    id: "1",
    name: "Nguyễn Văn A",
    role: "Thợ điện chuyên nghiệp",
    location: "Căn hộ 2B, Vinhomes Central Park",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBAe7eifXb-WnLXmLis1KH6ZnYp8vGJqAAwfPicJqbRCN2ipAGzV4SgKEHj0AQ_V8gpy_4DrYOnaXi8zxaGwMYhkpGZ9MVtJiymuQcGmNEt6QabSJ7cYDx5N4REwWpKzsXmTDTQEFHATgK65S78tFYrRZHtxu_i7n9iWMdzmQsiKpDik6tya7TAOKI7PLBBK3q3uECKRRqmUWcY1NtSm5kB4WuxyLHCW5JI1cX7HdcQIAjYYey4F8AZjhHQcpWFKMHb-1-oVkiqjmlb",
    icon: "bolt",
    iconColor: colors.primary,
    isActive: true,
  },
  {
    id: "2",
    name: "Trần Văn B",
    role: "Sửa ống nước",
    location: "123 Nguyễn Huệ, Quận 1",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBjnAdy-RKBVW4bFjiqTMbbXj33XiLxcjhc0qWpCcaNqGyWAR_I9IJlsc-p3A794haX520TsbD6VWLCJ50Hdyl4foIXFF8SrsQhGPNBAaQeenTu-AULG4mjFEoUu1X6zXr-un5Ek85xoxYS047bYIy0Zf6eUuMf5Ixho9KiJ9OGIL_614riuWTnUED_B5E2rsjlZVRx447MQazdkHbiE982XFBxbKDioP6e3r3e53LB44PY12bvmiV2KPzt_arqh4az2DZxlsIj3yUf",
    icon: "plumbing",
    iconColor: "#60a5fa",
    isActive: true,
  },
];

const historyWorkers: HistoryWorker[] = [
  {
    id: "1",
    name: "Phạm Thị C",
    role: "Dọn dẹp vệ sinh",
    date: "12/05/2023",
    rating: 5.0,
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC1oYywOBDxvVe-5bIj1AYYQgMIQgWgjU0Wy9SggbyTx3R3zNCdbN01IPqKF_pLdbqPDgaNCKVi8RakxwJY5r0XPGz4JpmcEPQX43Pry1Wg_j5OmLECA1mEbfTfYXTcUXptRh9GgcpZSWAQGNt12sQQ9tLRhcrJEsgZ3Pdh0PvltvHu-PAIFzKJ-qSc0D1C3RL7JxuhF9-515RaggrJ1u3gAgGWBWkIjFaMLZOk3drh_oMS6KGUYdJ-WvcxRkOljGqvQu-J0b4Lr_A7",
  },
  {
    id: "2",
    name: "Lê Văn D",
    role: "Thợ máy lạnh",
    date: "02/04/2023",
    rating: 4.0,
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDCh32XKAAFHD1V4NGuRfh29S3alUrqy6yGDoMzH4WnSODiPii1Z6YdtQCkwHwai1tebGoPhaaYgt350gqd1MlgkYHNI6uoYZrz1tDDNkS0P8gb1D8-OOTwsP1bBRHEGDaaqzhf6Z8Rhalo-3wXKLyQ_lFsyWMx3Vea95-0AApI9AWSTieCJz4MeuMh2u3mhZ2Uga5x64ekbAy5k-vdVRd-5aLy8r9znNrFzLOyQei2tbAEMKgBhR-O3HwJGLboQUQEhO4xCDakJxHM",
  },
];

export default function WorkerManagementScreen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <MaterialIcons
          key={i}
          name="star"
          size={14}
          color={i <= rating ? "#facc15" : "#d1d5db"}
        />
      );
    }
    return stars;
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Quản lý thợ</Text>
        <TouchableOpacity
          style={styles.notificationButton}
          onPress={() => navigation.navigate("NotificationCenter")}
          activeOpacity={0.7}
        >
          <MaterialIcons name="notifications" size={24} color="#6b7280" />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
      >
        {/* Active Workers Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Đang thuê</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>
                {activeWorkers.length} thợ
              </Text>
            </View>
          </View>

          <View style={styles.workerList}>
            {activeWorkers.map((worker) => (
              <View key={worker.id} style={styles.workerCard}>
                <View style={styles.activeIndicator} />

                <View style={styles.workerCardContent}>
                  {/* Worker Info */}
                  <View style={styles.workerHeader}>
                    <View style={styles.workerInfo}>
                      <View style={styles.avatarContainer}>
                        <Image
                          source={{ uri: worker.avatar }}
                          style={styles.avatar}
                        />
                        <View style={styles.iconBadge}>
                          <MaterialIcons
                            name={worker.icon as any}
                            size={16}
                            color={worker.iconColor}
                          />
                        </View>
                      </View>

                      <View style={styles.workerDetails}>
                        <Text style={styles.workerName}>{worker.name}</Text>
                        <Text style={styles.workerRole}>{worker.role}</Text>
                        <View style={styles.statusRow}>
                          <View style={styles.statusDotContainer}>
                            <View style={styles.statusDotPing} />
                            <View style={styles.statusDot} />
                          </View>
                          <Text style={styles.statusText}>ĐANG LÀM VIỆC</Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* Location */}
                  <TouchableOpacity
                    style={styles.locationRow}
                    activeOpacity={0.7}
                  >
                    <MaterialIcons
                      name="location-on"
                      size={18}
                      color={colors.primary}
                    />
                    <Text style={styles.locationText}>{worker.location}</Text>
                  </TouchableOpacity>

                  {/* Action Buttons */}
                  <View style={styles.actionButtons}>
                    <TouchableOpacity
                      style={styles.contactButton}
                      activeOpacity={0.8}
                    >
                      <MaterialIcons name="call" size={20} color="#64748b" />
                      <Text style={styles.contactButtonText}>Liên hệ</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.paymentButton}
                      activeOpacity={0.8}
                      onPress={() => navigation.navigate("VerifyPayment")}
                    >
                      <MaterialIcons
                        name="payments"
                        size={20}
                        color={colors.white}
                      />
                      <Text style={styles.paymentButtonText}>Thanh toán</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.chatButton}
                      activeOpacity={0.8}
                    >
                      <MaterialIcons name="chat" size={20} color="#64748b" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* History Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Lịch sử thuê thợ</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.viewAllText}>Xem tất cả</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.historyList}>
            {historyWorkers.map((worker) => (
              <View key={worker.id} style={styles.historyCard}>
                <Image
                  source={{ uri: worker.avatar }}
                  style={styles.historyAvatar}
                />

                <View style={styles.historyInfo}>
                  <View style={styles.historyHeader}>
                    <Text style={styles.historyName}>{worker.name}</Text>
                    <Text style={styles.historyDate}>{worker.date}</Text>
                  </View>

                  <Text style={styles.historyRole}>{worker.role}</Text>

                  <View style={styles.ratingRow}>
                    {renderStars(worker.rating)}
                    <Text style={styles.ratingText}>
                      {worker.rating.toFixed(1)}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.rehireButton}
                  activeOpacity={0.8}
                >
                  <Text style={styles.rehireButtonText}>Thuê lại</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={[styles.bottomNav, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("HirerHome")}
          activeOpacity={0.7}
        >
          <MaterialIcons name="home" size={24} color="#9ca3af" />
          <Text style={styles.navItemText}>Trang chủ</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItemActive} activeOpacity={0.7}>
          <View style={styles.navIconContainer}>
            <MaterialCommunityIcons
              name="account-hard-hat"
              size={24}
              color={colors.primary}
            />
            <View style={styles.navDot} />
          </View>
          <Text style={styles.navItemActiveText}>Quản lý</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("ChatList")}
          activeOpacity={0.7}
        >
          <MaterialIcons name="chat-bubble-outline" size={24} color="#9ca3af" />
          <Text style={styles.navItemText}>Tin nhắn</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("AccountSettings")}
          activeOpacity={0.7}
        >
          <MaterialIcons name="person" size={24} color="#9ca3af" />
          <Text style={styles.navItemText}>Cá nhân</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6f8",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(226, 232, 240, 0.5)",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#101318",
  },
  notificationButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    position: "relative",
  },
  notificationDot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ef4444",
    borderWidth: 2,
    borderColor: colors.white,
  },
  scrollContent: {
    padding: 16,
    gap: 24,
  },
  section: {
    gap: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1e293b",
  },
  countBadge: {
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 12,
  },
  countBadgeText: {
    fontSize: 12,
    fontWeight: "800",
    color: colors.primary,
  },
  workerList: {
    gap: 16,
  },
  workerCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    borderWidth: 1,
    borderColor: "transparent",
    position: "relative",
    overflow: "hidden",
  },
  activeIndicator: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: "#10b981",
  },
  workerCardContent: {
    paddingLeft: 8,
    gap: 12,
  },
  workerHeader: {
    marginBottom: 4,
  },
  workerInfo: {
    flexDirection: "row",
    gap: 12,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: colors.white,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  iconBadge: {
    position: "absolute",
    bottom: -4,
    right: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  workerDetails: {
    flex: 1,
    gap: 2,
  },
  workerName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
  },
  workerRole: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6b7280",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
  },
  statusDotContainer: {
    position: "relative",
    width: 8,
    height: 8,
  },
  statusDotPing: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#10b981",
    opacity: 0.75,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#10b981",
  },
  statusText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#10b981",
    letterSpacing: 0.5,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  locationText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 8,
  },
  contactButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  contactButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#64748b",
  },
  paymentButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    shadowColor: colors.primary,
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  paymentButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.white,
  },
  chatButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f1f5f9",
    borderRadius: 12,
  },
  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
  },
  historyList: {
    gap: 12,
  },
  historyCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  historyAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  historyInfo: {
    flex: 1,
    gap: 4,
  },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  historyName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#101318",
  },
  historyDate: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9ca3af",
  },
  historyRole: {
    fontSize: 12,
    color: "#6b7280",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#64748b",
    marginLeft: 4,
  },
  rehireButton: {
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  rehireButtonText: {
    fontSize: 12,
    fontWeight: "800",
    color: colors.primary,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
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
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 8,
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
  navIconContainer: {
    position: "relative",
  },
  navDot: {
    position: "absolute",
    top: -2,
    right: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  navItemText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#9ca3af",
  },
  navItemActiveText: {
    fontSize: 10,
    fontWeight: "800",
    color: colors.primary,
  },
});
