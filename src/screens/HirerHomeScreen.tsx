import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ImageBackground,
  Dimensions,
} from "react-native";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

const { width } = Dimensions.get("window");

type ServiceCategory = {
  id: string;
  icon: string;
  label: string;
  color: string;
  bgColor: string;
};

type Worker = {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  image: string;
  specialtyColor: string;
  specialtyBg: string;
};

const primaryCategories: ServiceCategory[] = [
  {
    id: "1",
    icon: "broom",
    label: "Dọn dẹp",
    color: colors.primary,
    bgColor: "rgba(56, 132, 255, 0.1)",
  },
  {
    id: "2",
    icon: "hammer-wrench",
    label: "Sửa chữa",
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
  },
  {
    id: "3",
    icon: "truck",
    label: "Vận chuyển",
    color: "#16a34a",
    bgColor: "rgba(22, 163, 74, 0.1)",
  },
  {
    id: "4",
    icon: "water",
    label: "Điện nước",
    color: "#9333ea",
    bgColor: "rgba(147, 51, 234, 0.1)",
  },
];

const secondaryCategories: ServiceCategory[] = [
  {
    id: "5",
    icon: "hammer",
    label: "Xây dựng",
    color: "#6b7280",
    bgColor: "rgba(107, 114, 128, 0.1)",
  },
  {
    id: "6",
    icon: "grid",
    label: "Xem thêm",
    color: "#6b7280",
    bgColor: "rgba(107, 114, 128, 0.1)",
  },
];

const featuredWorkers: Worker[] = [
  {
    id: "1",
    name: "Nguyễn Văn A",
    specialty: "Thợ điện lạnh",
    rating: 4.9,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCd9OBRUBcRH8hQpPN0RUUAVSzPvzKUXKqC3dyise89Uol5Y6wainzSnE65CuZ05oyltg0Jj26kt8ezMXeLt7Mw0I1QrY3UUfGVh3RGgkR6dmz1oB4S4KaXuS1LLuzVdIwwfs2_1HfndtAR0hCTnWYxygC98IsmadHijD3ZS4scUAY8Cb4tw3u7umXmsU40cayQ5QdwdcnDuxH5g2IM2vCRxHTq2r8NIkzEso961u10RLvOKsZuiDpyv8DqNapqVTSxfKmscCiqw0Dj",
    specialtyColor: colors.primary,
    specialtyBg: "rgba(56, 132, 255, 0.1)",
  },
  {
    id: "2",
    name: "Trần Thị B",
    specialty: "Giúp việc nhà",
    rating: 4.8,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCU7njKX9MoT-v9r8ZRSyiwmchLeCut7dbQj7cXhCjn1BfAUbhfWNJx39RjG3FGbqwWqN3rVZTvULp0yfTn8VdpnVr74DRKTuPTj2gGx2NwkBsf0rO9EdUdjcv3aUAQDW8x1pa_IqbC2t8sPzXV3DwK_7DFdIulhDSqNnWqlWsa3VpPGDtodXLquF8EfNfhbVaG5Mlszma9MNCFUnu9SXahcZD0IqhQTjtpmDZCsPUaP1n5t80VAoaTB0GVmVMMT4Pyoq9cRkB0vYMz",
    specialtyColor: "#f97316",
    specialtyBg: "rgba(249, 115, 22, 0.1)",
  },
  {
    id: "3",
    name: "Lê Văn C",
    specialty: "Sửa ống nước",
    rating: 5.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD7g9Q3MMNY50_Qk2sE-mlLBaiHOYxYl579ak1aWL4OclPE-HA6vLZc2CU5LXsXysIn03MA6LvqOxkFP7dLYwnV7rD3840DQYsahgBZyvqWTjG3NaaDIOu1tBlQs91F981OL5TMjKntwdCjqjk-WVXyi2J31q3brKtcOHasjiLbjvwszhPmudnGPfbG_mZF9xkQrzkOvDP8bH5sELE8DcouLDKFQKib4DfZznSh5ARiaJiJHMfEz7XtI9ivuHE1U8RH2fKBpRqiYMIM",
    specialtyColor: "#16a34a",
    specialtyBg: "rgba(22, 163, 74, 0.1)",
  },
];

