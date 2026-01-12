import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

type Skill = {
  icon: string;
  name: string;
};

type Certificate = {
  icon: string;
  title: string;
  subtitle: string;
  verified: boolean;
  color: string;
};

type Review = {
  id: string;
  name: string;
  avatar?: string;
  initials?: string;
  rating: number;
  time: string;
  service: string;
  comment: string;
};

const skills: Skill[] = [
  { icon: "construction", name: "Thợ nề" },
  { icon: "format-paint", name: "Sơn nhà" },
  { icon: "bolt", name: "Sửa điện nước" },
  { icon: "water-drop", name: "Chống thấm" },
];

const certificates: Certificate[] = [
  {
    icon: "health-and-safety",
    title: "An toàn lao động",
    subtitle: "Cấp bởi Bộ Xây Dựng • 2023",
    verified: true,
    color: "#10b981",
  },
  {
    icon: "badge",
    title: "Căn cước công dân",
    subtitle: "Đã xác minh danh tính",
    verified: true,
    color: colors.primary,
  },
];

const portfolioImages = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAcTxvpPk32IxeSfCrXr6IvZGq4v7ceIk7hTY_O7DwUTOnh4JDWJLSA16ED4Y1zc9rQ9Sv2NxVYMh3QaZ3m-wtqH2QiTw7XspUlM786hAgOeReZ_yio7SP1WAScOT6MS9tZtLiI9P8muU3xdbB_wzp3joBiTeiijr60qJIfm1NEiCh4DH5YauMTlIVUZupvB5iW-Hjjqzo2QlAWIaMtYNaV1XI0SZCtGewhPvaKsn38LuPR88YM_QoThhmTfV9b0KAoYTLiwTY_5iJj",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDf4Z85zCCibu0YFGUek2KNhTwXgGia21g1USlvb0Kg4wSIcRsuOJhaKSwivbE42yf1JM716J6tpBRRcxPFAEdG6zUetLMOiFuLQjlrmNWjpayJ2g0vPlonHAweusrBSWuUykiLgSG11NigxSyEdmwS66dBeCXinBTno3QfqLSnwaU9k8NTnNBtG6laCpGE2hrxrWmHglCXeWrR02Sfbp0fgPUUj0TupD6B4ivz0wT3Bcy7803JIo-Mqqcn5IQIsmIIJzWiPDAMCbVS",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDZOPyI0Wh02vAz9wzl1LdtX_VIDzO1gxPRFOXcKSaTchqDk4IjSH5Cjl9AvldjuX5Vh49YxKs9buGQ6IC1oPIBtl7RYUfigf86XFslDkV5Kq9h9FSFYke3udkD39-e8rPpqYErQI34PTI6IHbAr_OmaF-FEdiWcv2KlyYrBzZGLWrZzatg18VewwJzh4u3ex9uu8Wv67IPerge1xX6j5H7MPiXBI7jk16mrqNPXnQfjUaMwhEmWZLxPlz2wCJdU6otxhkF78I3DbEM",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB8MrGHuBLvrN6LrZ1RPYEMzOFehdoSwqLhqPEimJfC8thF7I4Gh9Uhdo2XYWIPKvGG4LTRaYs-9KbfTO4J255l4T9J3Jv2nbUDIeJ4G0LOPpIsoG--iWsLx0aR76r6ALFmTMPBLFvd8e-1kqBZGFzDXcNdftXG3_dmf_D5Aaj9fX0Q1_PufJmigbpNuCXHUCW6v7pmwhHIi3iVE1e-77ZXSboy0CmZz82oXwcP05Zj_ZMyxgtd4r_j4U06xEqWQdVt18eQbbY8uwMe",
];

