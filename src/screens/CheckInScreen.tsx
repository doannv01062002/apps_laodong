import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

export default function CheckInScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [flashOn, setFlashOn] = useState(false);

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
        <Text style={styles.headerTitle}>Check-in vào ca</Text>
        <TouchableOpacity style={styles.headerButton} activeOpacity={0.7}>
          <MaterialIcons name="help-outline" size={24} color="#6b7280" />
        </TouchableOpacity>
      </View>

      {/* Job Info Card */}
      <View style={styles.jobCard}>
        <View style={styles.jobCardMain}>
          <View style={styles.jobIcon}>
            <MaterialIcons name="warehouse" size={24} color="#298fa3" />
          </View>
          <View style={styles.jobInfo}>
            <Text style={styles.jobTitle}>Công nhân kho vận - Ca sáng</Text>
            <View style={styles.jobLocation}>
              <MaterialIcons name="location-on" size={16} color="#6b7280" />
              <Text style={styles.jobLocationText}>
                Kho Shopee, KCN Tân Bình
              </Text>
            </View>
          </View>
          <View style={styles.gpsBadge}>
            <MaterialIcons name="my-location" size={14} color="#10b981" />
            <Text style={styles.gpsBadgeText}>GPS Tốt</Text>
          </View>
        </View>

        {/* Divider with circles */}
        <View style={styles.dividerContainer}>
          <View style={styles.dividerLine} />
          <View style={[styles.dividerCircle, styles.dividerCircleLeft]} />
          <View style={[styles.dividerCircle, styles.dividerCircleRight]} />
        </View>

        {/* Time Info */}
        <View style={styles.timeInfo}>
          <View>
            <Text style={styles.timeLabel}>BẮT ĐẦU</Text>
            <Text style={styles.timeValue}>08:00 AM</Text>
          </View>
          <View style={styles.currentTime}>
            <Text style={styles.timeLabel}>THỜI GIAN THỰC</Text>
            <View style={styles.clockDisplay}>
              <Text style={styles.clockTime}>07:58</Text>
              <Text style={styles.clockPeriod}>AM</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Camera Viewport */}
      <View style={styles.cameraSection}>
        <View style={styles.cameraViewport}>
          <ImageBackground
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDc8FVdVnRl3vh-Wb82zDywNRkPWIy0woTNu9bXo2yFwCqcgu6FvAekq9yRsnfauR7rXnS_bdITJLc5yy6bK1v9DLGy6y9JD65-8PxDlA_xZwF5kYmQQngBK5LlpNdGzEHiBSHxv2m4Z0AUul-8trA7MBLqogwBKCZBNdaxm47RvnawYQOTpAvSpf66S37hVkQDOSR0imMV2C8Qf1tncAYHLLmZyoogqJcjUDyk1i8wqbNjVfbE9sHg0wBhSkZHRvjc3iz0Gyf6ruqS",
            }}
            style={styles.cameraBackground}
            resizeMode="cover"
          >
            {/* Dark overlay */}
            <View style={styles.cameraOverlay} />

            {/* Camera UI */}
            <View style={styles.cameraUI}>
              {/* Live indicator */}
              <View style={styles.liveIndicator}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>

              {/* Viewfinder frame */}
              <View style={styles.viewfinder}>
                <View style={[styles.corner, styles.cornerTL]} />
                <View style={[styles.corner, styles.cornerTR]} />
                <View style={[styles.corner, styles.cornerBL]} />
                <View style={[styles.corner, styles.cornerBR]} />
              </View>

              {/* Instruction pill */}
              <View style={styles.instructionPill}>
                <Text style={styles.instructionText}>
                  Chụp ảnh tại hiện trường để bắt đầu công việc
                </Text>
              </View>
            </View>
          </ImageBackground>
        </View>

        <Text style={styles.helperText}>
          Đảm bảo hình ảnh rõ nét, đầy đủ ánh sáng và thấy rõ khuôn mặt
        </Text>
      </View>

      {/* Bottom Actions */}
      <View
        style={[styles.bottomActions, { paddingBottom: insets.bottom + 16 }]}
      >
        {/* Secondary controls */}
        <View style={styles.secondaryControls}>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => setFlashOn(!flashOn)}
            activeOpacity={0.7}
          >
            <View
              style={[styles.controlIcon, flashOn && styles.controlIconActive]}
            >
              <MaterialIcons
                name={flashOn ? "flash-on" : "flash-off"}
                size={20}
                color={flashOn ? colors.primary : "#6b7280"}
              />
            </View>
            <Text style={styles.controlLabel}>Flash</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton} activeOpacity={0.7}>
            <View style={styles.controlIcon}>
              <MaterialIcons name="flip-camera-ios" size={20} color="#6b7280" />
            </View>
            <Text style={styles.controlLabel}>Xoay</Text>
          </TouchableOpacity>
        </View>

        {/* Primary action */}
        <TouchableOpacity style={styles.captureButton} activeOpacity={0.9}>
          <View style={styles.captureIconBox}>
            <MaterialIcons name="photo-camera" size={24} color={colors.white} />
          </View>
          <Text style={styles.captureButtonText}>Chụp ảnh Check-in</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafa",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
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
  jobCard: {
    margin: 16,
    marginTop: 8,
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    overflow: "hidden",
  },
  jobCardMain: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
    padding: 16,
  },
  jobIcon: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: "rgba(41, 143, 163, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  jobInfo: {
    flex: 1,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
    marginBottom: 4,
  },
  jobLocation: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  jobLocationText: {
    fontSize: 14,
    color: "#6b7280",
    flex: 1,
  },
  gpsBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.2)",
  },
  gpsBadgeText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#10b981",
  },
  dividerContainer: {
    position: "relative",
    height: 1,
    marginVertical: 4,
  },
  dividerLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    borderStyle: "dashed",
  },
  dividerCircle: {
    position: "absolute",
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#f9fafa",
    top: -8,
  },
  dividerCircleLeft: {
    left: -8,
  },
  dividerCircleRight: {
    right: -8,
  },
  timeInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  timeLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#6b7280",
    letterSpacing: 1,
    marginBottom: 4,
  },
  timeValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#101318",
  },
  currentTime: {
    alignItems: "flex-end",
  },
  clockDisplay: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  clockTime: {
    fontSize: 24,
    fontWeight: "800",
    color: "#298fa3",
    fontVariant: ["tabular-nums"],
  },
  clockPeriod: {
    fontSize: 12,
    fontWeight: "800",
    color: "#298fa3",
  },
  cameraSection: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  cameraViewport: {
    flex: 1,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#000",
    borderWidth: 2,
    borderColor: "#1f2937",
    minHeight: 360,
  },
  cameraBackground: {
    flex: 1,
  },
  cameraOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  cameraUI: {
    ...StyleSheet.absoluteFillObject,
    padding: 16,
    justifyContent: "space-between",
  },
  liveIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    alignSelf: "flex-start",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ef4444",
  },
  liveText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.white,
  },
  viewfinder: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "80%",
    height: "60%",
    marginLeft: "-40%",
    marginTop: "-30%",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 8,
  },
  corner: {
    position: "absolute",
    width: 24,
    height: 24,
    borderColor: colors.white,
  },
  cornerTL: {
    top: -1,
    left: -1,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 8,
  },
  cornerTR: {
    top: -1,
    right: -1,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 8,
  },
  cornerBL: {
    bottom: -1,
    left: -1,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 8,
  },
  cornerBR: {
    bottom: -1,
    right: -1,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 8,
  },
  instructionPill: {
    alignSelf: "center",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    marginBottom: 16,
  },
  instructionText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.white,
    textAlign: "center",
  },
  helperText: {
    textAlign: "center",
    fontSize: 12,
    color: "#6b7280",
    marginTop: 12,
  },
  bottomActions: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  secondaryControls: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 64,
    marginBottom: 16,
  },
  controlButton: {
    alignItems: "center",
    gap: 4,
  },
  controlIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
  },
  controlIconActive: {
    backgroundColor: "rgba(56, 132, 255, 0.1)",
  },
  controlLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: "#6b7280",
  },
  captureButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: "#298fa3",
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: "#298fa3",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  captureIconBox: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    padding: 6,
    borderRadius: 8,
  },
  captureButtonText: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.white,
    letterSpacing: 0.5,
  },
});
