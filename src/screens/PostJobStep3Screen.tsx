import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

export default function PostJobStep3Screen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("24/10/2023");
  const [time, setTime] = useState("08:00");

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
        <Text style={styles.headerTitle}>Tạo yêu cầu</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Progress Indicator */}
      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>Thời gian & Địa điểm</Text>
          <Text style={styles.progressStep}>Bước 3/4</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressSegment, styles.progressActive]} />
          <View style={[styles.progressSegment, styles.progressActive]} />
          <View style={[styles.progressSegment, styles.progressActive]} />
          <View style={styles.progressSegment} />
        </View>
      </View>

      {/* Main Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
      >
        {/* Time Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="schedule" size={20} color={colors.primary} />
            <Text style={styles.sectionTitle}>Thời gian làm việc</Text>
          </View>

          <View style={styles.card}>
            {/* Date Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Ngày bắt đầu</Text>
              <View style={styles.inputContainer}>
                <MaterialIcons
                  name="calendar-month"
                  size={20}
                  color={colors.primary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  value={date}
                  onChangeText={setDate}
                  placeholder="DD/MM/YYYY"
                  placeholderTextColor="#9ca3af"
                />
              </View>
            </View>

            {/* Time Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Giờ bắt đầu</Text>
              <View style={styles.timeRow}>
                <View style={[styles.inputContainer, { flex: 1 }]}>
                  <MaterialIcons
                    name="schedule"
                    size={20}
                    color={colors.primary}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.input}
                    value={time}
                    onChangeText={setTime}
                    placeholder="HH:MM"
                    placeholderTextColor="#9ca3af"
                  />
                </View>
                <View style={styles.timezoneBadge}>
                  <Text style={styles.timezoneText}>GMT+7 (VN)</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Location Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialIcons
              name="location-on"
              size={20}
              color={colors.primary}
            />
            <Text style={styles.sectionTitle}>Địa điểm làm việc</Text>
          </View>

          <View style={styles.card}>
            {/* Address Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Địa chỉ cụ thể</Text>
              <View style={styles.inputContainer}>
                <MaterialIcons
                  name="search"
                  size={20}
                  color="#9ca3af"
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  value={address}
                  onChangeText={setAddress}
                  placeholder="Số nhà, ngõ, tên đường..."
                  placeholderTextColor="#9ca3af"
                />
              </View>
            </View>

            {/* Use Current Location Button */}
            <TouchableOpacity style={styles.locationButton} activeOpacity={0.7}>
              <MaterialIcons
                name="my-location"
                size={18}
                color={colors.primary}
              />
              <Text style={styles.locationButtonText}>
                Sử dụng vị trí hiện tại
              </Text>
            </TouchableOpacity>

            {/* Map Preview */}
            <TouchableOpacity style={styles.mapPreview} activeOpacity={0.8}>
              <Image
                source={{
                  uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAs-wgYz17IGtyKZzdn9pGnSdsEFYGBAawbRqLM42ZVPa1H59Ni_a_tc5oF5JPIZQySOQ_EwSTKXGnNcidvVVJ9OT_bKMbZboDXy5SvptMWeIJuhYqyl-iIEkOTpxWHlOSpeMlZETgzMRJC8V7jTaZ_O5cuMMLQ6bqPiWb7HA-HMIXZX9dmLD1Nuia2d60v9kwVhwYhkrKV9ZAbpg7Q7WJ2eed8rnw4aYYO-pT1krYXS6OCkzjq61vjDGiiOqgBg7z2qyAZQh2zuIGj",
                }}
                style={styles.mapImage}
              />
              <View style={styles.mapOverlay} />
              <View style={styles.mapMarker}>
                <View style={styles.markerPing} />
                <MaterialIcons
                  name="location-on"
                  size={40}
                  color={colors.primary}
                />
                <View style={styles.markerLabel}>
                  <Text style={styles.markerLabelText}>Chọn trên bản đồ</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={[styles.bottomCTA, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity
          style={styles.nextButton}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("PostJobStep4")}
        >
          <Text style={styles.nextButtonText}>Tiếp theo</Text>
          <MaterialIcons name="arrow-forward" size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fcfcfd",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e7eb",
    backgroundColor: colors.white,
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  headerSpacer: {
    width: 40,
  },
  progressSection: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: colors.white,
  },
  progressHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#637588",
  },
  progressStep: {
    fontSize: 12,
    fontWeight: "800",
    color: colors.primary,
  },
  progressBar: {
    flexDirection: "row",
    gap: 8,
  },
  progressSegment: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#e5e7eb",
  },
  progressActive: {
    backgroundColor: colors.primary,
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
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    gap: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#101318",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 48,
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: "#101318",
  },
  timeRow: {
    flexDirection: "row",
    gap: 12,
  },
  timezoneBadge: {
    height: 48,
    paddingHorizontal: 16,
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(56, 132, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  timezoneText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },
  locationButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 4,
  },
  locationButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },
  mapPreview: {
    width: "100%",
    aspectRatio: 16 / 9,
    borderRadius: 8,
    overflow: "hidden",
    position: "relative",
    marginTop: 4,
  },
  mapImage: {
    width: "100%",
    height: "100%",
    opacity: 0.9,
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.05)",
  },
  mapMarker: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginTop: -40,
    marginLeft: -20,
    alignItems: "center",
  },
  markerPing: {
    position: "absolute",
    top: 4,
    left: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "rgba(56, 132, 255, 0.3)",
  },
  markerLabel: {
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  markerLabelText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#101318",
  },
  bottomCTA: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    backgroundColor: "rgba(255,255,255,0.95)",
  },
  nextButton: {
    height: 56,
    backgroundColor: colors.primary,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: colors.primary,
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.white,
  },
});