const reviews: Review[] = [
  {
    id: "1",
    name: "Trần Văn B",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC0NE5oIBD7sRXgqFE6iWgOdNs1fqHcJJVwi_sl8gFE_lDdp6MQKBR3GC6qJubiPO8ghPA_NfGfZ03TL4wHxT1z5SM-MLmD8iBiVSwnixnEzYz4YdK4bmreSq1XKVQ_d7iHc_wPVAZrtoWhI7GMam3w1dPZhwJD0BMdduF2umJfXFuPRhjn_Xk60biZtRX-vq04ixMs9duCEJ0W3zJ_hfBhw0UMbkEXvJQkhd575jOgXemch7XISs6A4ydKN22vXofEgIKIyH4YQlhE",
    rating: 5,
    time: "2 ngày trước",
    service: "Sửa ống nước",
    comment:
      "Bác thợ làm việc rất có tâm, nhanh nhẹn và sạch sẽ. Giá cả cũng rất hợp lý so với mặt bằng chung. Sẽ ủng hộ lần sau.",
  },
  {
    id: "2",
    name: "Lê Thị C",
    initials: "LC",
    rating: 4,
    time: "1 tuần trước",
    service: "Sơn nhà",
    comment:
      "Sơn đẹp, kỹ tính, che chắn đồ đạc cẩn thận không bị lem luốc. Tuy nhiên thời gian thi công hơi lâu hơn dự kiến một chút.",
  },
];

