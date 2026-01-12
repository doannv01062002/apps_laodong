import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

export default function SystemUpgradeScreen() {
  const insets = useSafeAreaInsets();

  const handleContactSupport = () => {
    console.log("Contact support");
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 48 }]}>
      {/* Background Grid Pattern */}
      <View style={styles.backgroundGrid} />

      {/* Main Content */}
      <View style={styles.content}>
        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <View style={styles.glowEffect} />
          <Image
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjVRTp7WSvvYyPpljNCcsmC_ZjbhVmt0I2lXgLf4hYfVSz815mUq8nDftG0iq-NBuFNNKg4xbEHfYlnajJ-S9iHUMDkT_wURl3C22CJUf6I4fykLvRM04EsxpocTrAoYCEj2uMW63NfKspRsfrRjGjE8P1bdIoxKuDWwcrwU4t8MC1oHOGhPQAj8gHOfdpuynwjk5dJA3JV00Jhh3arly8DwV84neMZA4WJhV1pbNg6BHwJCNEdhs1dL-H7oMiBszc3DQH-JaW1roU",
            }}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        {/* Text Content */}
        <View style={styles.textContent}>
          <Text style={styles.title}>Hệ thống đang được{"\n"}nâng cấp</Text>
          <Text style={styles.description}>
            Chúng tôi đang cập nhật phiên bản mới để mang lại trải nghiệm tốt
            hơn. Vui lòng quay lại sau ít phút.
          </Text>
        </View>

        {/* Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <View style={styles.progressLabel}>
              <MaterialIcons
                name="settings"
                size={20}
                color="#2178f2"
                style={styles.spinningIcon}
              />
              <Text style={styles.progressLabelText}>Tiến độ cập nhật</Text>
            </View>
            <Text style={styles.progressPercentage}>80%</Text>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBar, { width: "80%" }]}>
              <LinearGradient
                colors={["rgba(255,255,255,0.3)", "rgba(255,255,255,0)"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.shimmer}
              />
            </View>
          </View>

          <Text style={styles.estimatedTime}>
            Ước tính hoàn thành: 15:30 - 24/10/2023
          </Text>
        </View>
      </View>

      {/* Footer */}
      <LinearGradient
        colors={[
          "rgba(255, 255, 255, 0)",
          "rgba(255, 255, 255, 1)",
          "rgba(255, 255, 255, 1)",
        ]}
        style={[styles.footer, { paddingBottom: insets.bottom + 32 }]}
      >
        <TouchableOpacity
          style={styles.supportButton}
          onPress={handleContactSupport}
          activeOpacity={0.8}
        >
          <MaterialIcons name="support-agent" size={20} color="#2178f2" />
          <Text style={styles.supportButtonText}>Liên hệ hỗ trợ</Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  backgroundGrid: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.03,
    // Note: React Native doesn't support radial-gradient in background
    // This would need a custom implementation or SVG
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    marginTop: -40,
  },
  illustrationContainer: {
    position: "relative",
    width: 256,
    height: 256,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  glowEffect: {
    position: "absolute",
    width: 192,
    height: 192,
    borderRadius: 96,
    backgroundColor: "rgba(33, 120, 242, 0.2)",
  },
  illustration: {
    width: "100%",
    height: "100%",
    zIndex: 10,
  },
  textContent: {
    alignItems: "center",
    marginBottom: 40,
    gap: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#0d131c",
    textAlign: "center",
    lineHeight: 38,
  },
  description: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 8,
  },
  progressCard: {
    width: "100%",
    backgroundColor: "#f8fafc",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
    gap: 12,
  },
  progressHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  progressLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  spinningIcon: {
    // Note: Spinning animation would need Animated API
  },
  progressLabelText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0d131c",
  },
  progressPercentage: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2178f2",
  },
  progressBarContainer: {
    height: 10,
    borderRadius: 5,
    backgroundColor: "#ced9e8",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: 5,
    backgroundColor: "#2178f2",
    position: "relative",
    overflow: "hidden",
  },
  shimmer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    transform: [{ skewX: "-12deg" }],
    // Note: Shimmer animation would need Animated API
  },
  estimatedTime: {
    fontSize: 12,
    fontWeight: "600",
    color: "#94a3b8",
    textAlign: "center",
    paddingTop: 4,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 32,
    alignItems: "center",
  },
  supportButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    width: "100%",
    maxWidth: 320,
    height: 48,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "rgba(33, 120, 242, 0.2)",
    backgroundColor: "transparent",
  },
  supportButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#2178f2",
    letterSpacing: 0.15,
  },
});
