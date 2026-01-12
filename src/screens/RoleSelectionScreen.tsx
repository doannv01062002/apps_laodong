import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export type UserRole = "worker" | "hirer";

export default function RoleSelectionScreen() {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [role, setRole] = useState<UserRole | null>(null);

  const selectRole = (next: UserRole) => {
    setRole(next);
    // TODO: Persist role choice
    if (next === "worker") {
      navigation.replace("WorkerHome");
    } else if (next === "hirer") {
      navigation.replace("HirerHome");
    }
  };

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      {/* Decorative ambient blobs */}
      <View style={styles.ambientTop} />
      <View style={styles.ambientBottom} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoBadge}>
            <MaterialCommunityIcons
              name="hammer-wrench"
              size={20}
              color={colors.primary}
            />
          </View>
          <View style={styles.langToggle}>
            <View style={styles.langBadge}>
              <Text style={styles.langBadgeText}>VN</Text>
            </View>
            <Text style={styles.langText}>EN</Text>
          </View>
        </View>

        {/* Headline */}
        <View style={styles.headline}>
          <Text style={styles.title}>
            Bạn muốn làm gì{"\n"}
            <Text style={styles.titleAccent}>hôm nay?</Text>
          </Text>
          <Text style={styles.subTitle}>Chọn vai trò để bắt đầu kết nối.</Text>
        </View>

        {/* Cards */}
        <View style={styles.cards}>
          {/* Worker */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => selectRole("worker")}
          >
            <View
              style={[styles.card, role === "worker" && styles.cardSelected]}
            >
              <ImageBackground
                source={{
                  uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXEIpBwzfbz7tTVU5oQFEzVwFFeH7jRnE2j8cM8Uc2APItp-BEBG-gAxgvsqZet0u3ZCTiT4FxgNOZOCJljDlNOjjrSXuG_acg5KaD_LKZDllmQFs29PoprDHAwRx1r9JycYcybL_DmRpPYDpn8xGm6yXckh-FnXKhPWdm0CkgudKo9UXx8sTa0oVmC0_4egfLzdqkLlJjBwetEZ_uEjDM6JMIv61nV8r_Az0WCvJ5ksDAZOVU2ufVsoU47k8O5WDk4G-McRJkT-4C",
                }}
                style={styles.cardImage}
                imageStyle={styles.cardImageInner}
              >
                <View style={styles.imageGradient} />
                <View style={styles.cardImageRow}>
                  <View
                    style={[
                      styles.iconBadge,
                      { backgroundColor: colors.primary },
                    ]}
                  >
                    <MaterialCommunityIcons
                      name="account-hard-hat"
                      size={20}
                      color={colors.white}
                    />
                  </View>
                  <Text style={styles.cardImageLabel}>Thợ / Lao động</Text>
                </View>
              </ImageBackground>
              <View style={styles.cardBody}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>Tôi muốn tìm việc</Text>
                  <Text style={styles.cardDesc}>
                    Dành cho thợ lành nghề, lao động phổ thông tìm việc nhanh.
                  </Text>
                </View>
                <View style={styles.arrowBadge}>
                  <MaterialCommunityIcons
                    name="arrow-right"
                    size={18}
                    color={role === "worker" ? colors.primary : "#374151"}
                  />
                </View>
              </View>
            </View>
          </TouchableOpacity>

          {/* Hirer */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => selectRole("hirer")}
          >
            <View
              style={[styles.card, role === "hirer" && styles.cardSelected]}
            >
              <ImageBackground
                source={{
                  uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIBIFn3QZRUwWDvWd3tKHP6kJzg8qtedRy5D2dW4aLHnKZ0Sgzaj1BJXBfttinD0MBn6r1fiHBmN-Ym5JqFPXkFlxIsV9c56wHBFZg3BVdp18t1gumJP0NI6lxls67CE8l9rSgCx1JdlJG9XJuUHAGvlKAjAqEaTRrD7Latov5lw-5MVJ2CXTp977_gfSUsCepHK1JVHidMQkEGWAmWtiaUlWW3bhR4m1XTolgE8C92bSKJ1pY_Cm6qiKgsRtwRawbZf0qNl99d-e0",
                }}
                style={styles.cardImage}
                imageStyle={styles.cardImageInner}
              >
                <View style={styles.imageGradient} />
                <View style={styles.cardImageRow}>
                  <View
                    style={[styles.iconBadge, { backgroundColor: "#6366f1" }]}
                  >
                    <MaterialCommunityIcons
                      name="home-variant"
                      size={20}
                      color={colors.white}
                    />
                  </View>
                  <Text style={styles.cardImageLabel}>Chủ nhà / Nhà thầu</Text>
                </View>
              </ImageBackground>
              <View style={styles.cardBody}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>Tôi muốn thuê người</Text>
                  <Text style={styles.cardDesc}>
                    Đăng tin tuyển dụng thợ, tìm kiếm đội thi công uy tín.
                  </Text>
                </View>
                <View style={styles.arrowBadge}>
                  <MaterialCommunityIcons
                    name="arrow-right"
                    size={18}
                    color={role === "hirer" ? colors.primary : "#374151"}
                  />
                </View>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Footer link */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Đã có tài khoản? <Text style={styles.footerLink}>Đăng nhập</Text>
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  ambientTop: {
    position: "absolute",
    top: -80,
    right: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.primary,
    opacity: 0.05,
  },
  ambientBottom: {
    position: "absolute",
    bottom: -64,
    left: -64,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.blue300,
    opacity: 0.06,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? 12 : 20,
  },
  logoBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  langToggle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#F3F4F6",
    borderRadius: 999,
    paddingVertical: 4,
    paddingRight: 12,
    paddingLeft: 4,
  },
  langBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  langBadgeText: {
    fontSize: 10,
    fontWeight: "800",
    color: colors.primary,
  },
  langText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#6B7280",
  },
  headline: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#0f172a",
    lineHeight: 36,
  },
  titleAccent: {
    color: colors.primary,
    fontWeight: "900",
  },
  subTitle: {
    marginTop: 8,
    fontSize: 16,
    color: "#64748b",
    fontWeight: "600",
  },
  cards: {
    paddingHorizontal: 20,
    gap: 16,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: colors.white,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardSelected: {
    borderColor: colors.primary,
  },
  cardImage: {
    width: "100%",
    height: 144,
    backgroundColor: "#F3F4F6",
  },
  cardImageInner: {
    opacity: 0.9,
  },
  imageGradient: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 72,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  cardImageRow: {
    position: "absolute",
    left: 16,
    bottom: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  cardImageLabel: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  cardBody: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0f172a",
  },
  cardDesc: {
    marginTop: 4,
    fontSize: 13,
    color: "#6b7280",
    fontWeight: "600",
  },
  arrowBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F9FAFB",
    alignItems: "center",
    justifyContent: "center",
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    alignItems: "center",
  },
  footerText: {
    fontSize: 13,
    color: "#6b7280",
  },
  footerLink: {
    color: colors.primary,
    fontWeight: "800",
  },
});