const ratingDistribution = [
  { stars: 5, percentage: 78 },
  { stars: 4, percentage: 15 },
  { stars: 3, percentage: 5 },
  { stars: 2, percentage: 2 },
  { stars: 1, percentage: 0 },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const renderStars = (rating: number, size: number = 14) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <MaterialIcons
          key={i}
          name="star"
          size={size}
          color={i <= rating ? "#eab308" : "#d1d5db"}
        />
      );
    }
    return stars;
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
        <Text style={styles.headerTitle}>Hồ sơ năng lực</Text>
        <TouchableOpacity style={styles.headerButton} activeOpacity={0.7}>
          <MaterialIcons name="share" size={24} color="#101318" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
      >
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Image
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwvZ79uwmAWifMqFPMRnmEy0SjYlwc3yxiNK5KsjwLmc5-FtRbvgOz_CZHqzt0UW8tigP4sDxJ1gT58E7MN5WNhN-Csx96MC-upBUfUCmsvUTlVZFxoltQJbV4lK-RyYTS7K_MSPLAE3Q62N0J689DCwFn4JMRdUXyDUvzqcmkrCrXNZYevBEE9EKLhCSmeHbk8I_M2s_2lpoIEB3BTTZr5WYBKAFEX2a_Pb6M4ONE_hl0JA0ix7tYo-cPvZpxLI6S5m61DViBBaYx",
              }}
              style={styles.avatar}
            />
            <View style={styles.onlineBadge}>
              <View style={styles.onlineDot} />
            </View>
          </View>

          <View style={styles.profileInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.profileName}>Nguyễn Văn A</Text>
              <MaterialIcons name="verified" size={20} color={colors.primary} />
            </View>
            <Text style={styles.profileTitle}>Thợ xây dựng & Sửa chữa nhà</Text>

            <View style={styles.badgesRow}>
              <View style={styles.ratingBadge}>
                <MaterialIcons name="star" size={14} color="#eab308" />
                <Text style={styles.ratingText}>4.8</Text>
                <Text style={styles.ratingCount}>(120)</Text>
              </View>
              <View style={styles.verifiedBadge}>
                <MaterialIcons
                  name="verified-user"
                  size={14}
                  color={colors.primary}
                />
                <Text style={styles.verifiedText}>Đã xác thực</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Quick Stats */}
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>5 Năm</Text>
            <Text style={styles.statLabel}>Kinh nghiệm</Text>
          </View>
          <View style={[styles.statItem, styles.statItemBorder]}>
            <Text style={styles.statValue}>98%</Text>
            <Text style={styles.statLabel}>Hoàn thành</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>Hà Nội</Text>
            <Text style={styles.statLabel}>Khu vực</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Skills Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Kỹ năng chuyên môn</Text>
          <View style={styles.skillsContainer}>
            {skills.map((skill, index) => (
              <View key={index} style={styles.skillChip}>
                <MaterialIcons
                  name={skill.icon as any}
                  size={16}
                  color={colors.primary}
                />
                <Text style={styles.skillText}>{skill.name}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Certificates Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Chứng chỉ & Xác minh</Text>
          <View style={styles.certificatesContainer}>
            {certificates.map((cert, index) => (
              <View
                key={index}
                style={[
                  styles.certificateCard,
                  index === 0 && styles.certificateCardGreen,
                ]}
              >
                <View
                  style={[
                    styles.certificateIcon,
                    {
                      backgroundColor:
                        index === 0
                          ? "rgba(16, 185, 129, 0.2)"
                          : "rgba(107, 114, 128, 0.1)",
                    },
                  ]}
                >
                  <MaterialIcons
                    name={cert.icon as any}
                    size={24}
                    color={cert.color}
                  />
                </View>
                <View style={styles.certificateInfo}>
                  <Text style={styles.certificateTitle}>{cert.title}</Text>
                  <Text style={styles.certificateSubtitle}>
                    {cert.subtitle}
                  </Text>
                </View>
                <MaterialIcons
                  name="check-circle"
                  size={24}
                  color={cert.color}
                />
              </View>
            ))}
          </View>
        </View>

        <View style={styles.divider} />

        {/* Portfolio Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Hình ảnh thực tế</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.seeAllText}>Xem tất cả</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.portfolioGrid}>
            {portfolioImages.map((image, index) => (
              <TouchableOpacity
                key={index}
                style={styles.portfolioItem}
                activeOpacity={0.9}
              >
                <Image source={{ uri: image }} style={styles.portfolioImage} />
                {index === 3 && (
                  <View style={styles.portfolioOverlay}>
                    <Text style={styles.portfolioOverlayText}>+12</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.divider} />

        {/* Reviews Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Đánh giá từ khách hàng</Text>

          {/* Rating Summary */}
          <View style={styles.ratingSummary}>
            <View style={styles.ratingLeft}>
              <Text style={styles.ratingBig}>4.8</Text>
              <View style={styles.starsRow}>{renderStars(5, 16)}</View>
              <Text style={styles.reviewCount}>120 đánh giá</Text>
            </View>

            <View style={styles.ratingBars}>
              {ratingDistribution.map((item) => (
                <View key={item.stars} style={styles.ratingBarRow}>
                  <Text style={styles.ratingBarLabel}>{item.stars}</Text>
                  <View style={styles.ratingBarTrack}>
                    <View
                      style={[
                        styles.ratingBarFill,
                        { width: `${item.percentage}%` },
                      ]}
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Individual Reviews */}
          <View style={styles.reviewsList}>
            {reviews.map((review) => (
              <View key={review.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <View style={styles.reviewerInfo}>
                    {review.avatar ? (
                      <Image
                        source={{ uri: review.avatar }}
                        style={styles.reviewerAvatar}
                      />
                    ) : (
                      <View style={styles.reviewerInitials}>
                        <Text style={styles.initialsText}>
                          {review.initials}
                        </Text>
                      </View>
                    )}
                    <View>
                      <Text style={styles.reviewerName}>{review.name}</Text>
                      <Text style={styles.reviewMeta}>
                        {review.time} • {review.service}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.reviewStars}>
                    {renderStars(review.rating)}
                  </View>
                </View>
                <Text style={styles.reviewComment}>{review.comment}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.viewAllButton} activeOpacity={0.8}>
            <Text style={styles.viewAllText}>Xem tất cả 120 đánh giá</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Sticky Action Bar */}
      <View style={[styles.actionBar, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity style={styles.contactButton} activeOpacity={0.8}>
          <MaterialIcons name="call" size={20} color={colors.white} />
          <Text style={styles.contactButtonText}>Liên hệ ngay</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.chatButton} activeOpacity={0.8}>
          <MaterialIcons name="chat-bubble" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "rgba(255,255,255,0.95)",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e7eb",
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
  scrollContent: {
    paddingTop: 24,
  },
  profileHeader: {
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 16,
  },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 4,
    borderColor: colors.white,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  onlineBadge: {
    position: "absolute",
    bottom: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#10b981",
    borderWidth: 4,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  onlineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.white,
  },
  profileInfo: {
    alignItems: "center",
    gap: 8,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  profileName: {
    fontSize: 24,
    fontWeight: "900",
    color: "#101318",
  },
  profileTitle: {
    fontSize: 14,
    color: "#6b7280",
    fontWeight: "500",
  },
  badgesRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 4,
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(234, 179, 8, 0.1)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(234, 179, 8, 0.2)",
  },
  ratingText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#ca8a04",
  },
  ratingCount: {
    fontSize: 12,
    color: "#ca8a04",
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(56, 132, 255, 0.2)",
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.primary,
  },
  divider: {
    height: 8,
    backgroundColor: "#f8f9fa",
  },
  statsGrid: {
    flexDirection: "row",
    paddingVertical: 16,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  statItemBorder: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "#e5e7eb",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  statLabel: {
    fontSize: 12,
    color: "#6b7280",
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
    marginBottom: 12,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  skillChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  skillText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  certificatesContainer: {
    gap: 12,
  },
  certificateCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  certificateCardGreen: {
    backgroundColor: "rgba(16, 185, 129, 0.05)",
    borderColor: "rgba(16, 185, 129, 0.2)",
  },
  certificateIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  certificateInfo: {
    flex: 1,
    gap: 2,
  },
  certificateTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#101318",
  },
  certificateSubtitle: {
    fontSize: 12,
    color: "#6b7280",
  },
  portfolioGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  portfolioItem: {
    width: (width - 44) / 2,
    aspectRatio: 4 / 3,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  portfolioImage: {
    width: "100%",
    height: "100%",
  },
  portfolioOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  portfolioOverlayText: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.white,
  },
  ratingSummary: {
    flexDirection: "row",
    gap: 24,
    padding: 16,
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginBottom: 24,
  },
  ratingLeft: {
    alignItems: "center",
    gap: 4,
    minWidth: 80,
  },
  ratingBig: {
    fontSize: 48,
    fontWeight: "900",
    color: "#101318",
  },
  starsRow: {
    flexDirection: "row",
    gap: 2,
  },
  reviewCount: {
    fontSize: 12,
    color: "#6b7280",
    fontWeight: "600",
  },
  ratingBars: {
    flex: 1,
    gap: 8,
  },
  ratingBarRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  ratingBarLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#101318",
    width: 8,
  },
  ratingBarTrack: {
    flex: 1,
    height: 6,
    backgroundColor: "#e5e7eb",
    borderRadius: 3,
    overflow: "hidden",
  },
  ratingBarFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  reviewsList: {
    gap: 16,
  },
  reviewCard: {
    gap: 8,
    paddingBottom: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e7eb",
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  reviewerInfo: {
    flexDirection: "row",
    gap: 12,
  },
  reviewerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  reviewerInitials: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ddd6fe",
    alignItems: "center",
    justifyContent: "center",
  },
  initialsText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#7c3aed",
  },
  reviewerName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#101318",
  },
  reviewMeta: {
    fontSize: 12,
    color: "#6b7280",
  },
  reviewStars: {
    flexDirection: "row",
    gap: 2,
  },
  reviewComment: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
  },
  viewAllButton: {
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(56, 132, 255, 0.2)",
    backgroundColor: "rgba(56, 132, 255, 0.05)",
    alignItems: "center",
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },
  actionBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -4 },
    elevation: 8,
  },
  contactButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  contactButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.white,
  },
  chatButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
  },
});
