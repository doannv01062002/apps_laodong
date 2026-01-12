import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
  Dimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get("window");

export default function JobLocationScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Map Background */}
      <ImageBackground
        source={{
          uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDVbv0XhCrigRX3JKk9psn6_usTlXqFRVt56kQD9QvC-T6xbs_VPkzNUMm5jR94Z-4PyILrLe8WO7DVDe2_Uk5rZN7q__OVRcBp7yxV535mjfAst1Syu3VM5pyiqnNMDFrU1uiJ4fxJI6t-eiOdkE17uGySiIYGfbm6C6wX2D0y22TbhOuk5pS1svhtt8kb6pF6t7FqTjofxL6yKIvRvCobo4mND_O3p1NsKhYkYk6AcgOUzIC1kNsEUfvk1OeLodHyGrnmxiihNk5",
        }}
        style={styles.mapBackground}
        resizeMode="cover"
      >
        {/* Top Gradient Overlay */}
        <LinearGradient
          colors={["rgba(0,0,0,0.6)", "transparent"]}
          style={styles.topGradient}
        />

        {/* Destination Marker */}
        <View style={styles.destinationMarker}>
          <View style={styles.markerLabel}>
            <View style={styles.markerDot} />
            <Text style={styles.markerText}>Nhà bà Lan</Text>
          </View>
          <MaterialIcons name="location-on" size={40} color="#ef4444" />
        </View>

        {/* Worker Marker (Moving) */}
        <View style={styles.workerMarker}>
          <View style={styles.pulseOuter} />
          <View style={styles.pulseInner} />
          <View style={styles.workerIcon}>
            <MaterialIcons name="two-wheeler" size={20} color={colors.white} />
          </View>
        </View>
      </ImageBackground>

      {/* Header Overlay */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <MaterialIcons name="arrow-back-ios" size={20} color="#101318" />
        </TouchableOpacity>

        <View style={styles.statusPill}>
          <View style={styles.statusDotContainer}>
            <View style={styles.statusDotPing} />
            <View style={styles.statusDot} />
          </View>
          <Text style={styles.statusText}>Đang di chuyển</Text>
        </View>

        <TouchableOpacity style={styles.headerButton} activeOpacity={0.8}>
          <MaterialIcons name="support-agent" size={24} color="#101318" />
        </TouchableOpacity>
      </View>

      {/* Map Controls */}
      <View style={styles.mapControls}>
        <TouchableOpacity style={styles.mapControlButton} activeOpacity={0.8}>
          <MaterialIcons name="layers" size={24} color="#6b7280" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.mapControlButtonActive}
          activeOpacity={0.8}
        >
          <MaterialIcons name="my-location" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Bottom Sheet */}
      <View style={[styles.bottomSheet, { paddingBottom: insets.bottom + 16 }]}>
        {/* Drag Handle */}
        <View style={styles.dragHandle} />

        <View style={styles.sheetContent}>
          {/* Job Header */}
          <View style={styles.jobHeader}>
            <View style={styles.jobHeaderLeft}>
              <View style={styles.jobBadges}>
                <View style={styles.newJobBadge}>
                  <Text style={styles.newJobText}>VIỆC MỚI</Text>
                </View>
                <Text style={styles.jobId}>#JD-8821</Text>
              </View>
              <Text style={styles.jobTitle}>Dọn dẹp nhà cửa - 2 giờ</Text>
            </View>
            <View style={styles.distanceBadge}>
              <Text style={styles.distanceText}>2.4 km</Text>
              <Text style={styles.distanceSubtext}>khoảng 8 phút</Text>
            </View>
          </View>

          {/* Customer Card */}
          <View style={styles.customerCard}>
            <View style={styles.customerInfo}>
              <View style={styles.customerAvatarContainer}>
                <Image
                  source={{
                    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrUlG_87CTSmrs5eF82AWuIQeKDKDtlymyBgD-u9IEX1fGBWnCb-nIWV3KFZzSkJqIvN0yM-YyWT8JtLfo_pFVcS5188HnMvXFqCGjV3myJNN4y_hMwxvn6HxYIy-fcsjtK2U8zFXNjVrWOC4grpOegC7bYjdlB1_z1SG4xzkS4CB7Rt2OXJsH3-JvwEXIW7NfsH3nRBQBLS2eWXnsfgWD_NhV5_B897KVj3DDBs46ksbqN3qQrk4yzF82vDF3muxXvBHw_Uks1yjk",
                  }}
                  style={styles.customerAvatar}
                />
                <View style={styles.starBadge}>
                  <MaterialIcons name="star" size={14} color={colors.white} />
                </View>
              </View>
              <View>
                <Text style={styles.customerName}>Chị Lan</Text>
                <Text style={styles.customerType}>Khách hàng VIP</Text>
              </View>
            </View>
            <View style={styles.customerActions}>
              <TouchableOpacity style={styles.chatButton} activeOpacity={0.8}>
                <MaterialIcons name="chat-bubble" size={20} color="#6b7280" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.callButton} activeOpacity={0.8}>
                <MaterialIcons name="call" size={20} color="#10b981" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Address */}
          <View style={styles.addressRow}>
            <MaterialIcons
              name="near-me"
              size={20}
              color="#9ca3af"
              style={styles.addressIcon}
            />
            <View style={styles.addressContent}>
              <Text style={styles.addressTitle}>123 Đường Nguyễn Huệ</Text>
              <Text style={styles.addressSubtitle}>
                Phường Bến Nghé, Quận 1, Thành phố Hồ Chí Minh
              </Text>
            </View>
          </View>

          {/* Start Button */}
          <View style={styles.startButtonContainer}>
            <View style={styles.buttonGlow} />
            <TouchableOpacity style={styles.startButton} activeOpacity={0.9}>
              <View style={styles.startIconBox}>
                <MaterialIcons
                  name="play-arrow"
                  size={24}
                  color={colors.white}
                />
              </View>
              <Text style={styles.startButtonText}>BẮT ĐẦU LÀM</Text>
              <View style={styles.startSpacer} />
            </TouchableOpacity>
          </View>

          <Text style={styles.helperText}>
            Vuốt hoặc nhấn để bắt đầu công việc
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7f9",
  },
  mapBackground: {
    width: width,
    height: height * 0.7,
    position: "absolute",
    top: 0,
  },
  topGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 160,
  },
  destinationMarker: {
    position: "absolute",
    top: "20%",
    left: "75%",
    alignItems: "center",
  },
  markerLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  markerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ef4444",
  },
  markerText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#101318",
  },
  workerMarker: {
    position: "absolute",
    top: "55%",
    left: "45%",
    alignItems: "center",
    justifyContent: "center",
  },
  pulseOuter: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(56, 132, 255, 0.2)",
  },
  pulseInner: {
    position: "absolute",
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(56, 132, 255, 0.3)",
  },
  workerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.white,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
    transform: [{ rotate: "-12deg" }],
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    zIndex: 30,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  statusDotContainer: {
    position: "relative",
    width: 10,
    height: 10,
  },
  statusDotPing: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#10b981",
    opacity: 0.75,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#10b981",
  },
  statusText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#101318",
  },
  mapControls: {
    position: "absolute",
    bottom: "35%",
    right: 20,
    gap: 12,
    zIndex: 20,
  },
  mapControlButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  mapControlButtonActive: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  bottomSheet: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -10 },
    elevation: 10,
    zIndex: 40,
  },
  dragHandle: {
    width: 56,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#e5e7eb",
    alignSelf: "center",
    marginTop: 12,
    marginBottom: 8,
  },
  sheetContent: {
    paddingHorizontal: 24,
    paddingBottom: 8,
  },
  jobHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  jobHeaderLeft: {
    flex: 1,
  },
  jobBadges: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  newJobBadge: {
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  newJobText: {
    fontSize: 10,
    fontWeight: "800",
    color: colors.primary,
    letterSpacing: 1,
  },
  jobId: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9ca3af",
  },
  jobTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#101318",
    lineHeight: 26,
  },
  distanceBadge: {
    alignItems: "flex-end",
  },
  distanceText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  distanceSubtext: {
    fontSize: 12,
    color: "#6b7280",
  },
  customerCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f6f7f9",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginBottom: 20,
  },
  customerInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  customerAvatarContainer: {
    position: "relative",
  },
  customerAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: colors.white,
  },
  starBadge: {
    position: "absolute",
    bottom: -4,
    right: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#eab308",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.white,
  },
  customerName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
  },
  customerType: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 2,
  },
  customerActions: {
    flexDirection: "row",
    gap: 8,
  },
  chatButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  addressRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  addressIcon: {
    marginTop: 4,
  },
  addressContent: {
    flex: 1,
  },
  addressTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
    marginBottom: 4,
  },
  addressSubtitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6b7280",
    lineHeight: 20,
  },
  startButtonContainer: {
    position: "relative",
    marginBottom: 8,
  },
  buttonGlow: {
    position: "absolute",
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 16,
    backgroundColor: "rgba(56, 132, 255, 0.2)",
    opacity: 0.5,
  },
  startButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 4,
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  startIconBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  startButtonText: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "800",
    color: colors.white,
    letterSpacing: 2,
  },
  startSpacer: {
    width: 48,
  },
  helperText: {
    textAlign: "center",
    fontSize: 12,
    fontWeight: "600",
    color: "#9ca3af",
    marginBottom: 4,
  },
});
