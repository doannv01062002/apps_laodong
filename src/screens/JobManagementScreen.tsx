import React, { useState } from "react";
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

type JobPost = {
  id: string;
  title: string;
  status: "active" | "pending" | "completed";
  jobId: string;
  date: string;
  location: string;
  salary: string;
  applicants: number;
  newApplicants: number;
  avatars: string[];
};

const mockJobs: JobPost[] = [
  {
    id: "1",
    title: "Thợ xây dựng công trình dân dụng",
    status: "active",
    jobId: "#JD-8291",
    date: "15/10/2023",
    location: "Quận 1, TP.HCM",
    salary: "500k/ngày",
    applicants: 8,
    newApplicants: 2,
    avatars: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBLdh9fDOKHqaEkBbZIMPdnkyIS9MNWW6P1CzavqFbBSN7pNQkG8HM9YJ8S5mnD193anHBKVxvFFGFlNrTq_TXd_wTrA4H-OtZ62vH4FpnKhwHguq1LTlP6udeLcSFn6JielIUA2uE5Qr_7yU8kul9BjKzV4tprm2rL0WPmREGD-XezqQ82DMFJ3GzC97ldHWIa40Qru_rBr6MEG541MZl9oDN1cn30xDdyLGFfQWUDglZdzo21m_ZFWebVdcgaO13g8zbV6nWkvWVD",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCekf61rA8UnNUPfARpUZHzfGu-Z0ex_Jh371JjqAvfJAEXBr5o8k8uurW0tXivu573j04b-PsHeTOj_0LRkro8HcbvGVlmBFN4pgncVcoXLyi_T8-v93jrC1hX6-JxK8_8L1rTFvrEVJnDR0Esbpn0ypspHfutjjckiFbix40eZgyqaVeQXxe-y9ay_AQGq2sEVBGtREWYJ79DB3n2L6CbGYBqNKHGD_6TF65aEq9FOtS4h_rQv9PAfDJAQIfC929KM-wS6G24RsE9",
    ],
  },
  {
    id: "2",
    title: "Cần tìm 2 thợ sơn nước gấp",
    status: "pending",
    jobId: "#JD-8292",
    date: "12/10/2023",
    location: "Quận 3, TP.HCM",
    salary: "Khoán 3tr",
    applicants: 12,
    newApplicants: 0,
    avatars: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDkiZV1GF22KyLKAWqktMTBwybUn4a-PdF37kaOwXyFtAcxubel76mk_O6aDCtnyUERT6uBBDwUS490u0LXHlt2P0yekL_dtJeXQmCxTRlVcdXeBv6bMvqlcDzwZZClyhPaqW2_5DZ5x0imrW6zIxWmUCRaU5E5-cWHB6Ooqqp9efZ-BkEGV8YOsiBdPDxDYQr79_IWXOmJ_AevtGoS20lB5aEd6uObyBfIzRdDizDyDZwGc9BIne-966cBbETCYRKnv7Jq8zCxh2XQ",
    ],
  },
  {
    id: "3",
    title: "Tuyển nhân viên bốc xếp kho",
    status: "active",
    jobId: "#JD-8293",
    date: "10/10/2023",
    location: "Thủ Đức",
    salary: "35k/giờ",
    applicants: 5,
    newApplicants: 0,
    avatars: [],
  },
];

