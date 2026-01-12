import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

type Candidate = {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reviews: number;
  experience: string;
  distance: string;
  specialty: string;
  specialtyIcon: string;
  specialtyColor: string;
  recommended?: boolean;
};

const mockCandidates: Candidate[] = [
  {
    id: "1",
    name: "Nguyễn Văn Hùng",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCy3eQGHPQs1KRMBa8hbFdzl44d8efzg0CMkiUs2bP1ij_a1DFGvWZvqqe_Sin1lqHNkJgfd3nUkglFYFWW4s7OGr_cQ8N_-zZ_5JusJ0OFazEo81Syi6MLtnDyyIsiCPLVXPUoTb6qsFGEaFAsYDBZArnGTdH4jH2WIxJpXb_7eIJ1NqabGsBlp76fSb0H7l9wrs46dzj2id-xPUsT_zZAcfO5dfJXrYK-NlDJgiiQYM5Mw9hyr8nNoq0crceqYZdomyfneGdWRItx",
    rating: 4.9,
    reviews: 156,
    experience: "8 năm",
    distance: "2.5km",
    specialty: "Điện",
    specialtyIcon: "bolt",
    specialtyColor: "#16a34a",
    recommended: true,
  },
  {
    id: "2",
    name: "Lê Thị Mai",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDD5P9KD6a7gqV9drC_LKLxPl-qZRvHa7sUvkLveZqhPow1SDDVrpFrgxfBwIK6Hws3w5128uTeNxj8cghjKpQD7F1wqori53y7rLjKFveo69hQ1vp1qHPC8iB3XqIXqYbDQ8Czdax15-uP83iIY4h2DBaptw4bVlIwBVnmWPgvtIuWBTpDqncNFDLNTbbbMrzbQ5MNvpFX-GEsUv2AMbKJ54I9dXeSzUE7aL2EhBJetbVne0LaSemdYXAHvi4xA4p-QlTLU-a5-ZAB",
    rating: 5.0,
    reviews: 42,
    experience: "5 năm",
    distance: "4.0km",
    specialty: "Nước",
    specialtyIcon: "water-drop",
    specialtyColor: "#3b82f6",
  },
  {
    id: "3",
    name: "Phạm Đức Thắng",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAzVvidOY-T34xyh4cASGnltqrgoNF8l-lfJ60aW-vrTTBmrNEjwnY96Z7JbMtYM_yinqK539vr64HT-ghStkuXjlqk9iXI7JyZkBy_QIamX_UkIyDnt5SLz3KTTEzpOFVz5Ecizctvh_PGtxgN0SSMLYZvh6j6GvWRtQk0yEY98_i9wTLm5oy5U5U42VAiIAobEm59_KNwVnZUOJuBsXIK35rePRC21R3bf1cB2scDGI6cQ7iktm3nOaN66_ASXoJWCjP-fYpWDjY1",
    rating: 4.7,
    reviews: 98,
    experience: "3 năm",
    distance: "1.2km",
    specialty: "Điện",
    specialtyIcon: "bolt",
    specialtyColor: "#16a34a",
  },
];

