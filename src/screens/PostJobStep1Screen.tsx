import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  Dimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

const { width } = Dimensions.get("window");

type JobCategory = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  bgColor: string;
};

const categories: JobCategory[] = [
  {
    id: "1",
    title: "Vệ sinh",
    subtitle: "Dọn nhà, giặt ủi",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDBSTZAqJ0De9dV1JK8i1NzcvaRL5xbuZa6FTJsOWY74WPqi8QIVYhRGi0_PJHuMa_Mh9ay5togKFCevTNIXHST0-W2F3INKWinZsFXUvR3DC0rVFmyy0ahka9ov0uK8TXWlMY2Ycls46N8byXmKcC4_Nr10BJARgQvFsrR2L9elVtfEfHYvBq53jpwRbNPFqLlUuoJwD0UjhV2o4VTVot55TqevHs9t3sk-5bKKt1CtsJG9-r9pFbcYRjE74CdxwPKygGdSJkrb76K",
    bgColor: "rgba(56, 132, 255, 0.1)",
  },
  {
    id: "2",
    title: "Sửa chữa",
    subtitle: "Điện, nước, gia dụng",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDC37WKuc53UZ9ETGgcWMNFGtA338wzLRdNwl94a_L8wFFUf6IzGP6wsdc9ArQImzudBW7EckEPkRXI9CI4UmJ3uvZ5lxqRdUqlwg9sH6jBaVshHQAyEf0FbnJftY9qeChTGCB04RILTRtDsQZ-bg5QDSj-v9U_swaO8eBh_eNdav5emtgngzQK2Rc5XsqtG2_V60oU6m8TzgfrXMJKkxmCQ70zpWxIeB28OfysH7Ba_u5TyRrCfBnTrmtWaUo5ewdrbTYH3X0VPeNC",
    bgColor: "rgba(249, 115, 22, 0.1)",
  },
  {
    id: "3",
    title: "Giao hàng",
    subtitle: "Ship đồ, đồ ăn",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCRSwrndNzhLtvfrZNXXCuDbm8dKLDC8suhUdCshvNjTPlueTUsfLUaonaRiwDEGrNpQ4ScD5dOJwS6mKUoWCcm8MUhpeOWvie7meuUyqtkQEplKJxlBov1ElGYIvSQFcLgF6F9OqBF28C3RECKzlMaox_8HsSkcfDHKGCD_uSLyNP3JzGHYmYakWyhtnti60qkWRXaLou8Jcog84TtaDtfn89AtHJm15KZ6t23epTCz6VU2xVV_d8po5i87WQrr8SC798EdWFoRzlR",
    bgColor: "rgba(22, 163, 74, 0.1)",
  },
  {
    id: "4",
    title: "Xây dựng",
    subtitle: "Thợ hồ, thợ sơn",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDt5gUB3FY6Ftv5OYX2mAnmeMsCIaHch4OAJByQS95S3NT0bRhGauN7wsOxcdMBdaJagzLnRCo3hZ7mNN0J_n1OJ2BTgvbwp_kSTIFKHyDJrxC7r5054UgoOB_fdYgjV1gsBQoA_NjjJ7ZlGYPMoUzaPiaFJsOnbKtvmRwXz46n4LEq0BwgFz5jsikS6GukqB1uYymEO2SR6WsHSURnJebeNeQkpLgPah3f_B_Tig0mydAVz2IhpyMNWx9m2Ospx0SzFu9tmPy84oN0",
    bgColor: "rgba(107, 114, 128, 0.1)",
  },
  {
    id: "5",
    title: "Bốc xếp",
    subtitle: "Kho bãi, chuyển nhà",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBm_9bI6xf00Otr7nI9DghYO2W9aBjHGqkXiBXVOkOg2OMC2ijev8ZXu1pHEbXt3GaKrBxre4_8SsjbIEATceDPS7lV41tLLCzge5hjGNddJxmmHXPwOMjt1cDPLWsajXfjmnH5Dl6G7utFSl4SDtu2wOxxoKDnDx-re_JE0jh0LOfZGQAwTXNMMR00jZ_8H5TGgTLVakJ_X_6iADZGmZrMmXgxO-qL0qpqrF6b47FzhalegZcmKrb53dPLa8iOCiytZCZctZBv6Ba1",
    bgColor: "rgba(234, 179, 8, 0.1)",
  },
  {
    id: "6",
    title: "Khác",
    subtitle: "Công việc khác",
    image: "",
    bgColor: "rgba(107, 114, 128, 0.1)",
  },
];