export default function HirerHomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.headerIconCircle}>
            <MaterialIcons
              name="location-on"
              size={20}
              color={colors.primary}
            />
          </View>
          <View style={styles.headerTextBlock}>
            <Text style={styles.headerHint}>Vị trí hiện tại</Text>
            <View style={styles.headerLocationRow}>
              <Text style={styles.headerLocation}>Hồ Chí Minh</Text>
              <MaterialIcons name="expand-more" size={18} color="#637588" />
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={styles.headerNotif}
          onPress={() => navigation.navigate("NotificationCenter")}
          activeOpacity={0.7}
        >
          <MaterialIcons name="notifications-none" size={20} color="#101318" />
          <View style={styles.notifDot} />
        </TouchableOpacity>
      </View>

      {/* Main Scrollable Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Greeting & Headline */}
        <View style={styles.greetingSection}>
          <Text style={styles.greetingText}>Chào buổi sáng, Nam!</Text>
          <Text style={styles.headlineText}>Bạn cần giúp gì{"\n"}hôm nay?</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchWrap}>
          <View style={styles.searchBar}>
            <MaterialIcons
              name="search"
              size={20}
              color={colors.primary}
              style={{ marginLeft: 12 }}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Tìm dịch vụ, thợ..."
              placeholderTextColor="#9ca3af"
            />
          </View>
        </View>

        {/* Service Categories Grid */}
        <View style={styles.categoriesSection}>
          {/* Primary Categories */}
          <View style={styles.categoryGrid}>
            {primaryCategories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={styles.categoryButton}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.categoryIconBox,
                    { backgroundColor: cat.bgColor },
                  ]}
                >
                  <MaterialCommunityIcons
                    name={cat.icon as any}
                    size={28}
                    color={cat.color}
                  />
                </View>
                <Text style={styles.categoryLabel}>{cat.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Secondary Categories */}
          <View style={styles.secondaryCategoryRow}>
            {secondaryCategories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={styles.secondaryCategoryButton}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name={cat.icon as any}
                  size={20}
                  color={cat.color}
                />
                <Text style={styles.secondaryCategoryLabel}>{cat.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Promo Banner */}
        <View style={styles.promoBannerWrap}>
          <View style={styles.promoBanner}>
            <View style={styles.promoBannerContent}>
              <View style={styles.promoBannerText}>
                <Text style={styles.promoBannerTitle}>
                  Cần gấp trong 30 phút?
                </Text>
                <Text style={styles.promoBannerSubtitle}>
                  Đăng việc ngay để tìm thợ nhanh nhất.
                </Text>
              </View>
              <TouchableOpacity
                style={styles.promoBannerButton}
                activeOpacity={0.8}
                onPress={() => navigation.navigate("PostJobStep1")}
              >
                <Text style={styles.promoBannerButtonText}>Đăng tin</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Featured Workers Section */}
        <View style={styles.featuredSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Thợ nổi bật gần bạn</Text>
            <TouchableOpacity style={styles.sectionLink}>
              <Text style={styles.sectionLinkText}>Xem tất cả</Text>
              <MaterialIcons
                name="arrow-forward"
                size={16}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>

          {/* Horizontal Scroll Cards */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.workerCardsContainer}
          >
            {featuredWorkers.map((worker) => (
              <View key={worker.id} style={styles.workerCard}>
                {/* Rating Badge */}
                <View style={styles.ratingBadge}>
                  <MaterialIcons name="star" size={14} color="#eab308" />
                  <Text style={styles.ratingText}>{worker.rating}</Text>
                </View>

                {/* Avatar */}
                <ImageBackground
                  source={{ uri: worker.image }}
                  style={styles.workerAvatar}
                  imageStyle={styles.workerAvatarImage}
                />

                {/* Name */}
                <Text style={styles.workerName}>{worker.name}</Text>

                {/* Specialty */}
                <View
                  style={[
                    styles.specialtyBadge,
                    { backgroundColor: worker.specialtyBg },
                  ]}
                >
                  <Text
                    style={[
                      styles.specialtyText,
                      { color: worker.specialtyColor },
                    ]}
                  >
                    {worker.specialty}
                  </Text>
                </View>

                {/* Action Buttons */}
                <View style={styles.workerActions}>
                  <TouchableOpacity
                    style={styles.chatButton}
                    activeOpacity={0.7}
                  >
                    <MaterialIcons
                      name="chat-bubble-outline"
                      size={20}
                      color="#6b7280"
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.bookButton}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.bookButtonText}>Đặt lịch</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Near You Map Preview */}
        <View style={styles.mapPreviewWrap}>
          <View style={styles.mapPreviewCard}>
            <ImageBackground
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_iluLN19pdRLD0Of7srkPCDrKUdSW19kBCsb31gufy3fDAxi53h-t_IQL6moWWaFxt1bBWODoPwOckTsNFznHw-zS3TUUx3QOOvEIsOn9yEr9JDbjgv_W6uu8lmUt8uiJhyd9isTRQAnMz74fi6QdUSy8TLMkirpX4IJsWzwSPRaJPEtO1tszuaz2Mo3fVK2SphlgUxpj5Qm6qQr6qpioJBv6SAcOW4g2Z9xBoVgJDoMD3GeUcYlK__W5OwnKaKCZNnJ-aIfqbyYJ",
              }}
              style={styles.mapPreviewImage}
              imageStyle={styles.mapPreviewImageStyle}
            />
            <View style={styles.mapPreviewTextBlock}>
              <Text style={styles.mapPreviewTitle}>Khám phá quanh đây</Text>
              <Text style={styles.mapPreviewSubtitle}>
                Hơn 50+ thợ đang online
              </Text>
            </View>
            <View style={styles.mapPreviewIcon}>
              <MaterialIcons name="near-me" size={20} color={colors.primary} />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={[styles.bottomNav, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity style={styles.navItemActive}>
          <MaterialIcons name="home" size={26} color={colors.primary} />
          <Text style={styles.navItemActiveText}>Trang chủ</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("WorkerManagement")}
        >
          <MaterialCommunityIcons
            name="account-hard-hat"
            size={26}
            color="#9ca3af"
          />
          <Text style={styles.navItemText}>Quản lý</Text>
        </TouchableOpacity>

        {/* Central FAB */}
        <TouchableOpacity
          style={styles.fabContainer}
          onPress={() => navigation.navigate("PostJobStep1")}
          activeOpacity={0.8}
        >
          <View style={styles.fab}>
            <MaterialIcons name="add" size={30} color={colors.white} />
          </View>
          <Text style={styles.fabLabel}>Đăng tin</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("ChatList")}
        >
          <View style={styles.messageIconContainer}>
            <MaterialIcons
              name="chat-bubble-outline"
              size={26}
              color="#9ca3af"
            />
            <View style={styles.messageBadge} />
          </View>
          <Text style={styles.navItemText}>Tin nhắn</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("AccountSettings")}
        >
          <MaterialIcons name="person-outline" size={26} color="#9ca3af" />
          <Text style={styles.navItemText}>Tài khoản</Text>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e7eb",
    backgroundColor: "rgba(252,252,253,0.95)",
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  headerIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(56,132,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTextBlock: { gap: 2 },
  headerHint: { fontSize: 12, color: "#9ca3af", fontWeight: "600" },
  headerLocationRow: { flexDirection: "row", alignItems: "center", gap: 2 },
  headerLocation: { fontSize: 16, fontWeight: "800", color: "#101318" },
  headerNotif: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  notifDot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ef4444",
    borderWidth: 2,
    borderColor: colors.white,
  },
  greetingSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  greetingText: {
    fontSize: 14,
    color: "#9ca3af",
    fontWeight: "600",
  },
  headlineText: {
    fontSize: 28,
    fontWeight: "800",
    color: "#101318",
    lineHeight: 34,
    marginTop: 4,
  },
  searchWrap: { paddingHorizontal: 16, paddingVertical: 12 },
  searchBar: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: colors.white,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 12,
    fontSize: 16,
    color: "#101318",
    fontWeight: "600",
  },
  categoriesSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 16,
  },
  categoryGrid: {
    flexDirection: "row",
    gap: 12,
  },
  categoryButton: {
    flex: 1,
    alignItems: "center",
    gap: 8,
  },
  categoryIconBox: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#101318",
  },
  categoryLabelSecondary: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6b7280",
  },
  secondaryCategoryRow: {
    flexDirection: "row",
    gap: 12,
  },
  secondaryCategoryButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  secondaryCategoryLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6b7280",
  },
  promoBannerWrap: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  promoBanner: {
    borderRadius: 16,
    backgroundColor: colors.primary,
    padding: 20,
    overflow: "hidden",
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  promoBannerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  promoBannerText: {
    flex: 1,
  },
  promoBannerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.white,
    marginBottom: 4,
  },
  promoBannerSubtitle: {
    fontSize: 13,
    color: "rgba(255,255,255,0.9)",
    fontWeight: "500",
  },
  promoBannerButton: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  promoBannerButtonText: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.primary,
  },
  featuredSection: {
    paddingTop: 24,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  sectionLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  sectionLinkText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },
  workerCardsContainer: {
    paddingHorizontal: 16,
    gap: 16,
    paddingBottom: 16,
  },
  workerCard: {
    width: 200,
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    padding: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    position: "relative",
  },
  ratingBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(234, 179, 8, 0.1)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#eab308",
  },
  workerAvatar: {
    width: 80,
    height: 80,
    marginBottom: 12,
  },
  workerAvatarImage: {
    borderRadius: 40,
    borderWidth: 2,
    borderColor: colors.white,
  },
  workerName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
    textAlign: "center",
  },
  specialtyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 4,
    marginBottom: 12,
  },
  specialtyText: {
    fontSize: 12,
    fontWeight: "700",
  },
  workerActions: {
    width: "100%",
    flexDirection: "row",
    gap: 8,
    marginTop: "auto",
  },
  chatButton: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  bookButton: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  bookButtonText: {
    fontSize: 13,
    fontWeight: "800",
    color: colors.white,
  },
  mapPreviewWrap: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  mapPreviewCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  mapPreviewImage: {
    width: 64,
    height: 64,
  },
  mapPreviewImageStyle: {
    borderRadius: 12,
  },
  mapPreviewTextBlock: {
    flex: 1,
    gap: 4,
  },
  mapPreviewTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
  },
  mapPreviewSubtitle: {
    fontSize: 13,
    color: "#6b7280",
    fontWeight: "500",
  },
  mapPreviewIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  bottomNav: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    backgroundColor: colors.white,
    paddingTop: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
    elevation: 8,
  },
  navItem: {
    alignItems: "center",
    gap: 4,
  },
  navItemText: {
    fontSize: 10,
    color: "#9ca3af",
    fontWeight: "600",
  },
  navItemActive: {
    alignItems: "center",
    gap: 4,
  },
  navItemActiveText: {
    fontSize: 10,
    color: colors.primary,
    fontWeight: "800",
  },
  fabContainer: {
    alignItems: "center",
    marginTop: -32,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  fabLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: "#6b7280",
    marginTop: 8,
  },
  messageIconContainer: {
    position: "relative",
  },
  messageBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#ef4444",
    borderWidth: 2,
    borderColor: colors.white,
  },
});
