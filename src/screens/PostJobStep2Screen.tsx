import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Dimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

const { width } = Dimensions.get("window");

const quickTags = ["Làm gấp trong ngày", "Cần mang đồ nghề", "Khảo sát trước"];

export default function PostJobStep2Screen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<string[]>([
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBOscvVXiVLp4B88vw0Cm8et3nCpegTYSJyO6i4gU41wqSY7DxYQLML4QM2ky7S8zwTgyyUbHcBzaT6QI7C18xTnaMQBCDPNjiIdhQSlpPW18JE_xzDE4MqW_GOAsLXagHV5gTqZyrY202W0GoYBfTnwcHe0brogxfYIn3T-x7IJy9HfSAL-H9Q20jsSpleWShvSF0UTdpmCDBpAqPeINYHhdVe0gWjk6xJ3wPyagQuXZV1oqrK8RRSUNnFZdyK666ftxnNEceG21b0",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuArgaI02BM4BSMcskJ8cZ3PkmOMVbfvXCQ9kjSzLOn5VEp3DC0Gij24AO_QiRR5433uYZQTNOyEe7IOhBRMaBefp0GG_Pil2XJJKCuzb3O9mL6U6IhGC22YMdLoHClVhmsL_qwBkgU_dxOBoitpJFRBi-9STYNrc64EDutFjTdCxndXis49IlPQ-DZf9y3tcxMcjxeEwMr9CKDNaTg7xKnK3ociCZ2uMFgNCzAi7Z1_5yPvDTHBe2CVFWUBf6YcfEUae8idw6uN_yaB",
  ]);

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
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
          <MaterialIcons name="arrow-back-ios" size={20} color="#101318" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tạo yêu cầu</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Progress Indicator */}
      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressStep}>Bước 2/4</Text>
          <Text style={styles.progressLabel}>Chi tiết & Hình ảnh</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressSegment, styles.progressActive]} />
          <View style={[styles.progressSegment, styles.progressActive]} />
          <View style={styles.progressSegment} />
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
        {/* Description Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Mô tả công việc chi tiết</Text>
            <TouchableOpacity style={styles.aiButton} activeOpacity={0.7}>
              <MaterialIcons
                name="auto-awesome"
                size={16}
                color={colors.primary}
              />
              <Text style={styles.aiButtonText}>Gợi ý AI</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.textareaContainer}>
            <TextInput
              style={styles.textarea}
              placeholder="Mô tả kỹ vấn đề bạn gặp phải. Ví dụ: Đường ống nước bồn rửa bát bị rò rỉ, cần thay gioăng cao su, tôi đã có sẵn vật tư..."
              placeholderTextColor="#9ca3af"
              multiline
              numberOfLines={8}
              value={description}
              onChangeText={setDescription}
              maxLength={500}
            />
            <View style={styles.charCount}>
              <Text style={styles.charCountText}>{description.length}/500</Text>
            </View>
          </View>

          {/* Quick Tags */}
          <View style={styles.quickTags}>
            {quickTags.map((tag, index) => (
              <TouchableOpacity
                key={index}
                style={styles.quickTag}
                activeOpacity={0.7}
              >
                <Text style={styles.quickTagText}>+ {tag}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Media Upload Section */}
        <View style={styles.section}>
          <View style={styles.mediaHeader}>
            <Text style={styles.sectionTitle}>Hình ảnh/Video thực tế</Text>
            <View style={styles.optionalBadge}>
              <Text style={styles.optionalText}>Không bắt buộc</Text>
            </View>
          </View>
          <Text style={styles.mediaHint}>
            Hình ảnh rõ ràng giúp Thợ đánh giá công việc chính xác hơn.
          </Text>

          {/* Image Gallery */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.imageGallery}
          >
            {/* Upload Button */}
            <TouchableOpacity style={styles.uploadButton} activeOpacity={0.8}>
              <View style={styles.uploadIconCircle}>
                <MaterialIcons
                  name="add-a-photo"
                  size={24}
                  color={colors.primary}
                />
              </View>
              <Text style={styles.uploadButtonText}>Thêm ảnh</Text>
            </TouchableOpacity>

            {/* Image Previews */}
            {images.map((image, index) => (
              <View key={index} style={styles.imagePreview}>
                <Image source={{ uri: image }} style={styles.previewImage} />
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => handleRemoveImage(index)}
                  activeOpacity={0.7}
                >
                  <MaterialIcons name="close" size={14} color={colors.white} />
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Tip Card */}
        <View style={styles.tipCard}>
          <MaterialIcons name="info" size={20} color={colors.primary} />
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Mẹo nhỏ</Text>
            <Text style={styles.tipText}>
              Cung cấp đầy đủ thông tin giúp bạn nhận được báo giá chính xác và
              nhanh chóng hơn từ các thợ lành nghề.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={[styles.bottomCTA, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity
          style={styles.nextButton}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("PostJobStep3")}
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
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: colors.white,
  },
  progressHeader: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  progressStep: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.primary,
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9ca3af",
  },
  progressBar: {
    flexDirection: "row",
    gap: 6,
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
    gap: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
  },
  aiButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  aiButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },
  textareaContainer: {
    position: "relative",
  },
  textarea: {
    minHeight: 180,
    padding: 16,
    fontSize: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: colors.white,
    color: "#101318",
    textAlignVertical: "top",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  charCount: {
    position: "absolute",
    bottom: 12,
    right: 12,
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  charCountText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#637588",
  },
  quickTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  quickTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#f9fafb",
  },
  quickTagText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#637588",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#e5e7eb",
  },
  mediaHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  optionalBadge: {
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  optionalText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9ca3af",
  },
  mediaHint: {
    fontSize: 14,
    color: "#637588",
    lineHeight: 20,
  },
  imageGallery: {
    gap: 12,
    paddingVertical: 8,
  },
  uploadButton: {
    width: 112,
    height: 112,
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "rgba(56, 132, 255, 0.4)",
    backgroundColor: "rgba(56, 132, 255, 0.05)",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  uploadIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  uploadButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.primary,
  },
  imagePreview: {
    width: 112,
    height: 112,
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    position: "relative",
  },
  previewImage: {
    width: "100%",
    height: "100%",
  },
  removeButton: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  tipCard: {
    flexDirection: "row",
    gap: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "rgba(56, 132, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(56, 132, 255, 0.1)",
  },
  tipContent: {
    flex: 1,
    gap: 4,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#101318",
  },
  tipText: {
    fontSize: 14,
    color: "#637588",
    lineHeight: 20,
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
    height: 48,
    backgroundColor: colors.primary,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  nextButtonText: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.white,
  },
});
