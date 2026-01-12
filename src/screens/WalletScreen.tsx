import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

type Transaction = {
  id: string;
  title: string;
  date: string;
  amount: string;
  type: "income" | "expense";
  status: "completed" | "pending";
  icon: string;
  iconColor: string;
  iconBg: string;
};

const transactions: Transaction[] = [
  {
    id: "1",
    title: "Sửa ống nước - Anh Hùng",
    date: "20/10/2023 - 10:30",
    amount: "+300.000đ",
    type: "income",
    status: "completed",
    icon: "plumbing",
    iconColor: colors.primary,
    iconBg: "rgba(56, 132, 255, 0.1)",
  },
  {
    id: "2",
    title: "Dọn dẹp nhà cửa - Chị Lan",
    date: "19/10/2023 - 14:00",
    amount: "+500.000đ",
    type: "income",
    status: "completed",
    icon: "cleaning-services",
    iconColor: "#9333ea",
    iconBg: "rgba(147, 51, 234, 0.1)",
  },
  {
    id: "3",
    title: "Rút về Techcombank",
    date: "15/10/2023 - 09:00",
    amount: "-1.000.000đ",
    type: "expense",
    status: "completed",
    icon: "account-balance",
    iconColor: "#6b7280",
    iconBg: "rgba(107, 114, 128, 0.1)",
  },
  {
    id: "4",
    title: "Sơn tường nhà - Anh Ba",
    date: "12/10/2023 - 16:30",
    amount: "+700.000đ",
    type: "income",
    status: "completed",
    icon: "format-paint",
    iconColor: "#f97316",
    iconBg: "rgba(249, 115, 22, 0.1)",
  },
];

