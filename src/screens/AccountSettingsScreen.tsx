import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Switch,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

type SettingItem = {
  icon: string;
  title: string;
  subtitle?: string;
  value?: string;
  showChevron?: boolean;
  onPress?: () => void;
};

export default function AccountSettingsScreen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [darkMode, setDarkMode] = useState(false);

  const accountSettings: SettingItem[] = [
    {
      icon: "person-edit",
      title: "Chỉnh sửa hồ sơ",
      subtitle: "Cập nhật thông tin cá nhân",
      showChevron: true,
      onPress: () => navigation.navigate("EditProfile"),
    },
    {
      icon: "lock-reset",
      title: "Đổi mật khẩu",
      showChevron: true,
    },
  ];

  const preferenceSettings: SettingItem[] = [
    {
      icon: "translate",
      title: "Thiết lập ngôn ngữ",
      value: "Tiếng Việt",
      showChevron: true,
    },
  ];

  const supportSettings: SettingItem[] = [
    {
      icon: "help",
      title: "Trợ giúp & Hỗ trợ",
      showChevron: true,
    },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <MaterialIcons name="arrow-back-ios" size={20} color="#121617" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cài đặt tài khoản</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 20 },
        ]}
      >
        {/* Profile Summary */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <Image
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUYPSIxdJRA9x2pjHQ7deoH-HTakYjqiPB31el1lb-98SRqrMLCOloGCJ3AbKixvRWrZ5r2CWeC3EiU-6jmcYigZVqQViN3sbjxnCqtS6pQjdK6sJVuenDEMuVXk9HTjI--dFyhrfBJBfWU4HWmHArQpY42ycEqQ6iTC0boR7Ox73RWz3egmV0JGsfXZKOjFdqpA-nserg2Z-vbIsZyGPtEioDiQXUJ3k5I0ed3ziAvE4atKxApOimdRQ1X5YJ_6ERVMe3q_Svm3CB",
              }}
              style={styles.avatar}
            />
            <View style={styles.editBadge}>
              <MaterialIcons name="edit" size={10} color={colors.white} />
            </View>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Nguyễn Văn A</Text>
            <Text style={styles.profilePhone}>0912 345 678</Text>
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>ĐÃ XÁC THỰC</Text>
            </View>
          </View>
        </View>

        {/* Settings Groups */}
        <View style={styles.settingsContainer}>
          {/* Account Group */}
          <View style={styles.settingGroup}>
            {accountSettings.map((item, index) => (
              <View key={index}>
                <TouchableOpacity
                  style={styles.settingItem}
                  activeOpacity={0.7}
                  onPress={item.onPress}
                >
                  <View style={styles.settingIcon}>
                    <MaterialIcons
                      name={item.icon as any}
                      size={24}
                      color={colors.primary}
                    />
                  </View>
                  <View style={styles.settingContent}>
                    <Text style={styles.settingTitle}>{item.title}</Text>
                    {item.subtitle && (
                      <Text style={styles.settingSubtitle}>
                        {item.subtitle}
                      </Text>
                    )}
                  </View>
                  {item.showChevron && (
                    <MaterialIcons
                      name="chevron-right"
                      size={24}
                      color="#9ca3af"
                    />
                  )}
                </TouchableOpacity>
                {index < accountSettings.length - 1 && (
                  <View style={styles.divider} />
                )}
              </View>
            ))}
          </View>

          {/* Preferences Group */}
          <View style={styles.settingGroup}>
            {preferenceSettings.map((item, index) => (
              <View key={index}>
                <TouchableOpacity
                  style={styles.settingItem}
                  activeOpacity={0.7}
                  onPress={item.onPress}
                >
                  <View style={styles.settingIcon}>
                    <MaterialIcons
                      name={item.icon as any}
                      size={24}
                      color={colors.primary}
                    />
                  </View>
                  <View style={styles.settingContent}>
                    <Text style={styles.settingTitle}>{item.title}</Text>
                  </View>
                  {item.value && (
                    <Text style={styles.settingValue}>{item.value}</Text>
                  )}
                  {item.showChevron && (
                    <MaterialIcons
                      name="chevron-right"
                      size={24}
                      color="#9ca3af"
                    />
                  )}
                </TouchableOpacity>
                {index < preferenceSettings.length - 1 && (
                  <View style={styles.divider} />
                )}
              </View>
            ))}

            <View style={styles.divider} />

            {/* Dark Mode Toggle */}
            <View style={styles.settingItem}>
              <View style={styles.settingIcon}>
                <MaterialIcons
                  name="dark-mode"
                  size={24}
                  color={colors.primary}
                />
              </View>
              <Text style={styles.settingTitle}>Chế độ tối</Text>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: "#d1d5db", true: colors.primary }}
                thumbColor={colors.white}
              />
            </View>
          </View>

          {/* Support Group */}
          <View style={styles.settingGroup}>
            {supportSettings.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.settingItem}
                activeOpacity={0.7}
                onPress={item.onPress}
              >
                <View style={styles.settingIcon}>
                  <MaterialIcons
                    name={item.icon as any}
                    size={24}
                    color={colors.primary}
                  />
                </View>
                <Text style={styles.settingTitle}>{item.title}</Text>
                {item.showChevron && (
                  <MaterialIcons
                    name="chevron-right"
                    size={24}
                    color="#9ca3af"
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton} activeOpacity={0.8}>
            <MaterialIcons name="logout" size={24} color="#CC3347" />
            <Text style={styles.logoutText}>Đăng xuất</Text>
          </TouchableOpacity>

          {/* Version */}
          <Text style={styles.versionText}>
            Phiên bản 2.4.0 (Build 20231024)
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafa",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "rgba(249,250,250,0.9)",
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
    color: "#121617",
  },
  headerSpacer: {
    width: 40,
  },
  scrollContent: {
    padding: 16,
    gap: 24,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: colors.white,
  },
  editBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  profileInfo: {
    flex: 1,
    gap: 4,
  },
  profileName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#121617",
  },
  profilePhone: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6b7280",
  },
  verifiedBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    marginTop: 4,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#10b981",
    letterSpacing: 0.5,
  },
  settingsContainer: {
    gap: 20,
  },
  settingGroup: {
    backgroundColor: colors.white,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    padding: 16,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  settingContent: {
    flex: 1,
    gap: 2,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#121617",
  },
  settingSubtitle: {
    fontSize: 12,
    color: "#9ca3af",
  },
  settingValue: {
    fontSize: 14,
    color: "#6b7280",
    marginRight: 8,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#e5e7eb",
    marginHorizontal: 16,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#CC3347",
  },
  versionText: {
    fontSize: 12,
    color: "#9ca3af",
    textAlign: "center",
    marginTop: 8,
  },
});
