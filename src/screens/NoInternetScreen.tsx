import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function NoInternetScreen() {
  const insets = useSafeAreaInsets();

  const handleRetry = () => {
    // Retry connection logic
    console.log("Retrying connection...");
  };

  const handleSettings = () => {
    // Open network settings
    console.log("Opening network settings...");
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 48 }]}>
      {/* Decorative Background */}
      <View style={styles.decorativeBlur1} />
      <View style={styles.decorativeBlur2} />

      {/* Main Content */}
      <View style={styles.content}>
        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <Image
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsHmLVfY4Ur22GtbM8oA_BXG18FEjz7Agp6bpNsj-NDWCytRgOZPUgcToVNxj64PHNXYs_gKEBCsNiShZAG3ThQMl9MZaLYZMMAhWBcqV3ZU-SQRu9zNudsKTHnuY4tHJtiDL1KZKIPiiH6dcFxh13ZY8dT0w_RrBptNM4Y34k1QSwJf7T2JS6gCDi_cDiOxIGSsTzicHmeXgKqidAymuZd-iT45KUQD4jO3lVqGyRamdQOjLkPTKYkEMxbOmQAJPPgoWJ8noNIz5Z",
            }}
            style={styles.illustration}
            resizeMode="contain"
          />

          {/* Floating Icons */}
          <View style={styles.wifiOffIcon}>
            <MaterialIcons
              name="wifi-off"
              size={40}
              color="rgba(116, 183, 231, 0.4)"
            />
          </View>
          <View style={styles.cloudOffIcon}>
            <MaterialIcons
              name="cloud-off"
              size={32}
              color="rgba(116, 183, 231, 0.3)"
            />
          </View>
        </View>

        {/* Text Content */}
        <View style={styles.textContent}>
          <Text style={styles.title}>Mất kết nối internet</Text>
          <Text style={styles.description}>
            Vui lòng kiểm tra lại mạng của bạn và thử lại
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionArea}>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={handleRetry}
            activeOpacity={0.9}
          >
            <MaterialIcons name="refresh" size={20} color={colors.white} />
            <Text style={styles.retryButtonText}>Thử lại</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingsButton}
            onPress={handleSettings}
            activeOpacity={0.7}
          >
            <MaterialIcons name="settings" size={18} color="#6b7280" />
            <Text style={styles.settingsButtonText}>Cài đặt mạng</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7f8",
  },
  decorativeBlur1: {
    position: "absolute",
    top: "25%",
    left: "50%",
    marginLeft: -128,
    width: 256,
    height: 256,
    borderRadius: 128,
    backgroundColor: "rgba(116, 183, 231, 0.1)",
  },
  decorativeBlur2: {
    position: "absolute",
    bottom: "25%",
    right: 0,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(147, 197, 253, 0.1)",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    zIndex: 10,
  },
  illustrationContainer: {
    position: "relative",
    width: 320,
    height: 320,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  illustration: {
    width: "100%",
    height: "100%",
  },
  wifiOffIcon: {
    position: "absolute",
    top: 40,
    right: 40,
  },
  cloudOffIcon: {
    position: "absolute",
    bottom: 40,
    left: 16,
  },
  textContent: {
    alignItems: "center",
    marginBottom: 40,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0f172a",
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
    lineHeight: 24,
    maxWidth: 280,
  },
  actionArea: {
    width: "100%",
    gap: 16,
    marginBottom: 32,
  },
  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 56,
    backgroundColor: "#74b7e7",
    borderRadius: 12,
    shadowColor: "#74b7e7",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  retryButtonText: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.white,
    letterSpacing: 0.5,
  },
  settingsButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
  },
  settingsButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#6b7280",
  },
});
