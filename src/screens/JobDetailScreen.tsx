import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  Dimensions,
} from "react-native";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

export default function JobDetailScreen() {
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
          <MaterialIcons name="arrow-back-ios" size={20} color="#101318" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chi tiết Công việc</Text>
        <TouchableOpacity style={styles.headerButton} activeOpacity={0.7}>
          <MaterialIcons name="bookmark-border" size={24} color="#101318" />
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.jobTitle}>Thợ sửa ống nước</Text>

          {/* Price & Time */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>
              300.000đ
              <Text style={styles.priceUnit}>/giờ</Text>
            </Text>
            <View style={styles.dot} />
            <Text style={styles.timePosted}>Đăng 2 giờ trước</Text>
          </View>

          {/* Tags */}
          <View style={styles.tagsRow}>
            <View style={[styles.tag, styles.tagUrgent]}>
              <MaterialIcons
                name="local-fire-department"
                size={16}
                color="#dc2626"
              />
              <Text style={styles.tagTextUrgent}>Gấp</Text>
            </View>
            <View style={[styles.tag, styles.tagFulltime]}>
              <MaterialIcons name="schedule" size={16} color={colors.primary} />
              <Text style={styles.tagTextFulltime}>Toàn thời gian</Text>
            </View>
            <View style={[styles.tag, styles.tagInsured]}>
              <MaterialIcons name="verified-user" size={16} color="#16a34a" />
              <Text style={styles.tagTextInsured}>Có bảo hiểm</Text>
            </View>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Hirer Profile */}
        <View style={styles.hirerSection}>
          <View style={styles.hirerCard}>
            <View style={styles.hirerInfo}>
              <View style={styles.avatarContainer}>
                <ImageBackground
                  source={{
                    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAloBx41pAX2MckxmuYatQ9N8M4021FEkWil1bfdnnESqXnxFy2-umdQdqIiTU580NAo_PA7cYxJ1d095znYr02ChCGOh3N6NnwqLGTNiJin9e0ycGF1f-RI5ymCDFi_IUg1MD-_miwf1J0m08RJXZczlOc-a_ws0-R2Rv-gcCqjocu8i3wjyOBJovN5n9DF8JfTeVC1XcLth5ItBiObryAoaq9ih3b7UOoNvRV01-Xi8YvWv9oCfE9WTwUezA7MewjrOmvVHXcpEa7",
                  }}
                  style={styles.avatar}
                  imageStyle={styles.avatarImage}
                >
                  <View style={styles.onlineDot} />
                </ImageBackground>
              </View>
              <View style={styles.hirerTextBlock}>
                <View style={styles.hirerNameRow}>
                  <Text style={styles.hirerName}>Nguyễn Văn An</Text>
                  <MaterialIcons
                    name="verified"
                    size={14}
                    color={colors.primary}
                  />
                </View>
                <View style={styles.ratingRow}>
                  <MaterialIcons name="star" size={14} color="#eab308" />
                  <Text style={styles.ratingValue}>4.8</Text>
                  <Text style={styles.ratingCount}>(12 đánh giá)</Text>
                </View>
              </View>
            </View>
            <TouchableOpacity style={styles.chatButton} activeOpacity={0.7}>
              <MaterialIcons
                name="chat-bubble-outline"
                size={20}
                color="#101318"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Job Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <MaterialIcons
              name="calendar-month"
              size={20}
              color={colors.primary}
            />
            <Text style={styles.statLabel}>Ngày bắt đầu</Text>
            <Text style={styles.statValue}>Ngay lập tức</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialCommunityIcons
              name="timelapse"
              size={20}
              color={colors.primary}
            />
            <Text style={styles.statLabel}>Thời lượng</Text>
            <Text style={styles.statValue}>Khoảng 2-3 giờ</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="payments" size={20} color={colors.primary} />
            <Text style={styles.statLabel}>Thanh toán</Text>
            <Text style={styles.statValue}>Sau khi xong</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialCommunityIcons
              name="hammer-wrench"
              size={20}
              color={colors.primary}
            />
            <Text style={styles.statLabel}>Dụng cụ</Text>
            <Text style={styles.statValue}>Tự trang bị</Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.descriptionSection}>
          <Text style={styles.sectionTitle}>Mô tả công việc</Text>
          <Text style={styles.descriptionText}>
            Tôi cần tìm một thợ sửa ống nước để xử lý vấn đề rò rỉ nước ở bồn
            rửa bát nhà bếp. Nước bị rò rỉ khá nhiều, gây ẩm mốc tủ bếp.{"\n\n"}
            Tôi đã mua sẵn một số vật tư cơ bản (băng tan, keo dán), nhưng nếu
            cần thay thế linh kiện chuyên dụng, bạn vui lòng báo giá trước. Ưu
            tiên thợ ở khu vực Quận 1 để có thể qua xử lý sớm.
          </Text>
        </View>

        {/* Location */}
        <View style={styles.locationSection}>
          <View style={styles.locationHeader}>
            <Text style={styles.sectionTitle}>Địa điểm</Text>
            <TouchableOpacity style={styles.mapLink} activeOpacity={0.7}>
              <Text style={styles.mapLinkText}>Mở bản đồ</Text>
              <MaterialIcons
                name="open-in-new"
                size={16}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.addressRow}>
            <MaterialIcons
              name="location-on"
              size={20}
              color={colors.primary}
            />
            <View style={styles.addressTextBlock}>
              <Text style={styles.addressMain}>123 Đường Nguyễn Huệ</Text>
              <Text style={styles.addressSub}>
                P. Bến Nghé, Quận 1, TP. Hồ Chí Minh
              </Text>
            </View>
          </View>
          <View style={styles.mapPreview}>
            <ImageBackground
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_iluLN19pdRLD0Of7srkPCDrKUdSW19kBCsb31gufy3fDAxi53h-t_IQL6moWWaFxt1bBWODoPwOckTsNFznHw-zS3TUUx3QOOvEIsOn9yEr9JDbjgv_W6uu8lmUt8uiJhyd9isTRQAnMz74fi6QdUSy8TLMkirpX4IJsWzwSPRaJPEtO1tszuaz2Mo3fVK2SphlgUxpj5Qm6qQr6qpioJBv6SAcOW4g2Z9xBoVgJDoMD3GeUcYlK__W5OwnKaKCZNnJ-aIfqbyYJ",
              }}
              style={styles.mapImage}
              imageStyle={styles.mapImageStyle}
            >
              <View style={styles.mapOverlay} />
              <View style={styles.mapMarker}>
                <MaterialIcons
                  name="location-on"
                  size={24}
                  color={colors.white}
                />
              </View>
            </ImageBackground>
          </View>
        </View>

        {/* Requirements */}
        <View style={styles.requirementsSection}>
          <Text style={styles.sectionTitle}>Yêu cầu</Text>
          <View style={styles.requirementsList}>
            <View style={styles.requirementItem}>
              <View style={styles.checkIcon}>
                <MaterialIcons name="check" size={14} color={colors.primary} />
              </View>
              <Text style={styles.requirementText}>
                Có kinh nghiệm sửa chữa điện nước dân dụng ít nhất 1 năm.
              </Text>
            </View>
            <View style={styles.requirementItem}>
              <View style={styles.checkIcon}>
                <MaterialIcons name="check" size={14} color={colors.primary} />
              </View>
              <Text style={styles.requirementText}>
                Có xe máy đi lại, mang theo đầy đủ dụng cụ sửa chữa.
              </Text>
            </View>
            <View style={styles.requirementItem}>
              <View style={styles.checkIcon}>
                <MaterialIcons name="check" size={14} color={colors.primary} />
              </View>
              <Text style={styles.requirementText}>
                Thái độ lịch sự, dọn dẹp sạch sẽ sau khi làm xong.
              </Text>
            </View>
          </View>
        </View>

        {/* Safety Alert */}
        <View style={styles.safetySection}>
          <View style={styles.safetyAlert}>
            <MaterialIcons name="warning" size={24} color="#f97316" />
            <View style={styles.safetyTextBlock}>
              <Text style={styles.safetyTitle}>Cảnh báo an toàn</Text>
              <Text style={styles.safetyText}>
                Không bao giờ đặt cọc tiền trước khi nhận việc. Hãy báo cáo ngay
                nếu chủ nhà có dấu hiệu lừa đảo.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={[styles.bottomCTA, { paddingBottom: insets.bottom + 16 }]}>
        <View style={styles.ctaInfo}>
          <Text style={styles.ctaLabel}>Tổng thu nhập dự kiến</Text>
          <Text style={styles.ctaPrice}>600k - 900k</Text>
        </View>
        <TouchableOpacity style={styles.applyButton} activeOpacity={0.8}>
          <Text style={styles.applyButtonText}>Ứng tuyển ngay</Text>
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
    backgroundColor: "rgba(255,255,255,0.95)",
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
  },
  heroSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 8,
  },
  jobTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#101318",
    lineHeight: 30,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 12,
  },
  price: {
    fontSize: 20,
    fontWeight: "900",
    color: colors.primary,
  },
  priceUnit: {
    fontSize: 16,
    fontWeight: "600",
    color: "#637588",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#d1d5db",
  },
  timePosted: {
    fontSize: 14,
    fontWeight: "600",
    color: "#637588",
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 16,
  },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  tagUrgent: {
    backgroundColor: "rgba(220, 38, 38, 0.1)",
  },
  tagTextUrgent: {
    fontSize: 12,
    fontWeight: "800",
    color: "#dc2626",
  },
  tagFulltime: {
    backgroundColor: "rgba(56, 132, 255, 0.1)",
  },
  tagTextFulltime: {
    fontSize: 12,
    fontWeight: "800",
    color: colors.primary,
  },
  tagInsured: {
    backgroundColor: "rgba(22, 163, 74, 0.1)",
  },
  tagTextInsured: {
    fontSize: 12,
    fontWeight: "800",
    color: "#16a34a",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#e5e7eb",
    marginVertical: 16,
  },
  hirerSection: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  hirerCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  hirerInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 48,
    height: 48,
  },
  avatarImage: {
    borderRadius: 24,
    borderWidth: 2,
    borderColor: colors.white,
  },
  onlineDot: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#16a34a",
    borderWidth: 2,
    borderColor: colors.white,
  },
  hirerTextBlock: {
    gap: 4,
  },
  hirerNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  hirerName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#101318",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingValue: {
    fontSize: 12,
    fontWeight: "800",
    color: "#101318",
  },
  ratingCount: {
    fontSize: 12,
    color: "#637588",
  },
  chatButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
  },
  statsGrid: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statCard: {
    width: (width - 52) / 2,
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#637588",
    fontWeight: "600",
  },
  statValue: {
    fontSize: 14,
    fontWeight: "800",
    color: "#101318",
  },
  descriptionSection: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 22,
    color: "#637588",
  },
  locationSection: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  locationHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  mapLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  mapLinkText: {
    fontSize: 12,
    fontWeight: "800",
    color: colors.primary,
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 16,
  },
  addressTextBlock: {
    flex: 1,
    gap: 4,
  },
  addressMain: {
    fontSize: 14,
    fontWeight: "800",
    color: "#101318",
  },
  addressSub: {
    fontSize: 12,
    color: "#637588",
  },
  mapPreview: {
    width: "100%",
    height: 160,
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
  },
  mapImage: {
    width: "100%",
    height: "100%",
  },
  mapImageStyle: {
    opacity: 0.8,
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.1)",
  },
  mapMarker: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginTop: -24,
    marginLeft: -12,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  requirementsSection: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  requirementsList: {
    gap: 12,
  },
  requirementItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  checkIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  requirementText: {
    flex: 1,
    fontSize: 14,
    color: "#637588",
    lineHeight: 20,
  },
  safetySection: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    paddingBottom: 16,
  },
  safetyAlert: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "rgba(249, 115, 22, 0.1)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(249, 115, 22, 0.2)",
    padding: 16,
  },
  safetyTextBlock: {
    flex: 1,
    gap: 4,
  },
  safetyTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#ea580c",
  },
  safetyText: {
    fontSize: 12,
    color: "#ea580c",
    lineHeight: 18,
    opacity: 0.9,
  },
  bottomCTA: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    paddingHorizontal: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    backgroundColor: colors.white,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
    elevation: 8,
  },
  ctaInfo: {
    gap: 4,
  },
  ctaLabel: {
    fontSize: 12,
    color: "#637588",
    fontWeight: "600",
  },
  ctaPrice: {
    fontSize: 18,
    fontWeight: "900",
    color: colors.primary,
  },
  applyButton: {
    flex: 1,
    height: 48,
    backgroundColor: colors.primary,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.white,
  },
});
