import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

type BudgetType = "fixed" | "negotiable";

export default function PostJobStep4Screen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [budgetType, setBudgetType] = useState<BudgetType>("fixed");
  const [amount, setAmount] = useState("500.000");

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
        <View style={styles.progressBar}>
          <View style={[styles.progressDot, styles.progressDotActive]} />
          <View style={[styles.progressDot, styles.progressDotActive]} />
          <View style={[styles.progressDot, styles.progressDotActive]} />
          <View style={[styles.progressDot, styles.progressDotActive]} />
        </View>
      </View>

      {/* Main Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 120 },
        ]}
      >
        {/* Summary Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tóm tắt yêu cầu</Text>
          <View style={styles.summaryCard}>
            {/* Decorative gradient */}
            <View style={styles.decorGradient} />

            {/* Job Type */}
            <View style={styles.summaryItem}>
              <View
                style={[
                  styles.summaryIcon,
                  { backgroundColor: "rgba(56, 132, 255, 0.1)" },
                ]}
              >
                <MaterialCommunityIcons
                  name="broom"
                  size={20}
                  color={colors.primary}
                />
              </View>
              <View style={styles.summaryText}>
                <Text style={styles.summaryLabel}>CÔNG VIỆC</Text>
                <Text style={styles.summaryValue}>Dọn dẹp nhà cửa</Text>
                <Text style={styles.summarySubtext}>
                  Vệ sinh cơ bản, 2 phòng ngủ
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            {/* Time */}
            <View style={styles.summaryItem}>
              <View
                style={[
                  styles.summaryIcon,
                  { backgroundColor: "rgba(249, 115, 22, 0.1)" },
                ]}
              >
                <MaterialIcons
                  name="calendar-month"
                  size={20}
                  color="#f97316"
                />
              </View>
              <View style={styles.summaryText}>
                <Text style={styles.summaryLabel}>THỜI GIAN</Text>
                <Text style={styles.summaryValue}>08:00 - 12:00</Text>
                <Text style={styles.summarySubtext}>Thứ Ba, 15/10/2023</Text>
              </View>
            </View>

            <View style={styles.divider} />

            {/* Location */}
            <View style={styles.summaryItem}>
              <View
                style={[
                  styles.summaryIcon,
                  { backgroundColor: "rgba(22, 163, 74, 0.1)" },
                ]}
              >
                <MaterialIcons name="location-on" size={20} color="#16a34a" />
              </View>
              <View style={[styles.summaryText, { flex: 1 }]}>
                <Text style={styles.summaryLabel}>ĐỊA ĐIỂM</Text>
                <Text style={styles.summaryValue}>
                  123 Đường Nguyễn Huệ, P. Bến Nghé, Quận 1, TP.HCM
                </Text>
              </View>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.editButton}>Sửa</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Budget Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ngân sách dự kiến</Text>

          {/* Fixed Price Option */}
          <TouchableOpacity
            style={[
              styles.budgetOption,
              budgetType === "fixed" && styles.budgetOptionSelected,
            ]}
            activeOpacity={0.8}
            onPress={() => setBudgetType("fixed")}
          >
            <View style={styles.budgetHeader}>
              <View style={styles.budgetHeaderLeft}>
                <View style={styles.radioOuter}>
                  {budgetType === "fixed" && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.budgetTitle}>Giá cố định</Text>
              </View>
              <MaterialIcons
                name="payments"
                size={24}
                color={budgetType === "fixed" ? colors.primary : "#9ca3af"}
              />
            </View>
            <Text style={styles.budgetDescription}>
              Bạn đề xuất mức thù lao cụ thể cho công việc này.
            </Text>
            {budgetType === "fixed" && (
              <View style={styles.amountInputContainer}>
                <TextInput
                  style={styles.amountInput}
                  value={amount}
                  onChangeText={setAmount}
                  placeholder="500.000"
                  placeholderTextColor="#9ca3af"
                  keyboardType="numeric"
                />
                <Text style={styles.currencyLabel}>VNĐ</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Negotiable Option */}
          <TouchableOpacity
            style={[
              styles.budgetOption,
              budgetType === "negotiable" && styles.budgetOptionSelected,
            ]}
            activeOpacity={0.8}
            onPress={() => setBudgetType("negotiable")}
          >
            <View style={styles.budgetHeader}>
              <View style={styles.budgetHeaderLeft}>
                <View style={styles.radioOuter}>
                  {budgetType === "negotiable" && (
                    <View style={styles.radioInner} />
                  )}
                </View>
                <Text style={styles.budgetTitle}>Giá thỏa thuận</Text>
              </View>
              <MaterialCommunityIcons
                name="handshake"
                size={24}
                color={budgetType === "negotiable" ? colors.primary : "#9ca3af"}
              />
            </View>
            <Text style={styles.budgetDescription}>
              Để người lao động đề xuất mức giá mong muốn.
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={[styles.bottomCTA, { paddingBottom: insets.bottom + 16 }]}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Tổng chi phí dự kiến</Text>
          <Text style={styles.totalAmount}>
            {budgetType === "fixed" ? `${amount}đ` : "Thỏa thuận"}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.submitButton}
          activeOpacity={0.8}
          onPress={() => {
            // TODO: Submit job posting
            navigation.navigate("HirerHome");
          }}
        >
          <Text style={styles.submitButtonText}>Đăng tin ngay</Text>
          <MaterialIcons name="send" size={20} color={colors.white} />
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
    paddingVertical: 16,
    backgroundColor: colors.white,
    alignItems: "center",
  },
  progressBar: {
    flexDirection: "row",
    gap: 8,
  },
  progressDot: {
    width: 32,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#e5e7eb",
  },
  progressDotActive: {
    backgroundColor: "rgba(56, 132, 255, 0.4)",
  },
  scrollContent: {
    padding: 16,
    gap: 24,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
    paddingHorizontal: 4,
  },
  summaryCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    gap: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    position: "relative",
    overflow: "hidden",
  },
  decorGradient: {
    position: "absolute",
    top: -40,
    right: -40,
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: "rgba(56, 132, 255, 0.05)",
  },
  summaryItem: {
    flexDirection: "row",
    gap: 16,
    zIndex: 10,
  },
  summaryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  summaryText: {
    gap: 2,
  },
  summaryLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#9ca3af",
    letterSpacing: 1,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
  },
  summarySubtext: {
    fontSize: 14,
    color: "#637588",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#e5e7eb",
  },
  editButton: {
    fontSize: 12,
    fontWeight: "800",
    color: colors.primary,
  },
  budgetOption: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  budgetOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: "rgba(56, 132, 255, 0.02)",
  },
  budgetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  budgetHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#d1d5db",
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  budgetTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
  },
  budgetDescription: {
    fontSize: 14,
    color: "#637588",
    paddingLeft: 32,
  },
  amountInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    marginLeft: 32,
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  amountInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  currencyLabel: {
    fontSize: 14,
    fontWeight: "800",
    color: "#637588",
  },
  bottomCTA: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    backgroundColor: colors.white,
    gap: 12,
  },
  totalRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  totalLabel: {
    fontSize: 14,
    color: "#637588",
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: "900",
    color: colors.primary,
  },
  submitButton: {
    height: 48,
    backgroundColor: colors.primary,
    borderRadius: 24,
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
  submitButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.white,
  },
});