export default function CandidateListScreen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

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
        <View style={styles.headerCenter}>
          <Text style={styles.headerLabel}>TUYỂN DỤNG</Text>
          <Text style={styles.headerTitle}>Sửa điện nước</Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      {/* Job Info Section */}
      <View style={styles.jobInfoSection}>
        <View style={styles.jobInfoLeft}>
          <Text style={styles.jobInfoTitle}>Danh sách thợ</Text>
          <Text style={styles.jobInfoSubtitle}>
            Tìm thấy {mockCandidates.length} ứng viên phù hợp
          </Text>
        </View>
        <View style={styles.avatarStack}>
          {mockCandidates.slice(0, 2).map((candidate, index) => (
            <Image
              key={index}
              source={{ uri: candidate.avatar }}
              style={[styles.stackAvatar, { zIndex: 2 - index }]}
            />
          ))}
          {mockCandidates.length > 2 && (
            <View style={styles.stackMore}>
              <Text style={styles.stackMoreText}>
                +{mockCandidates.length - 2}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Candidate List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 80 },
        ]}
      >
        {mockCandidates.map((candidate) => (
          <View key={candidate.id} style={styles.candidateCard}>
            {/* Recommended Badge */}
            {candidate.recommended && (
              <View style={styles.recommendedBadge}>
                <MaterialIcons name="verified" size={12} color={colors.white} />
                <Text style={styles.recommendedText}>Được đề xuất</Text>
              </View>
            )}

            <View style={styles.candidateContent}>
              {/* Avatar with Specialty Badge */}
              <View style={styles.avatarContainer}>
                <Image
                  source={{ uri: candidate.avatar }}
                  style={styles.avatar}
                />
                <View style={styles.specialtyBadge}>
                  <View
                    style={[
                      styles.specialtyBadgeInner,
                      { backgroundColor: `${candidate.specialtyColor}15` },
                    ]}
                  >
                    <MaterialIcons
                      name={candidate.specialtyIcon as any}
                      size={14}
                      color={candidate.specialtyColor}
                    />
                    <Text
                      style={[
                        styles.specialtyText,
                        { color: candidate.specialtyColor },
                      ]}
                    >
                      {candidate.specialty}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Info */}
              <View style={styles.candidateInfo}>
                <View style={styles.candidateHeader}>
                  <View>
                    <Text style={styles.candidateName}>{candidate.name}</Text>
                    <Text
                      style={[
                        styles.experienceText,
                        candidate.recommended && styles.experienceTextPrimary,
                      ]}
                    >
                      Kinh nghiệm {candidate.experience}
                    </Text>
                  </View>
                </View>

                <View style={styles.statsRow}>
                  <View style={styles.ratingContainer}>
                    <MaterialIcons name="star" size={18} color="#eab308" />
                    <Text style={styles.ratingText}>{candidate.rating}</Text>
                    <Text style={styles.reviewsText}>
                      ({candidate.reviews})
                    </Text>
                  </View>
                  <View style={styles.divider} />
                  <View style={styles.distanceContainer}>
                    <MaterialIcons
                      name="location-on"
                      size={16}
                      color="#9ca3af"
                    />
                    <Text style={styles.distanceText}>
                      {candidate.distance}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Divider */}
            <View style={styles.cardDivider} />

            {/* Actions */}
            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={styles.actionButtonSecondary}
                activeOpacity={0.7}
                onPress={() => navigation.navigate("Profile")}
              >
                <Text style={styles.actionTextSecondary}>Xem hồ sơ</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.actionButtonPrimary,
                  !candidate.recommended && styles.actionButtonPrimaryLight,
                ]}
                activeOpacity={0.8}
              >
                {candidate.recommended && (
                  <MaterialIcons
                    name="handshake"
                    size={18}
                    color={colors.white}
                  />
                )}
                <Text
                  style={[
                    styles.actionTextPrimary,
                    !candidate.recommended && styles.actionTextPrimaryLight,
                  ]}
                >
                  Chọn thợ
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Loading More */}
        <View style={styles.loadingMore}>
          <MaterialIcons name="refresh" size={20} color="#9ca3af" />
          <Text style={styles.loadingText}>Đang tìm thêm ứng viên...</Text>
        </View>
      </ScrollView>

      {/* FAB Filter */}
      <TouchableOpacity
        style={[styles.fab, { bottom: insets.bottom + 24 }]}
        activeOpacity={0.8}
      >
        <MaterialIcons name="filter-list" size={24} color={colors.white} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6f8",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e7eb",
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  headerLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#9ca3af",
    letterSpacing: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
    marginTop: 2,
  },
  headerSpacer: {
    width: 40,
  },
  jobInfoSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: colors.white,
  },
  jobInfoLeft: {
    flex: 1,
  },
  jobInfoTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#101318",
  },
  jobInfoSubtitle: {
    fontSize: 14,
    color: "#9ca3af",
    marginTop: 4,
  },
  avatarStack: {
    flexDirection: "row",
    marginLeft: -12,
  },
  stackAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.white,
    marginLeft: -12,
  },
  stackMore: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
    borderWidth: 2,
    borderColor: colors.white,
    marginLeft: -12,
    alignItems: "center",
    justifyContent: "center",
  },
  stackMoreText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#6b7280",
  },
  scrollContent: {
    padding: 20,
    gap: 20,
  },
  candidateCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    position: "relative",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  recommendedBadge: {
    position: "absolute",
    top: -12,
    right: -8,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: "#f97316",
    shadowColor: "#f97316",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
    zIndex: 10,
  },
  recommendedText: {
    fontSize: 10,
    fontWeight: "800",
    color: colors.white,
  },
  candidateContent: {
    flexDirection: "row",
    gap: 16,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 12,
  },
  specialtyBadge: {
    position: "absolute",
    bottom: -8,
    left: -8,
    backgroundColor: colors.white,
    padding: 4,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  specialtyBadgeInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  specialtyText: {
    fontSize: 10,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  candidateInfo: {
    flex: 1,
    paddingVertical: 4,
    gap: 12,
  },
  candidateHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  candidateName: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  experienceText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9ca3af",
    marginTop: 2,
  },
  experienceTextPrimary: {
    color: colors.primary,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#101318",
  },
  reviewsText: {
    fontSize: 12,
    color: "#9ca3af",
  },
  divider: {
    width: 1,
    height: 12,
    backgroundColor: "#e5e7eb",
  },
  distanceContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  distanceText: {
    fontSize: 12,
    color: "#9ca3af",
  },
  cardDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#e5e7eb",
    marginVertical: 16,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 12,
  },
  actionButtonSecondary: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
  },
  actionTextSecondary: {
    fontSize: 14,
    fontWeight: "700",
    color: "#101318",
  },
  actionButtonPrimary: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  actionButtonPrimaryLight: {
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    shadowOpacity: 0,
    elevation: 0,
  },
  actionTextPrimary: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.white,
  },
  actionTextPrimaryLight: {
    color: colors.primary,
  },
  loadingMore: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
  },
  loadingText: {
    fontSize: 14,
    color: "#9ca3af",
  },
  fab: {
    position: "absolute",
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#101318",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
});