export default function JobManagementScreen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [activeTab, setActiveTab] = useState<"active" | "completed">("active");

  const activeJobs = mockJobs.filter((j) => j.status !== "completed");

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
        <Text style={styles.headerTitle}>Quản lý tin đăng</Text>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.navigate("PostJobStep1")}
          activeOpacity={0.7}
        >
          <MaterialIcons name="add-circle" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "active" && styles.tabActive]}
          onPress={() => setActiveTab("active")}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "active" && styles.tabTextActive,
            ]}
          >
            Đang tuyển
          </Text>
          {activeTab === "active" && <View style={styles.tabIndicator} />}
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "completed" && styles.tabActive]}
          onPress={() => setActiveTab("completed")}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "completed" && styles.tabTextActive,
            ]}
          >
            Đã xong
          </Text>
          {activeTab === "completed" && <View style={styles.tabIndicator} />}
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 80 },
        ]}
      >
        {/* Summary */}
        <View style={styles.summary}>
          <Text style={styles.summaryText}>
            {activeJobs.length} Tin đang hoạt động
          </Text>
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.7}>
            <MaterialIcons name="tune" size={16} color={colors.primary} />
            <Text style={styles.filterText}>Lọc tin</Text>
          </TouchableOpacity>
        </View>

        {/* Job Cards */}
        <View style={styles.jobsList}>
          {activeJobs.map((job) => (
            <TouchableOpacity
              key={job.id}
              style={styles.jobCard}
              activeOpacity={0.9}
              onPress={() =>
                navigation.navigate("CandidateList", { jobId: job.id })
              }
            >
              <View style={styles.jobCardBorder} />

              {/* Header */}
              <View style={styles.jobCardHeader}>
                <View style={styles.jobCardHeaderLeft}>
                  <View
                    style={[
                      styles.statusBadge,
                      job.status === "active"
                        ? styles.statusBadgeActive
                        : styles.statusBadgePending,
                    ]}
                  >
                    {job.status === "active" && (
                      <View style={styles.pulseDot}>
                        <View style={styles.pulseDotInner} />
                      </View>
                    )}
                    <Text
                      style={[
                        styles.statusText,
                        job.status === "active"
                          ? styles.statusTextActive
                          : styles.statusTextPending,
                      ]}
                    >
                      {job.status === "active"
                        ? "ĐANG TUYỂN"
                        : "ĐANG CHỜ DUYỆT"}
                    </Text>
                  </View>
                  <Text style={styles.jobId}>{job.jobId}</Text>
                </View>
                <TouchableOpacity activeOpacity={0.7}>
                  <MaterialIcons name="more-horiz" size={20} color="#9ca3af" />
                </TouchableOpacity>
              </View>

              {/* Title */}
              <Text style={styles.jobTitle}>{job.title}</Text>

              {/* Info */}
              <View style={styles.jobInfo}>
                <View style={styles.infoItem}>
                  <MaterialIcons
                    name="calendar-today"
                    size={18}
                    color="#9ca3af"
                  />
                  <Text style={styles.infoText}>{job.date}</Text>
                </View>
                <View style={styles.infoItem}>
                  <MaterialIcons name="location-on" size={18} color="#9ca3af" />
                  <Text style={styles.infoText}>{job.location}</Text>
                </View>
                <View style={styles.infoItem}>
                  <MaterialIcons
                    name="attach-money"
                    size={18}
                    color="#9ca3af"
                  />
                  <Text style={styles.infoText}>{job.salary}</Text>
                </View>
              </View>

              {/* Footer */}
              <View style={styles.jobCardFooter}>
                <View style={styles.applicantsInfo}>
                  <View style={styles.avatarStack}>
                    {job.avatars.length > 0 ? (
                      <>
                        {job.avatars.slice(0, 2).map((avatar, index) => (
                          <Image
                            key={index}
                            source={{ uri: avatar }}
                            style={[styles.avatar, { zIndex: 2 - index }]}
                          />
                        ))}
                        {job.applicants > 2 && (
                          <View style={styles.avatarMore}>
                            <Text style={styles.avatarMoreText}>
                              +{job.applicants - 2}
                            </Text>
                          </View>
                        )}
                      </>
                    ) : (
                      <View style={styles.avatarPlaceholder}>
                        <MaterialIcons
                          name="person"
                          size={18}
                          color={colors.primary}
                        />
                      </View>
                    )}
                  </View>
                  <View style={styles.applicantsText}>
                    <Text style={styles.applicantsCount}>
                      {job.applicants} Ứng viên
                    </Text>
                    {job.newApplicants > 0 && (
                      <Text style={styles.newApplicants}>
                        {job.newApplicants} Mới hôm nay
                      </Text>
                    )}
                  </View>
                </View>
                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    job.newApplicants > 0 && styles.actionButtonPrimary,
                  ]}
                  activeOpacity={0.8}
                  onPress={() =>
                    navigation.navigate("CandidateList", { jobId: job.id })
                  }
                >
                  <Text
                    style={[
                      styles.actionButtonText,
                      job.newApplicants > 0 && styles.actionButtonTextPrimary,
                    ]}
                  >
                    {job.newApplicants > 0 ? "Xem danh sách" : "Chi tiết"}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity
        style={[styles.fab, { bottom: insets.bottom + 80 }]}
        onPress={() => navigation.navigate("PostJobStep1")}
        activeOpacity={0.8}
      >
        <MaterialIcons name="add" size={32} color={colors.white} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f2f5",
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
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  tabsContainer: {
    flexDirection: "row",
    backgroundColor: colors.white,
    paddingHorizontal: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    position: "relative",
  },
  tabActive: {},
  tabText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#9ca3af",
  },
  tabTextActive: {
    color: colors.primary,
  },
  tabIndicator: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: colors.primary,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  scrollContent: {
    padding: 16,
  },
  summary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  summaryText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#9ca3af",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  filterText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.primary,
  },
  jobsList: {
    gap: 16,
  },
  jobCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    position: "relative",
    borderWidth: 1,
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  jobCardBorder: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 4,
    height: "100%",
    backgroundColor: colors.primary,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  jobCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  jobCardHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusBadgeActive: {
    backgroundColor: "rgba(56, 132, 255, 0.1)",
  },
  statusBadgePending: {
    backgroundColor: "#f3f4f6",
  },
  pulseDot: {
    width: 8,
    height: 8,
    position: "relative",
  },
  pulseDotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "800",
  },
  statusTextActive: {
    color: colors.primary,
  },
  statusTextPending: {
    color: "#6b7280",
  },
  jobId: {
    fontSize: 12,
    color: "#9ca3af",
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
    marginBottom: 12,
    lineHeight: 24,
  },
  jobInfo: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  infoText: {
    fontSize: 14,
    color: "#637588",
  },
  jobCardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e5e7eb",
    paddingTop: 16,
    marginTop: 8,
  },
  applicantsInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatarStack: {
    flexDirection: "row",
    marginLeft: -4,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.white,
    marginLeft: -8,
  },
  avatarMore: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#f3f4f6",
    borderWidth: 2,
    borderColor: colors.white,
    marginLeft: -8,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarMoreText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#6b7280",
  },
  avatarPlaceholder: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    borderWidth: 2,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  applicantsText: {
    gap: 2,
  },
  applicantsCount: {
    fontSize: 14,
    fontWeight: "800",
    color: "#101318",
  },
  newApplicants: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.primary,
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  actionButtonPrimary: {
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    borderColor: "transparent",
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#101318",
  },
  actionButtonTextPrimary: {
    color: colors.primary,
  },
  fab: {
    position: "absolute",
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
});
