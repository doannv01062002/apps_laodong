import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

type Chat = {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread?: number;
  online?: boolean;
  isSystem?: boolean;
};

const mockChats: Chat[] = [
  {
    id: "1",
    name: "Nguyễn Văn A",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDfhJGHstJf7or3UBDN7FT7Ehu0iTk8r7T7DK3XS-hIqAxj3bty7v-8SEm7wVeQv9VdAa8ihl6-eWjEWeeFmWtxkVZ149YB-baT_PaaA1WbmSv40CjENuTVHS_W4OpQJxXVIOKXMTXEUFWBx0H1vMjnrVq9sqBmJ-zIySuVBNW-WHBfJbodRulk8PXbcLlH8I_aK92kCNhukfERxrNoNN8J4Ve8AzGY967wzsIj3LZN1sKQC_rUBxyl9MItbxzbXjXCrr1J21aNH79i",
    lastMessage: "Alo, mai anh có rảnh làm ca sáng không?",
    time: "10:05",
    unread: 1,
    online: true,
  },
  {
    id: "2",
    name: "Công ty Xây dựng Hưng Thịnh",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB7dnl2ZfRxNfioxMJgA_DAddCcC8JQRW1Tgq1sdJpG3htDfFncfXL_dFNclIMAcn73VaxVikgbCPipi5C3wEmSDTf-5NEdUPv54zveNjEix-xy6YSdE6noUT-2jeiHbmBGq3zEFZVdWjBvwa-oXZsm7UW1WFNw45bQDN2szK4Q4Sya67_cf0ouNkZVMlzqACl3KMlX4FZol6BMmbTgw9M33MiT1Agc5gskn1vh8-OvHBMLzeO7TAq6vFabjsv_5OuN3PEjdgtsrIc9",
    lastMessage: "Cảm ơn em, hẹn gặp lại.",
    time: "Hôm qua",
  },
  {
    id: "3",
    name: "Hỗ trợ Việc Làm",
    lastMessage: "Hồ sơ của bạn đã được duyệt.",
    time: "T2",
    isSystem: true,
    avatar: "",
  },
];

export default function ChatListScreen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [searchText, setSearchText] = useState("");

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
        <Text style={styles.headerTitle}>Tin nhắn</Text>
        <TouchableOpacity style={styles.newChatButton} activeOpacity={0.7}>
          <MaterialIcons name="edit-square" size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <MaterialIcons
            name="search"
            size={20}
            color="#9ca3af"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm tin nhắn..."
            placeholderTextColor="#9ca3af"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </View>

      {/* Chat List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 80 },
        ]}
      >
        {mockChats.map((chat) => (
          <TouchableOpacity
            key={chat.id}
            style={styles.chatItem}
            activeOpacity={0.9}
            onPress={() =>
              navigation.navigate("ChatDetail", { chatId: chat.id })
            }
          >
            {/* Avatar */}
            <View style={styles.avatarContainer}>
              {chat.isSystem ? (
                <View style={styles.systemAvatar}>
                  <MaterialIcons
                    name="support-agent"
                    size={32}
                    color={colors.primary}
                  />
                </View>
              ) : (
                <Image source={{ uri: chat.avatar }} style={styles.avatar} />
              )}
              {chat.online && <View style={styles.onlineIndicator} />}
            </View>

            {/* Content */}
            <View style={styles.chatContent}>
              <View style={styles.chatHeader}>
                <Text style={styles.chatName} numberOfLines={1}>
                  {chat.name}
                </Text>
                <Text
                  style={[
                    styles.chatTime,
                    chat.unread ? styles.chatTimeUnread : undefined,
                  ]}
                >
                  {chat.time}
                </Text>
              </View>
              <View style={styles.chatFooter}>
                <Text
                  style={[
                    styles.lastMessage,
                    chat.unread ? styles.lastMessageUnread : undefined,
                  ]}
                  numberOfLines={1}
                >
                  {chat.lastMessage}
                </Text>
                {chat.unread && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{chat.unread}</Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        ))}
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
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: "rgba(249,250,250,0.9)",
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#101318",
  },
  newChatButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 16,
    backgroundColor: "rgba(249,250,250,0.9)",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 48,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: "#101318",
  },
  scrollContent: {
    padding: 20,
    gap: 12,
  },
  chatItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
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
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  systemAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#10b981",
    borderWidth: 2,
    borderColor: colors.white,
  },
  chatContent: {
    flex: 1,
    gap: 4,
  },
  chatHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  chatName: {
    flex: 1,
    fontSize: 17,
    fontWeight: "800",
    color: "#101318",
  },
  chatTime: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9ca3af",
  },
  chatTimeUnread: {
    color: colors.primary,
  },
  chatFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  lastMessage: {
    flex: 1,
    fontSize: 15,
    fontWeight: "500",
    color: "#9ca3af",
  },
  lastMessageUnread: {
    fontWeight: "600",
    color: "#101318",
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  unreadText: {
    fontSize: 11,
    fontWeight: "800",
    color: colors.white,
  },
});
