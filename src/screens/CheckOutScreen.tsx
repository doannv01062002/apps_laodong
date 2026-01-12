import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

export default function CheckOutScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [notes, setNotes] = useState("");
  const [hasPhoto, setHasPhoto] = useState(false);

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
        <Text style={styles.headerTitle}>Hoàn thành công việc</Text>
        <View style={styles.headerButton} />
      </View>

      {/* Scrollable Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
      >
        {/* Task Summary Card */}
        <View style={styles.taskCard}>
          <View style={styles.taskIcon}>
            <MaterialIcons
              name="cleaning-services"
              size={24}
              color={colors.primary}
            />
          </View>
          <View style={styles.taskInfo}>
            <Text style={styles.taskTitle}>Dọn dẹp văn phòng</Text>
            <View style={styles.taskMeta}>
              <MaterialIcons name="schedule" size={16} color="#6b7280" />
              <Text style={styles.taskMetaText}>08:00 - 17:00</Text>
              <Text style={styles.taskMetaDot}>•</Text>
              <Text style={styles.taskMetaText}>8h làm</Text>
            </View>
            <View style={styles.taskLocation}>
              <MaterialIcons name="location-on" size={16} color="#6b7280" />
              <Text style={styles.taskLocationText} numberOfLines={1}>
                123 Nguyễn Trãi, Thanh Xuân, Hà Nội
              </Text>
            </View>
          </View>
        </View>

        {/* Evidence Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Bằng chứng kết quả</Text>
            <View style={styles.requiredBadge}>
              <Text style={styles.requiredText}>Bắt buộc</Text>
            </View>
          </View>

          {/* Camera Trigger */}
          <TouchableOpacity
            style={[
              styles.photoTrigger,
              hasPhoto && styles.photoTriggerHasImage,
            ]}
            activeOpacity={0.8}
            onPress={() => setHasPhoto(!hasPhoto)}
          >
            <View style={styles.photoTriggerContent}>
              <View style={styles.photoIconCircle}>
                <MaterialIcons
                  name="add-a-photo"
                  size={32}
                  color={colors.primary}
                />
              </View>
              <Text style={styles.photoTriggerTitle}>Chụp ảnh kết quả</Text>
              <Text style={styles.photoTriggerSubtitle}>
                Vui lòng chụp ảnh nơi làm việc sạch sẽ trước khi về để đối
                chiếu.
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Notes Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Ghi chú công việc{" "}
            <Text style={styles.optionalText}>(Tùy chọn)</Text>
          </Text>

          <View style={styles.textareaContainer}>
            <TextInput
              style={styles.textarea}
              placeholder="Nhập ghi chú nếu có phát sinh..."
              placeholderTextColor="#9ca3af"
              multiline
              numberOfLines={3}
              value={notes}
              onChangeText={setNotes}
              textAlignVertical="top"
            />
            <MaterialIcons
              name="edit-note"
              size={20}
              color="#9ca3af"
              style={styles.textareaIcon}
            />
          </View>
        </View>

        {/* Earnings Summary */}
        <View style={styles.earningsCard}>
          <Text style={styles.earningsTitle}>Tổng kết ca làm</Text>

          <View style={styles.earningsRow}>
            <Text style={styles.earningsLabel}>Thời gian làm việc</Text>
            <Text style={styles.earningsValue}>8 giờ 30 phút</Text>
          </View>

          <View style={styles.earningsRow}>
            <Text style={styles.earningsLabel}>Đơn giá</Text>
            <Text style={styles.earningsValue}>40.000 đ/giờ</Text>
          </View>

          <View style={styles.earningsDivider} />

          <View style={styles.earningsTotalRow}>
            <Text style={styles.earningsTotalLabel}>Thu nhập ước tính</Text>
            <Text style={styles.earningsTotalValue}>340.000 đ</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action */}
      <View
        style={[styles.bottomAction, { paddingBottom: insets.bottom + 16 }]}
      >
        <TouchableOpacity style={styles.confirmButton} activeOpacity={0.9}>
          <Text style={styles.confirmButtonText}>Xác nhận hoàn thành</Text>
          <MaterialIcons name="check-circle" size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: colors.white,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e7eb",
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
  scrollContent: {
    padding: 16,
    gap: 24,
  },
  taskCard: {
    flexDirection: "row",
    gap: 16,
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  taskIcon: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  taskInfo: {
    flex: 1,
    gap: 4,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
  },
  taskMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  taskMetaText: {
    fontSize: 14,
    color: "#6b7280",
  },
  taskMetaDot: {
    fontSize: 14,
    color: "#6b7280",
    marginHorizontal: 4,
  },
  taskLocation: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  taskLocationText: {
    flex: 1,
    fontSize: 14,
    color: "#6b7280",
  },
  section: {
    gap: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
  },
  optionalText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6b7280",
  },
  requiredBadge: {
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  requiredText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#ef4444",
  },
  photoTrigger: {
    aspectRatio: 4 / 3,
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#d1d5db",
    backgroundColor: "#f9fafb",
    overflow: "hidden",
  },
  photoTriggerHasImage: {
    borderColor: colors.primary,
    backgroundColor: "rgba(56, 132, 255, 0.05)",
  },
  photoTriggerContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  photoIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  photoTriggerTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
    marginBottom: 4,
  },
  photoTriggerSubtitle: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    maxWidth: 280,
    lineHeight: 20,
  },
  textareaContainer: {
    position: "relative",
  },
  textarea: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 16,
    paddingRight: 48,
    fontSize: 16,
    color: "#101318",
    minHeight: 100,
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  textareaIcon: {
    position: "absolute",
    top: 12,
    right: 12,
  },
  earningsCard: {
    backgroundColor: "#eff6ff",
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dbeafe",
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  earningsTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
    marginBottom: 16,
  },
  earningsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  earningsLabel: {
    fontSize: 14,
    color: "#6b7280",
  },
  earningsValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#101318",
  },
  earningsDivider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 8,
  },
  earningsTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 4,
  },
  earningsTotalLabel: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
  },
  earningsTotalValue: {
    fontSize: 20,
    fontWeight: "900",
    color: colors.primary,
  },
  bottomAction: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
    elevation: 8,
  },
  confirmButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.white,
  },
});
