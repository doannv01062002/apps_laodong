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
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

const { width } = Dimensions.get("window");

export default function VerifyPaymentScreen() {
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
          <MaterialIcons name="arrow-back-ios" size={20} color="#101318" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Xác nhận hoàn thành</Text>
        <View style={styles.headerButton} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 180 },
        ]}
      >
        {/* Job Summary Card */}
        <View style={styles.jobCard}>
          {/* Job Header */}
          <View style={styles.jobHeader}>
            <View style={styles.jobHeaderLeft}>
              <View style={styles.completedBadge}>
                <Text style={styles.completedBadgeText}>Đã hoàn thành</Text>
              </View>
              <Text style={styles.jobTitle}>Vệ sinh máy lạnh (2 bộ)</Text>
              <Text style={styles.jobTime}>Hôm nay, 14:30 PM</Text>
            </View>
            <Image
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBo2jm3dqkGsy-v7Kulv5KRMQeJw5BGJ-sxIc2g5ARVYP71G-pTb1u8sJjLVQh4OsRvbb_2w_xDMbzYsPCNgaR_Zw8h2rwdX3J2WuSJZFnI7KQOQwyrinY3VsbKzfd4Uj9Cuz9vBiMqplPARlouNmtrcoA0nRl-6RJs4UjbVG7h12aYS13OS_k8rd4Ez2gadCA82uk0pcQlJQGWJSJvE0B5XqefCBbZjOaFTkjzDLpgExiIghLJn1HoT48w9HaugcnRBHev3RCfXdwt",
              }}
              style={styles.jobImage}
            />
          </View>

          <View style={styles.divider} />

          {/* Time & Fee Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>THỜI GIAN</Text>
              <View style={styles.statValue}>
                <MaterialIcons
                  name="schedule"
                  size={20}
                  color={colors.primary}
                />
                <Text style={styles.statValueText}>2.5 giờ</Text>
              </View>
            </View>

            <View style={styles.statItem}>
              <Text style={styles.statLabel}>TỔNG PHÍ</Text>
              <View style={styles.statValue}>
                <MaterialIcons
                  name="payments"
                  size={20}
                  color={colors.primary}
                />
                <Text style={styles.statValueText}>350k</Text>
              </View>
            </View>
          </View>

          {/* Worker Profile Mini-Card */}
          <View style={styles.workerCard}>
            <View style={styles.workerAvatarContainer}>
              <Image
                source={{
                  uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBTJn-cLwYs53kV_c_MSyVHuwSbWxtN05B6iOd17ahacuolaPrSCfRYKiprbg5WXHyQODzFtr0fED5i6yagZZHZMU5Gg8WJaZDSGCIGkz5N254X3qUT2y6p1RfzY7yQLOTRyus4ljg71A2Zw9UjHzVuZGPvO7aFE8q4GYnjlBG_1spP8wNBNLB2Q6DSu-ZKaj-lULrtBIaQItnMrFtmAl0ci-IO0A3kbmiVVgpOrVZ96FOEvSj_pxfAELdYyInhpnvyvfg-wDwVMRT",
                }}
                style={styles.workerAvatar}
              />
              <View style={styles.checkBadge}>
                <MaterialIcons name="check" size={10} color={colors.white} />
              </View>
            </View>

            <View style={styles.workerInfo}>
              <View style={styles.workerNameRow}>
                <Text style={styles.workerName}>Nguyễn Văn A</Text>
                <MaterialIcons name="verified" size={14} color="#3b82f6" />
              </View>
              <View style={styles.workerStats}>
                <MaterialIcons name="star" size={12} color="#facc15" />
                <Text style={styles.workerStatsText}>
                  4.8 • Đã làm 120 việc
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.chatButton} activeOpacity={0.8}>
              <MaterialIcons name="chat" size={18} color="#9ca3af" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Proof of Work */}
        <View style={styles.proofSection}>
          <View style={styles.proofHeader}>
            <Text style={styles.proofTitle}>Hình ảnh hoàn thiện</Text>
            <View style={styles.photoBadge}>
              <Text style={styles.photoBadgeText}>3 ảnh</Text>
            </View>
          </View>

          <View style={styles.photoGrid}>
            <View style={styles.photoGridContainer}>
              {/* Main large image */}
              <View style={styles.mainPhoto}>
                <Image
                  source={{
                    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOnrOQllmSUCz7fxhSGPfFLnXG3SsDCBlxCYqnFXDZc5cj6kblsca9y19YDWr1taLE4OerM1hxWVhUyNUrA0YJZymuTMXRPjzcaiOBk7jWGJNeefzj9m1SRDXAzDJAt7Na3fchjd7LlAj3GByCD6XR3NytjkNiJG0YEbpFF468Eh-_unCcDJ5UA7ZaGUKWkeldl5weTdGlZ0xUDz2jEM5ItIRwspKmncspObq9z-wCUSh-oGtRJ_OPIdl9AnTEOP_P9aeXbcGVTlzB",
                  }}
                  style={styles.photoImage}
                  resizeMode="cover"
                />
                <View style={styles.photoLabel}>
                  <Text style={styles.photoLabelText}>Sau khi vệ sinh</Text>
                </View>
              </View>

              {/* Side column images */}
              <View style={styles.sidePhotos}>
                <View style={styles.sidePhoto}>
                  <Image
                    source={{
                      uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKp9x37m2uWK6sMlVgBaDzanSdL53BCtWOS1Kunyh87UlqMk-Esrkr3yM-8KWfMijB1OaEIuuq1SbWlHBghQeTY7N1DGRGDgTBF5sBKH_Io91FscuwlR3fywG28XSl1r68tX7PLQ3vx9_4HfM5En8WQ3ivdKVd6SqCCOJXJeK-qKunndxZOhK_EIzQbhDD010mZ4bJov3p3TVUTSuee-5_nmPa8hJwVyfafeRR_AlLIpH-nEb97Um3jcgorP8-FBUC5aDOq_86xCGR",
                    }}
                    style={styles.photoImage}
                    resizeMode="cover"
                  />
                </View>
                <View style={styles.sidePhoto}>
                  <Image
                    source={{
                      uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuClPmUCx8HbFXbDXAE4XT7jc2TLWnm-_QPXRq6bgxkbe-OS7tJ4uLe07L4PWQ-xNxo8GKLAm_aCHxiTKdtJYCqOkNfoh-4cp0Y5no8l2RCmL3I7noU63MijPQt42MX1Iggtn8mbkWK1i-vZU84_ZBK7L48wJMwC12ze-8Jcfq0h7YjMAPCfdV6JE-rf9aZN56Mno7iD0V--GNrbvT6EFfbjQzEduO-YuRCKSWzCtUTgpQm1MLbUfWYYhTBgGuWPXLOwfsAuv4OI5xbo",
                    }}
                    style={styles.photoImage}
                    resizeMode="cover"
                  />
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Financial Notice */}
        <View style={styles.noticeCard}>
          <MaterialIcons
            name="info"
            size={20}
            color={colors.primary}
            style={styles.noticeIcon}
          />
          <View style={styles.noticeContent}>
            <Text style={styles.noticeTitle}>Giải ngân tự động</Text>
            <Text style={styles.noticeText}>
              Sau khi xác nhận, tiền sẽ được chuyển từ tài khoản tạm giữ đến ví
              của người lao động ngay lập tức.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Footer Actions */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity
          style={styles.confirmButton}
          activeOpacity={0.9}
          onPress={() => navigation.navigate("Evaluate")}
        >
          <MaterialIcons name="check-circle" size={20} color={colors.white} />
          <Text style={styles.confirmButtonText}>Xác nhận & Thanh toán</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.reviewButton} activeOpacity={0.8}>
          <Text style={styles.reviewButtonText}>Cần kiểm tra lại</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9fb",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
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
    color: "#101318",
  },
  scrollContent: {
    padding: 16,
    gap: 24,
  },
  jobCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    gap: 16,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  jobHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
  },
  jobHeaderLeft: {
    flex: 1,
    gap: 4,
  },
  completedBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.2)",
  },
  completedBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#10b981",
  },
  jobTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#101318",
    marginTop: 4,
  },
  jobTime: {
    fontSize: 14,
    color: "#5e708d",
  },
  jobImage: {
    width: 64,
    height: 64,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  divider: {
    height: 1,
    backgroundColor: "#f1f5f9",
  },
  statsRow: {
    flexDirection: "row",
    gap: 16,
  },
  statItem: {
    flex: 1,
    gap: 4,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: "#5e708d",
    letterSpacing: 0.5,
  },
  statValue: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statValueText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  workerCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#f9f9fb",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  workerAvatarContainer: {
    position: "relative",
  },
  workerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  checkBadge: {
    position: "absolute",
    bottom: -4,
    right: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#10b981",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.white,
  },
  workerInfo: {
    flex: 1,
    gap: 2,
  },
  workerNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  workerName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#101318",
  },
  workerStats: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  workerStatsText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#5e708d",
  },
  chatButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  proofSection: {
    gap: 12,
  },
  proofHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  proofTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  photoBadge: {
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  photoBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.primary,
  },
  photoGrid: {
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  photoGridContainer: {
    flexDirection: "row",
    gap: 8,
    height: 192,
  },
  mainPhoto: {
    flex: 2,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  photoImage: {
    width: "100%",
    height: "100%",
  },
  photoLabel: {
    position: "absolute",
    bottom: 8,
    left: 8,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  photoLabelText: {
    fontSize: 10,
    fontWeight: "600",
    color: colors.white,
  },
  sidePhotos: {
    flex: 1,
    gap: 8,
  },
  sidePhoto: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
  },
  noticeCard: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "rgba(56, 132, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(56, 132, 255, 0.1)",
    padding: 16,
    borderRadius: 12,
  },
  noticeIcon: {
    marginTop: 2,
  },
  noticeContent: {
    flex: 1,
    gap: 4,
  },
  noticeTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#101318",
  },
  noticeText: {
    fontSize: 14,
    color: "#5e708d",
    lineHeight: 20,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
    paddingHorizontal: 16,
    paddingTop: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -4 },
    elevation: 8,
    gap: 12,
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
  reviewButton: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: colors.white,
    paddingVertical: 14,
    borderRadius: 12,
  },
  reviewButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#5e708d",
  },
});
