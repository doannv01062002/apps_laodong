import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ImageBackground,
} from "react-native";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

type JobCard = {
  id: string;
  title: string;
  priceLabel: string;
  priceUnit?: string;
  location: string;
  image: string;
  badge?: { label: string; color: string };
  poster?: string;
  posterType?: "person" | "company";
};

const featuredJobs: JobCard[] = [
  {
    id: "1",
    title: "Dọn nhà theo giờ - Căn hộ chung cư",
    priceLabel: "60.000đ",
    priceUnit: "/ giờ",
    location: "1.2km • Quận Cầu Giấy",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDPG9i5jcA-44j2Q_Jto-MDroWC77kNdqXwy-mFuc5AfiIYi3nm0_bsyFjlSXBanbSgQCx8EOnHcz1f9lekTnsCIcEU8QayWczOJwcYoflQNUpYKAjeSLOMm8KoZnmNc1W10YnS1ht4dRZI5mEmD4_ZYH-50hjJ3kr-MFPil636XNVqySlJVsXTT00VWS72w93PnzuVHyPqk_nvV6TTquCrku-pfuWnyMuMP-f42Kt7qra1FC0192dk2FFiFyvDpYUyp_dlttUj_pHE",
    badge: { label: "Mới đăng", color: "#22c55e" },
    poster: "Chị Lan (Chủ nhà)",
    posterType: "person",
  },
  {
    id: "2",
    title: "Phụ hồ công trình dân dụng",
    priceLabel: "350.000đ",
    priceUnit: "/ ngày",
    location: "3.0km • Quận Thanh Xuân",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ9x_bHiDtRKB0M36TQUTVns7PGv_OQ_sT4Fd1yPtzQxeJ-9DUWEc228_7Xyp6s4hn6E53yqxm1n9EhiE0trCYuh3n2puOSUfv0IHVhgJBnWv7tD6emMYjTanzD_NBOOZMdzNssHgMOtXzTv9NnFl-peDuqXaNN01zaWbT1t7hxRquTHCpa6QjYabHMI-KMUDXMjCDtMSTcD9-PI2ImMtAyimWmZ5ZYCmykJ4ZN8fpUdbO0E-KIDPUGmkkM6BjVz8A_OcQqNgVhS9T",
    badge: { label: "Gấp", color: "#f59e0b" },
    poster: "Cty Xây Dựng ABC",
    posterType: "company",
  },
  {
    id: "3",
    title: "Shipper giao hàng nội thành - Xe máy",
    priceLabel: "Thỏa thuận",
    location: "0.5km • Quận Đống Đa",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDrl8Bonclm_jTzVKHxV02I0n3cTNZ3Wmf5V84HAMtlvDeHavDLvo1QPOlZ_tk_BU12j2JrOI92AUzwHyjfutq9uqzu2yWFIHGjpQLsxZNAD8cHUhaI61K6RU9-JaCwwlQ8eI2esx6wjC2sNOlUsE6e6LRfN-M1-KqhV-jEtKFt7JQ4vZiPHRY3Nf9k02BxnU69b6_ke8VrBpmkY6ZTEo-EvyEcG7jpn1l-FtseRWkq1Hp84Kb8aAv3m65-3ICMyIL-7qUcsKk1YC29",
    poster: "Shop Quần Áo Mây",
    posterType: "company",
  },
];

