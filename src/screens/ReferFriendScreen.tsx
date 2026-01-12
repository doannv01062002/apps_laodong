import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Clipboard,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";

type ReferredFriend = {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  reward: string;
  status: "received" | "pending";
};

const referredFriends: ReferredFriend[] = [
  {
    id: "1",
    name: "Nguyễn Văn A",
    phone: "0912 *** 789",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDwvRSTaUDSgSR22b6ZFm9oeeNhr8VN92Z69feTZZ4e8Qqy1fITax49XaVgZwIVQDozSHpsVj2gESeZidqIPDr-FaA8PbHmYaW2Mf9KyygZgZs-X6aOuCnNDe4LVxC44JkFEF76NKV_4v90NFgGs2I9178vSJTAXSGyxeGv3vAJhuVYFDDw0Sk5PZ9yZgJjOMUVfiamES0a5Xqud4JV3l-vXtWQ8mgRroKyoEfWb74HAxEMUGENXttm6HPjgDZaOO-htsDZRfyAvWHM",
    reward: "+50k",
    status: "received",
  },
  {
    id: "2",
    name: "Trần Thị B",
    phone: "0987 *** 123",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB99r7tCOZAlDJdniOA_RLG30lZnQ5QhyFEXeJW_16YYa0wOiGy9rnBE8SfnEXVaXDeatCyQennN4PfhelvQEEI4MUCFxbnTDL5ElEWNW_bxdsLGVzTPjw6L5PnXqJybqqyP7XMh-sandWGiTHThsPW4xcqH8TWY0ZuithWe01Q2GiA1jZ8Kgy4GQ7_e5w0FeyKxwDaC7262foQBFnROL1UQ613F0LytuSol_jtvpFvKHoN6lCw8GYPacvtgbchUcTl_799NTFrmV14",
    reward: "+50k",
    status: "received",
  },
  {
    id: "3",
    name: "Lê Văn C",
    phone: "0345 *** 555",
    reward: "Chờ việc",
    status: "pending",
  },
  {
    id: "4",
    name: "Phạm Văn D",
    phone: "0909 *** 999",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuASv5Kxb2ONT-ecSnFl2KygdJ4hvUHV0ppi-925mIaCZxg3XTCFSPWdR_4QMRQ-HifAhd3txTCJVrhP47wwc-K8CIwi8VQi_pdTZNIW2iKclFY-kQegzgmnPBC8_H8mSWTLEJJ5VC3Vw5BF1aPWiNMKzE69WgNx8uOgeb1OM8P-9ngq7Bm5R8pPrXKCHk_c5Hz0PGJR5JDsEwv2sIkU5vXXcYOLJXbCpi7ataTsOzW1X6QyMFFsApj8GZ8LcIUhdtVceACDcaqazZBQ",
    reward: "+50k",
    status: "received",
  },
];

