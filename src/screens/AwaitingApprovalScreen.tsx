import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

export default function AwaitingApprovalScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <MaterialIcons name="arrow-back" size={24} color="#6b7280" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>XÁC THỰC TÀI KHOẢN</Text>
        <View style={styles.headerButton} />
      </View>

      {/* Background decorative blurs */}
      <View style={styles.decorativeBlur1} />
      <View style={styles.decorativeBlur2} />

      {/* Main Content */}
      <View style={styles.content}>
        {/* Main Card */}
        <View style={styles.card}>
          {/* Illustration Header */}
          <LinearGradient
            colors={["#eff6ff", "#ffffff"]}
            style={styles.illustrationHeader}
          >
            {/* Decorative circles */}
            <View style={styles.decorativeCircle1} />
            <View style={styles.decorativeCircle2} />

            {/* Illustration */}
            <View style={styles.illustration}>
              {/* Document shape */}
              <View style={styles.document} />

              {/* Magnifying glass */}
              <View style={styles.magnifyingGlass}>
                <MaterialIcons name="search" size={32} color={colors.white} />
              </View>

              {/* Document lines */}
              <View style={[styles.documentLine, { top: 24, right: 32 }]} />
              <View style={[styles.documentLine, { top: 40, right: 40 }]} />
              <View style={[styles.documentLine, { top: 56, right: 24 }]} />
            </View>
          </LinearGradient>

          {/* Content Body */}
          <View style={styles.cardBody}>
            <Text style={styles.title}>Hồ sơ của bạn{"\n"}đang được duyệt</Text>

            <Text style={styles.description}>
              Chúng tôi đã nhận được thông tin. Hệ thống sẽ phản hồi kết quả
              trong vòng{" "}
              <Text style={styles.highlightText}>24 giờ làm việc</Text>.
            </Text>

            {/* Timeline */}
            <View style={styles.timeline}>
              {/* Timeline labels */}
              <View style={styles.timelineLabels}>
                <Text style={styles.timelineLabel}>Đã gửi</Text>
                <Text
                  style={[styles.timelineLabel, styles.timelineLabelActive]}
                >
                  Đang duyệt
                </Text>
                <Text style={styles.timelineLabel}>Kết quả</Text>
              </View>

              {/* Progress bar */}
              <View style={styles.progressBarContainer}>
                <View style={styles.progressBarFill}>
                  <LinearGradient
                    colors={["rgba(255,255,255,0.3)", "transparent"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.progressShimmer}
                  />
                </View>
              </View>

              {/* Info tip */}
              <View style={styles.infoTip}>
                <MaterialIcons name="info" size={18} color={colors.primary} />
                <Text style={styles.infoTipText}>
                  Mẹo: Hãy bật thông báo để nhận kết quả ngay khi có cập nhật.
                </Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.primaryButton}
                activeOpacity={0.9}
              >
                <LinearGradient
                  colors={["rgba(255,255,255,0)", "rgba(255,255,255,0.1)"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.buttonGradient}
                />
                <Text style={styles.primaryButtonText}>Về trang chủ</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                activeOpacity={0.8}
              >
                <Text style={styles.secondaryButtonText}>Liên hệ hỗ trợ</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Footer Info */}
        <View style={styles.footer}>
          <View style={styles.statusDot} />
          <Text style={styles.footerText}>
            Hệ thống đang hoạt động bình thường
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f5f6",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "rgba(255, 255, 255, 0.5)",
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#6b7280",
    letterSpacing: 1.5,
  },
  decorativeBlur1: {
    position: "absolute",
    top: "25%",
    right: -80,
    width: 256,
    height: 256,
    borderRadius: 128,
    backgroundColor: "rgba(66, 140, 215, 0.2)",
    opacity: 0.5,
  },
  decorativeBlur2: {
    position: "absolute",
    bottom: 0,
    left: -80,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "rgba(96, 165, 250, 0.1)",
    opacity: 0.5,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  card: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: colors.white,
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.5)",
  },
  illustrationHeader: {
    height: 224,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 24,
    position: "relative",
  },
  decorativeCircle1: {
    position: "absolute",
    top: 32,
    left: "50%",
    marginLeft: -64,
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 1,
    borderColor: "#dbeafe",
  },
  decorativeCircle2: {
    position: "absolute",
    top: 16,
    left: "50%",
    marginLeft: -80,
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 1,
    borderColor: "#eff6ff",
  },
  illustration: {
    position: "relative",
    width: 80,
    height: 96,
    zIndex: 10,
  },
  document: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.white,
    borderRadius: 12,
    transform: [{ rotate: "-6deg" }],
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  magnifyingGlass: {
    position: "absolute",
    right: -16,
    top: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#428cd7",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#428cd7",
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
  documentLine: {
    position: "absolute",
    left: 16,
    height: 6,
    backgroundColor: "#f1f5f9",
    borderRadius: 3,
    transform: [{ rotate: "-6deg" }],
  },
  cardBody: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#101318",
    textAlign: "center",
    lineHeight: 30,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
  },
  highlightText: {
    color: "#428cd7",
    fontWeight: "800",
  },
  timeline: {
    width: "100%",
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
  },
  timelineLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    paddingHorizontal: 8,
  },
  timelineLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#9ca3af",
  },
  timelineLabelActive: {
    color: "#428cd7",
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: "#e2e8f0",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 12,
  },
  progressBarFill: {
    width: "66%",
    height: "100%",
    backgroundColor: "#428cd7",
    borderRadius: 4,
    shadowColor: "#428cd7",
    shadowOpacity: 0.6,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
    elevation: 4,
    overflow: "hidden",
  },
  progressShimmer: {
    ...StyleSheet.absoluteFillObject,
    transform: [{ skewX: "-12deg" }],
  },
  infoTip: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: colors.white,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  infoTipText: {
    flex: 1,
    fontSize: 12,
    color: "#64748b",
    lineHeight: 18,
  },
  actions: {
    width: "100%",
    gap: 12,
  },
  primaryButton: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#428cd7",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#428cd7",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    overflow: "hidden",
  },
  buttonGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.white,
    zIndex: 10,
  },
  secondaryButton: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#f1f5f9",
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#64748b",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 32,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#10b981",
  },
  footerText: {
    fontSize: 12,
    color: "#9ca3af",
  },
});
