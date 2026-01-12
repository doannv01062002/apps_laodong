import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

type Criterion = {
  id: string;
  icon: string;
  label: string;
};

const criteria: Criterion[] = [
  { id: "1", icon: "schedule", label: "Đúng giờ" },
  { id: "2", icon: "bolt", label: "Năng nổ" },
  { id: "3", icon: "verified", label: "Chuyên nghiệp" },
  { id: "4", icon: "sentiment-satisfied", label: "Thân thiện" },
  { id: "5", icon: "handyman", label: "Tay nghề cao" },
];

const ratingLabels = ["", "Tệ", "Kém", "Bình thường", "Khá tốt", "Xuất sắc"];

export default function EvaluateScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [rating, setRating] = useState(4);
  const [selectedCriteria, setSelectedCriteria] = useState<string[]>(["1"]);
  const [feedback, setFeedback] = useState("");

  const toggleCriterion = (id: string) => {
    if (selectedCriteria.includes(id)) {
      setSelectedCriteria(selectedCriteria.filter((c) => c !== id));
    } else {
      setSelectedCriteria([...selectedCriteria, id]);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <MaterialIcons name="arrow-back-ios" size={20} color="#111417" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Đánh giá & Phản hồi</Text>
        <View style={styles.headerButton} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
      >
        {/* Worker Context Card */}
        <View style={styles.workerCard}>
          <Image
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYLP_58EnEZIasrPwYNTBgM_nwGGI-_HAwyXVnC8lO94TitFJfT6PY_NKMIt88tSs9yklYeMlFUaWHrG5nUnaLP5NweIaY_sUfL7nCWX8jo_OwB36dGptB38DuOjhZ81GWdSHENq8fMdzj4iCkYBGikLtwl2tRGgSV_67YfXmbVZxgAYYcG5g9vwL9fyDpOmYdGYsyDSDlOUdmeD2h4yvZQj8sW8_GolF_SmzIUkzRUIm7bQ_Q0FfacuaYhQWSMUCBHTcp7F8za8y3",
            }}
            style={styles.workerAvatar}
          />
          <View style={styles.workerInfo}>
            <Text style={styles.workerName}>Nguyễn Văn Hùng</Text>
            <Text style={styles.workerMeta}>
              Thợ sửa điện nước • 2 giờ trước
            </Text>
          </View>
          <View style={styles.completedBadge}>
            <Text style={styles.completedBadgeText}>Đã hoàn thành</Text>
          </View>
        </View>

        {/* Rating Hero Section */}
        <View style={styles.ratingSection}>
          <Text style={styles.ratingQuestion}>Bạn hài lòng chứ?</Text>

          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => setRating(star)}
                activeOpacity={0.7}
                style={styles.starButton}
              >
                <MaterialIcons
                  name="star"
                  size={48}
                  color={star <= rating ? "#facc15" : "#d1d5db"}
                />
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.ratingLabelBadge}>
            <Text style={styles.ratingLabelText}>{ratingLabels[rating]}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Criteria Tags */}
        <View style={styles.criteriaSection}>
          <View style={styles.criteriaSectionHeader}>
            <Text style={styles.sectionTitle}>Điểm nổi bật</Text>
            <Text style={styles.multiSelectHint}>Chọn nhiều</Text>
          </View>

          <View style={styles.criteriaList}>
            {criteria.map((criterion) => {
              const isSelected = selectedCriteria.includes(criterion.id);
              return (
                <TouchableOpacity
                  key={criterion.id}
                  style={[
                    styles.criterionChip,
                    isSelected && styles.criterionChipSelected,
                  ]}
                  onPress={() => toggleCriterion(criterion.id)}
                  activeOpacity={0.7}
                >
                  <MaterialIcons
                    name={criterion.icon as any}
                    size={18}
                    color={isSelected ? colors.primary : "#6b7280"}
                  />
                  <Text
                    style={[
                      styles.criterionText,
                      isSelected && styles.criterionTextSelected,
                    ]}
                  >
                    {criterion.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Written Feedback */}
        <View style={styles.feedbackSection}>
          <Text style={styles.sectionTitle}>Nhận xét chi tiết</Text>

          <View style={styles.textareaContainer}>
            <TextInput
              style={styles.textarea}
              placeholder="Hãy chia sẻ cảm nhận của bạn về công việc này (tối thiểu 10 ký tự)..."
              placeholderTextColor="#9ca3af"
              multiline
              numberOfLines={4}
              value={feedback}
              onChangeText={setFeedback}
              maxLength={200}
              textAlignVertical="top"
            />
            <View style={styles.charCounter}>
              <Text style={styles.charCounterText}>{feedback.length}/200</Text>
            </View>
          </View>
        </View>

        {/* Photo Upload Button */}
        <View style={styles.photoSection}>
          <Text style={styles.sectionTitle}>Hình ảnh nghiệm thu</Text>

          <TouchableOpacity
            style={styles.photoUploadButton}
            activeOpacity={0.8}
          >
            <View style={styles.photoIconCircle}>
              <MaterialIcons
                name="add-a-photo"
                size={24}
                color={colors.primary}
              />
            </View>
            <Text style={styles.photoUploadText}>Thêm ảnh thực tế</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer Fixed Button */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity style={styles.submitButton} activeOpacity={0.9}>
          <Text style={styles.submitButtonText}>Gửi đánh giá</Text>
          <MaterialIcons name="send" size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "rgba(249, 250, 251, 0.95)",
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
    color: "#111417",
  },
  scrollContent: {
    padding: 16,
    gap: 24,
  },
  workerCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  workerAvatar: {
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
  workerInfo: {
    flex: 1,
    gap: 2,
  },
  workerName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111417",
  },
  workerMeta: {
    fontSize: 14,
    color: "#6b7280",
  },
  completedBadge: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  completedBadgeText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#10b981",
  },
  ratingSection: {
    alignItems: "center",
    paddingVertical: 8,
    gap: 24,
  },
  ratingQuestion: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111417",
    textAlign: "center",
  },
  starsRow: {
    flexDirection: "row",
    gap: 12,
  },
  starButton: {
    padding: 4,
  },
  ratingLabelBadge: {
    backgroundColor: "rgba(32, 105, 223, 0.1)",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  ratingLabelText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2069df",
  },
  divider: {
    height: 1,
    backgroundColor: "#f1f5f9",
  },
  criteriaSection: {
    gap: 12,
  },
  criteriaSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111417",
  },
  multiSelectHint: {
    fontSize: 12,
    color: "#9ca3af",
  },
  criteriaList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  criterionChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  criterionChipSelected: {
    backgroundColor: "rgba(32, 105, 223, 0.1)",
    borderColor: "#2069df",
  },
  criterionText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111417",
  },
  criterionTextSelected: {
    color: "#2069df",
    fontWeight: "800",
  },
  feedbackSection: {
    gap: 12,
  },
  textareaContainer: {
    position: "relative",
  },
  textarea: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    padding: 16,
    fontSize: 14,
    color: "#111417",
    minHeight: 120,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  charCounter: {
    position: "absolute",
    bottom: 12,
    right: 12,
    backgroundColor: colors.white,
    paddingHorizontal: 4,
  },
  charCounterText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#9ca3af",
  },
  photoSection: {
    gap: 12,
  },
  photoUploadButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#d1d5db",
    backgroundColor: "#f9fafb",
    paddingVertical: 20,
    borderRadius: 12,
  },
  photoIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(32, 105, 223, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  photoUploadText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#6b7280",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -4 },
    elevation: 8,
  },
  submitButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#2069df",
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: "#2069df",
    shadowOpacity: 0.15,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.white,
  },
});