export default function WalletScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <MaterialIcons name="arrow-back" size={24} color="#101318" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Ví tiền cá nhân</Text>
        </View>
        <TouchableOpacity style={styles.headerButton} activeOpacity={0.7}>
          <MaterialIcons name="help-outline" size={24} color="#101318" />
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Balance Card */}
        <View style={styles.balanceCardContainer}>
          <View style={styles.balanceCard}>
            {/* Decorative circles */}
            <View style={styles.decorCircle1} />
            <View style={styles.decorCircle2} />

            {/* Content */}
            <View style={styles.balanceContent}>
              <View style={styles.balanceLabel}>
                <MaterialIcons
                  name="account-balance-wallet"
                  size={14}
                  color="rgba(255,255,255,0.9)"
                />
                <Text style={styles.balanceLabelText}>Số dư khả dụng</Text>
              </View>
              <View style={styles.balanceAmountRow}>
                <Text style={styles.balanceAmount}>1.500.000</Text>
                <Text style={styles.balanceCurrency}>đ</Text>
              </View>
              <View style={styles.balanceFooter}>
                <View style={styles.verifiedBadge}>
                  <View style={styles.verifiedDot} />
                  <Text style={styles.verifiedText}>Đã xác thực</Text>
                </View>
                <Text style={styles.accountNumber}>**** 8392</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
            <View style={[styles.actionIcon, styles.actionIconDeposit]}>
              <MaterialIcons name="add" size={20} color={colors.primary} />
            </View>
            <Text style={styles.actionText}>Nạp tiền</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
            <View style={[styles.actionIcon, styles.actionIconWithdraw]}>
              <MaterialIcons name="arrow-outward" size={20} color="#f97316" />
            </View>
            <Text style={styles.actionText}>Rút tiền</Text>
          </TouchableOpacity>
        </View>

        {/* Transactions Section */}
        <View style={styles.transactionsSection}>
          <View style={styles.transactionsHeader}>
            <Text style={styles.sectionTitle}>Lịch sử giao dịch</Text>
            <TouchableOpacity style={styles.viewAllButton} activeOpacity={0.7}>
              <Text style={styles.viewAllText}>Tất cả</Text>
              <MaterialIcons
                name="chevron-right"
                size={16}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>

          {/* Transaction List */}
          <View style={styles.transactionsList}>
            {transactions.map((transaction, index) => (
              <TouchableOpacity
                key={transaction.id}
                style={[
                  styles.transactionCard,
                  index === transactions.length - 1 &&
                    styles.transactionCardLast,
                ]}
                activeOpacity={0.7}
              >
                <View style={styles.transactionLeft}>
                  <View
                    style={[
                      styles.transactionIcon,
                      { backgroundColor: transaction.iconBg },
                    ]}
                  >
                    <MaterialCommunityIcons
                      name={transaction.icon as any}
                      size={24}
                      color={transaction.iconColor}
                    />
                  </View>
                  <View style={styles.transactionInfo}>
                    <Text style={styles.transactionTitle} numberOfLines={1}>
                      {transaction.title}
                    </Text>
                    <Text style={styles.transactionDate}>
                      {transaction.date}
                    </Text>
                    <View style={styles.statusBadge}>
                      <MaterialIcons
                        name="check-circle"
                        size={10}
                        color="#16a34a"
                      />
                      <Text style={styles.statusText}>HOÀN THÀNH</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.transactionRight}>
                  <Text
                    style={[
                      styles.transactionAmount,
                      transaction.type === "income"
                        ? styles.amountIncome
                        : styles.amountExpense,
                    ]}
                  >
                    {transaction.amount}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={[styles.bottomNav, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="work-outline" size={26} color="#9ca3af" />
          <Text style={styles.navItemText}>Việc làm</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItemActive}>
          <MaterialIcons
            name="account-balance-wallet"
            size={26}
            color={colors.primary}
          />
          <Text style={styles.navItemActiveText}>Ví tiền</Text>
        </TouchableOpacity>

        {/* Central FAB */}
        <TouchableOpacity style={styles.fabContainer}>
          <View style={styles.fab}>
            <MaterialIcons
              name="qr-code-scanner"
              size={30}
              color={colors.white}
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="chat-bubble-outline" size={26} color="#9ca3af" />
          <Text style={styles.navItemText}>Tin nhắn</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="person-outline" size={26} color="#9ca3af" />
          <Text style={styles.navItemText}>Cá nhân</Text>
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
    backgroundColor: "rgba(252,252,253,0.9)",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#101318",
  },
  balanceCardContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  balanceCard: {
    position: "relative",
    backgroundColor: colors.primary,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  decorCircle1: {
    position: "absolute",
    top: -40,
    right: -40,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  decorCircle2: {
    position: "absolute",
    bottom: -40,
    left: -40,
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  balanceContent: {
    padding: 24,
    gap: 4,
    zIndex: 10,
  },
  balanceLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    opacity: 0.9,
  },
  balanceLabelText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.white,
  },
  balanceAmountRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
    marginTop: 4,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: "900",
    color: colors.white,
  },
  balanceCurrency: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.white,
    opacity: 0.8,
  },
  balanceFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  verifiedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4ade80",
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.white,
  },
  accountNumber: {
    fontSize: 12,
    fontFamily: "monospace",
    color: colors.white,
    opacity: 0.75,
  },
  actionsGrid: {
    flexDirection: "row",
    gap: 16,
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  actionButton: {
    flex: 1,
    height: 80,
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  actionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  actionIconDeposit: {
    backgroundColor: "rgba(56, 132, 255, 0.1)",
  },
  actionIconWithdraw: {
    backgroundColor: "rgba(249, 115, 22, 0.1)",
  },
  actionText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#101318",
  },
  transactionsSection: {
    paddingHorizontal: 16,
    paddingTop: 32,
  },
  transactionsHeader: {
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
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },
  transactionsList: {
    gap: 12,
  },
  transactionCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  transactionCardLast: {
    opacity: 0.6,
  },
  transactionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    flex: 1,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  transactionInfo: {
    flex: 1,
    gap: 2,
  },
  transactionTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#101318",
  },
  transactionDate: {
    fontSize: 12,
    color: "#637588",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#16a34a",
  },
  transactionRight: {
    alignItems: "flex-end",
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: "800",
  },
  amountIncome: {
    color: "#16a34a",
  },
  amountExpense: {
    color: "#101318",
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
});