export default function PostJobStep1Screen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [selectedCategory, setSelectedCategory] = useState<string>("1");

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
        <Text style={styles.headerTitle}>Đăng việc</Text>
        <TouchableOpacity style={styles.headerButton} activeOpacity={0.7}>
          <Text style={styles.cancelText}>Huỷ</Text>
        </TouchableOpacity>
      </View>

      {/* Progress Indicator */}
      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressStep}>BƯỚC 1/4</Text>
          <Text style={styles.progressLabel}>Chọn loại công việc</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressSegment, styles.progressActive]} />
          <View style={styles.progressSegment} />
          <View style={styles.progressSegment} />
          <View style={styles.progressSegment} />
        </View>
      </View>

      {/* Headline */}
      <View style={styles.headlineSection}>
        <Text style={styles.headlineText}>
          Bạn cần tìm người{"\n"}
          <Text style={styles.headlineHighlight}>làm việc gì?</Text>
        </Text>
      </View>

      {/* Category Grid */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
      >
        <View style={styles.categoryGrid}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryCard,
                selectedCategory === category.id && styles.categoryCardSelected,
              ]}
              activeOpacity={0.9}
              onPress={() => setSelectedCategory(category.id)}
            >
              {/* Selection Checkmark */}
              {selectedCategory === category.id && (
                <View style={styles.checkmark}>
                  <MaterialIcons name="check" size={14} color={colors.white} />
                </View>
              )}

              {/* Image */}
              {category.image ? (
                <ImageBackground
                  source={{ uri: category.image }}
                  style={styles.categoryImage}
                  imageStyle={styles.categoryImageStyle}
                >
                  <View style={styles.imageOverlay} />
                </ImageBackground>
              ) : (
                <View
                  style={[
                    styles.categoryImagePlaceholder,
                    { backgroundColor: category.bgColor },
                  ]}
                >
                  <MaterialIcons name="more-horiz" size={40} color="#9ca3af" />
                </View>
              )}

              {/* Text */}
              <View style={styles.categoryTextBlock}>
                <Text
                  style={[
                    styles.categoryTitle,
                    selectedCategory === category.id &&
                      styles.categoryTitleSelected,
                  ]}
                >
                  {category.title}
                </Text>
                <Text style={styles.categorySubtitle}>{category.subtitle}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={[styles.bottomCTA, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity
          style={styles.nextButton}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("PostJobStep2")}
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
    backgroundColor: "rgba(252,252,253,0.95)",
  },
  headerButton: {
    width: 48,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  cancelText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#637588",
  },
  progressSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  progressHeader: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  progressStep: {
    fontSize: 12,
    fontWeight: "800",
    color: colors.primary,
    letterSpacing: 1,
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9ca3af",
  },
  progressBar: {
    flexDirection: "row",
    gap: 8,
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
  headlineSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headlineText: {
    fontSize: 28,
    fontWeight: "900",
    color: "#101318",
    lineHeight: 34,
  },
  headlineHighlight: {
    color: colors.primary,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  categoryCard: {
    width: (width - 48) / 2,
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    padding: 12,
    gap: 12,
    position: "relative",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  categoryCardSelected: {
    borderWidth: 2,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  checkmark: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  categoryImage: {
    width: "100%",
    aspectRatio: 4 / 3,
  },
  categoryImageStyle: {
    borderRadius: 12,
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.05)",
    borderRadius: 12,
  },
  categoryImagePlaceholder: {
    width: "100%",
    aspectRatio: 4 / 3,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryTextBlock: {
    gap: 2,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  categoryTitleSelected: {
    color: colors.primary,
  },
  categorySubtitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#637588",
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
    height: 52,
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