export default function WorkerHomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.headerIconCircle}>
            <MaterialCommunityIcons
              name="map-marker"
              size={20}
              color={colors.primary}
            />
          </View>
          <View style={styles.headerTextBlock}>
            <Text style={styles.headerHint}>Vị trí hiện tại</Text>
            <View style={styles.headerLocationRow}>
              <Text style={styles.headerLocation}>Hà Nội</Text>
              <MaterialCommunityIcons
                name="chevron-down"
                size={18}
                color="#637588"
              />
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={styles.headerNotif}
          onPress={() => navigation.navigate("NotificationCenter")}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons
            name="bell-outline"
            size={20}
            color="#101318"
          />
          <View style={styles.notifDot} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <View style={styles.searchBar}>
          <MaterialCommunityIcons
            name="magnify"
            size={20}
            color="#637588"
            style={{ marginLeft: 12 }}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm việc làm, ngành nghề..."
            placeholderTextColor="#637588"
          />
        </View>
      </View>

      {/* Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
      >
        <TouchableOpacity style={styles.chipActive}>
          <MaterialCommunityIcons
            name="view-grid"
            size={18}
            color={colors.white}
          />
          <Text style={styles.chipActiveText}>Tất cả</Text>
        </TouchableOpacity>
        {[
          { icon: "broom", label: "Giúp việc" },
          { icon: "lightning-bolt", label: "Thợ điện" },
          { icon: "cart", label: "Bốc vác" },
          { icon: "hammer", label: "Thợ xây" },
        ].map((c) => (
          <TouchableOpacity key={c.label} style={styles.chip}>
            <MaterialCommunityIcons
              name={c.icon as any}
              size={18}
              color="#637588"
            />
            <Text style={styles.chipText}>{c.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Main Content Scrollable Area */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Việc làm mới nhất</Text>
          <TouchableOpacity>
            <Text style={styles.sectionLink}>Xem thêm</Text>
          </TouchableOpacity>
        </View>

        <View style={{ paddingHorizontal: 16, gap: 12 }}>
          {featuredJobs.map((job) => (
            <TouchableOpacity
              key={job.id}
              style={styles.card}
              activeOpacity={0.9}
              onPress={() =>
                navigation.navigate("JobDetail", { jobId: job.id })
              }
            >
              <View style={styles.cardTop}>
                <View style={{ flex: 1 }}>
                  <View style={styles.badgesRow}>
                    {job.badge ? (
                      <View
                        style={[
                          styles.badge,
                          { backgroundColor: job.badge.color + "1A" },
                        ]}
                      >
                        <Text
                          style={[styles.badgeText, { color: job.badge.color }]}
                        >
                          {job.badge.label}
                        </Text>
                      </View>
                    ) : null}
                    <Text style={styles.badgeTime}>• 15 phút trước</Text>
                  </View>
                  <Text style={styles.cardTitle}>{job.title}</Text>
                  <View style={styles.metaRow}>
                    <MaterialCommunityIcons
                      name="map-marker"
                      size={16}
                      color="#637588"
                    />
                    <Text style={styles.metaText}>{job.location}</Text>
                  </View>
                  <View style={styles.priceRow}>
                    <Text style={styles.price}>{job.priceLabel}</Text>
                    {job.priceUnit ? (
                      <Text style={styles.priceUnit}>{job.priceUnit}</Text>
                    ) : null}
                  </View>
                </View>
                <View style={styles.cardImageBox}>
                  <ImageBackground
                    source={{ uri: job.image }}
                    style={styles.cardImage}
                  />
                </View>
              </View>
              <View style={styles.divider} />
              <View style={styles.cardBottom}>
                <View style={styles.posterRow}>
                  {job.posterType === "person" ? (
                    <View style={styles.posterAvatar} />
                  ) : (
                    <View style={styles.posterCompany}>
                      <Text style={styles.posterCompanyText}>CT</Text>
                    </View>
                  )}
                  <Text style={styles.posterName}>{job.poster}</Text>
                  {job.posterType === "person" ? (
                    <MaterialCommunityIcons
                      name="check-decagram"
                      size={14}
                      color="#3b82f6"
                    />
                  ) : null}
                </View>
                <TouchableOpacity style={styles.applyBtn}>
                  <Text style={styles.applyText}>Ứng tuyển</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ height: 16 }} />
      </ScrollView>

      {/* Bottom Nav */}
      <View style={[styles.bottomNav, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity style={styles.navItemActive}>
          <MaterialCommunityIcons
            name="home"
            size={26}
            color={colors.primary}
          />
          <Text style={styles.navItemActiveText}>Trang chủ</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("WorkSchedule")}
        >
          <MaterialIcons name="calendar-month" size={26} color="#5e708d" />
          <Text style={styles.navItemText}>Lịch làm</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Wallet")}
        >
          <MaterialCommunityIcons name="wallet" size={26} color="#5e708d" />
          <Text style={styles.navItemText}>Ví tiền</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialCommunityIcons name="account" size={26} color="#5e708d" />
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
  headerHint: { fontSize: 12, color: "#5e708d", fontWeight: "600" },
  headerLocationRow: { flexDirection: "row", alignItems: "center", gap: 2 },
  headerLocation: { fontSize: 18, fontWeight: "800", color: "#101318" },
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
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ef4444",
    borderWidth: 2,
    borderColor: colors.white,
  },
  searchWrap: { paddingHorizontal: 16, paddingVertical: 8 },
  searchBar: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "transparent",
    backgroundColor: colors.white,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  searchInput: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 12,
    fontSize: 16,
    color: "#101318",
    fontWeight: "600",
  },
  chipsRow: {
    paddingHorizontal: 16,
    gap: 10,
    paddingTop: 8,
    paddingBottom: 16,
  },
  chipActive: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    shadowColor: colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  chipActiveText: { color: colors.white, fontSize: 12, fontWeight: "800" },
  chip: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  chipText: { fontSize: 12, fontWeight: "600", color: "#101318" },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: { fontSize: 20, fontWeight: "800", color: "#101318" },
  sectionLink: { fontSize: 13, fontWeight: "700", color: colors.primary },
  card: {
    borderRadius: 16,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    padding: 12,
    gap: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  cardTop: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  badgesRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: { fontSize: 10, fontWeight: "800" },
  badgeTime: { fontSize: 12, color: "#5e708d" },
  cardTitle: { fontSize: 16, fontWeight: "800", color: "#101318" },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  metaText: { fontSize: 12, color: "#5e708d" },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  price: { fontSize: 18, fontWeight: "900", color: colors.primary },
  priceUnit: { fontSize: 12, color: "#5e708d", fontWeight: "600" },
  cardImageBox: {
    width: 96,
    height: 96,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#f3f4f6",
  },
  cardImage: { width: "100%", height: "100%" },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: "#e5e7eb" },
  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  posterRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  posterAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#e5e7eb",
  },
  posterCompany: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
  },
  posterCompanyText: { fontSize: 10, fontWeight: "800", color: "#6b7280" },
  posterName: { fontSize: 12, fontWeight: "700", color: "#101318" },
  applyBtn: {
    height: 36,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: "rgba(56,132,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  applyText: { fontSize: 13, fontWeight: "800", color: colors.primary },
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
    // paddingBottom handled via insets
  },
  navItem: { alignItems: "center" },
  navItemText: { fontSize: 10, color: "#5e708d", fontWeight: "600" },
  navItemActive: { alignItems: "center" },
  navItemActiveText: { fontSize: 10, color: colors.primary, fontWeight: "800" },
});