export default function ReferFriendScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [referralCode] = useState("NAMNV88");

  const handleCopyCode = () => {
    Clipboard.setString(referralCode);
    Alert.alert("Đã sao chép", "Mã giới thiệu đã được sao chép vào clipboard");
  };

  const handleShare = (platform: string) => {
    console.log(`Sharing to ${platform}`);
    // Share logic here
  };

  const totalReward =
    referredFriends.filter((f) => f.status === "received").length * 50;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Giới thiệu bạn bè</Text>
        <View style={styles.headerButton} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 16 },
        ]}
      >
        {/* Hero Banner */}
        <View style={styles.heroBanner}>
          <LinearGradient
            colors={["#4299f0", "#6CD3F5"]}
            style={styles.bannerGradient}
          >
            {/* Decorative circles */}
            <View style={styles.decorativeCircle1} />
            <View style={styles.decorativeCircle2} />

            <View style={styles.bannerContent}>
              <Image
                source={{
                  uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3-9lF6U84bUa2Iw115_Fs_xaVjasw9k4n0yiESFDVlTyN7nf8_LY_Wgwlz19CYhhA8D8KPOksfysazx-Xy0ntucaP3Iy_kWomqE4P5-HoiQ6U38Qt1s6eg3mdTqns6J8fAiP9aG6K4oXwMnRLFNP_w9jp-1k9MyPRS6OOxLPjC_dTTLrGQbleCn0_jEdZ3ImBrjcAx9PK2KVxIuj7KWXnF1MFMq-74tI7xiSBrg_SVPjwP6myJYEdOFpxV3wsMZU1L0el8-W9bRtQ",
                }}
                style={styles.giftImage}
                resizeMode="contain"
              />
              <Text style={styles.bannerTitle}>
                Mời bạn mới{"\n"}Nhận quà tới{" "}
                <Text style={styles.rewardAmount}>50k</Text>
              </Text>
              <Text style={styles.bannerDescription}>
                Nhận thưởng ngay khi bạn bè tìm được việc làm đầu tiên thành
                công.
              </Text>
            </View>
          </LinearGradient>
        </View>

        {/* Referral Code Section */}
        <View style={styles.codeSection}>
          <View style={styles.codeCard}>
            <Text style={styles.codeLabel}>MÃ GIỚI THIỆU CỦA BẠN</Text>

            {/* Code Display */}
            <View style={styles.codeDisplay}>
              <Text style={styles.codeText}>{referralCode}</Text>
            </View>

            {/* Copy Button */}
            <TouchableOpacity
              style={styles.copyButton}
              onPress={handleCopyCode}
              activeOpacity={0.9}
            >
              <MaterialIcons
                name="content-copy"
                size={20}
                color={colors.white}
              />
              <Text style={styles.copyButtonText}>Sao chép mã</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Social Share Section */}
        <View style={styles.shareSection}>
          <Text style={styles.shareHint}>Hoặc chia sẻ nhanh qua</Text>

          <View style={styles.socialButtons}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => handleShare("zalo")}
              activeOpacity={0.8}
            >
              <View style={[styles.socialIcon, { backgroundColor: "#0068FF" }]}>
                <MaterialIcons
                  name="chat-bubble"
                  size={24}
                  color={colors.white}
                />
              </View>
              <Text style={styles.socialLabel}>Zalo</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => handleShare("facebook")}
              activeOpacity={0.8}
            >
              <View style={[styles.socialIcon, { backgroundColor: "#1877F2" }]}>
                <MaterialIcons name="public" size={24} color={colors.white} />
              </View>
              <Text style={styles.socialLabel}>Facebook</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => handleShare("messenger")}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={["#0099FF", "#A033FF"]}
                style={styles.socialIcon}
              >
                <MaterialIcons name="forum" size={24} color={colors.white} />
              </LinearGradient>
              <Text style={styles.socialLabel}>Messenger</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => handleShare("other")}
              activeOpacity={0.8}
            >
              <View style={[styles.socialIcon, { backgroundColor: "#f1f5f9" }]}>
                <MaterialIcons name="ios-share" size={24} color="#64748b" />
              </View>
              <Text style={styles.socialLabel}>Khác</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Referred Friends List */}
        <View style={styles.listSection}>
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>Danh sách đã mời</Text>
            <View style={styles.totalBadge}>
              <Text style={styles.totalBadgeText}>Tổng: {totalReward}k</Text>
            </View>
          </View>

          <View style={styles.friendsList}>
            {referredFriends.map((friend) => (
              <View key={friend.id} style={styles.friendItem}>
                <View style={styles.friendInfo}>
                  {friend.avatar ? (
                    <Image
                      source={{ uri: friend.avatar }}
                      style={styles.friendAvatar}
                    />
                  ) : (
                    <View style={styles.friendAvatarPlaceholder}>
                      <MaterialIcons name="person" size={18} color="#9ca3af" />
                    </View>
                  )}
                  <View style={styles.friendDetails}>
                    <Text style={styles.friendName}>{friend.name}</Text>
                    <Text style={styles.friendPhone}>{friend.phone}</Text>
                  </View>
                </View>

                <View style={styles.friendReward}>
                  <Text
                    style={[
                      styles.rewardText,
                      friend.status === "received"
                        ? styles.rewardTextReceived
                        : styles.rewardTextPending,
                    ]}
                  >
                    {friend.reward}
                  </Text>
                  <View
                    style={[
                      styles.statusBadge,
                      friend.status === "received"
                        ? styles.statusBadgeReceived
                        : styles.statusBadgePending,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        friend.status === "received"
                          ? styles.statusTextReceived
                          : styles.statusTextPending,
                      ]}
                    >
                      {friend.status === "received" ? "Đã nhận" : "Đang xử lý"}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.viewAllButton} activeOpacity={0.7}>
            <Text style={styles.viewAllText}>Xem tất cả lịch sử</Text>
            <MaterialIcons name="chevron-right" size={14} color="#4299f0" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7f8",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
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
    color: "#0f172a",
  },
  scrollContent: {
    padding: 16,
    gap: 16,
  },
  heroBanner: {
    overflow: "hidden",
    borderRadius: 16,
    shadowColor: "#4299f0",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  bannerGradient: {
    position: "relative",
    overflow: "hidden",
  },
  decorativeCircle1: {
    position: "absolute",
    top: -32,
    right: -32,
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  decorativeCircle2: {
    position: "absolute",
    bottom: -32,
    left: -32,
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  bannerContent: {
    alignItems: "center",
    padding: 24,
    zIndex: 10,
  },
  giftImage: {
    width: "100%",
    height: 128,
    marginBottom: 16,
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.white,
    textAlign: "center",
    lineHeight: 32,
    marginBottom: 8,
  },
  rewardAmount: {
    color: "#FFD166",
    fontWeight: "900",
  },
  bannerDescription: {
    fontSize: 14,
    fontWeight: "500",
    color: "rgba(255, 255, 255, 0.9)",
    textAlign: "center",
    lineHeight: 20,
    maxWidth: 280,
  },
  codeSection: {
    marginTop: 8,
  },
  codeCard: {
    backgroundColor: colors.white,
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  codeLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748b",
    letterSpacing: 1,
    marginBottom: 16,
  },
  codeDisplay: {
    width: "100%",
    height: 64,
    borderRadius: 12,
    backgroundColor: "rgba(66, 153, 240, 0.05)",
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "rgba(66, 153, 240, 0.4)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  codeText: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0f172a",
    letterSpacing: 4,
    fontFamily: "monospace",
  },
  copyButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    width: "100%",
    height: 48,
    backgroundColor: "#4299f0",
    borderRadius: 12,
    shadowColor: "#4299f0",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  copyButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.white,
  },
  shareSection: {
    paddingVertical: 16,
  },
  shareHint: {
    fontSize: 12,
    fontWeight: "600",
    color: "#64748b",
    textAlign: "center",
    marginBottom: 16,
  },
  socialButtons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 24,
  },
  socialButton: {
    alignItems: "center",
    gap: 8,
  },
  socialIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  socialLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#64748b",
  },
  divider: {
    height: 8,
    backgroundColor: "#f6f7f8",
    marginVertical: 8,
  },
  listSection: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -4 },
    elevation: 2,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
  },
  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0f172a",
  },
  totalBadge: {
    backgroundColor: "rgba(66, 153, 240, 0.1)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(66, 153, 240, 0.2)",
  },
  totalBadgeText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#4299f0",
  },
  friendsList: {
    gap: 16,
  },
  friendItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "transparent",
  },
  friendInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  friendAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  friendAvatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e2e8f0",
    alignItems: "center",
    justifyContent: "center",
  },
  friendDetails: {
    flex: 1,
    gap: 2,
  },
  friendName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0f172a",
  },
  friendPhone: {
    fontSize: 12,
    color: "#64748b",
  },
  friendReward: {
    alignItems: "flex-end",
    gap: 4,
  },
  rewardText: {
    fontSize: 14,
    fontWeight: "800",
  },
  rewardTextReceived: {
    color: "#10b981",
  },
  rewardTextPending: {
    color: "#F79724",
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusBadgeReceived: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
  },
  statusBadgePending: {
    backgroundColor: "rgba(247, 151, 36, 0.1)",
  },
  statusText: {
    fontSize: 10,
    fontWeight: "600",
  },
  statusTextReceived: {
    color: "#10b981",
  },
  statusTextPending: {
    color: "#F79724",
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingVertical: 16,
    marginTop: 8,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4299f0",
  },
});
