import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

type Message = {
  id: string;
  text: string;
  time: string;
  isMine: boolean;
};

const mockMessages: Message[] = [
  {
    id: "1",
    text: "Chào anh, em xem tin tuyển thợ điện của anh",
    time: "09:30",
    isMine: false,
  },
  {
    id: "2",
    text: "Chào em! Vâng, anh đang cần tuyển gấp",
    time: "09:32",
    isMine: true,
  },
  {
    id: "3",
    text: "Em có 5 năm kinh nghiệm làm điện dân dụng và công nghiệp ạ",
    time: "09:33",
    isMine: false,
  },
  {
    id: "4",
    text: "Tốt quá! Em có thể bắt đầu từ thứ 2 tuần sau được không?",
    time: "09:35",
    isMine: true,
  },
  {
    id: "5",
    text: "Alo, mai anh có rảnh làm ca sáng không?",
    time: "10:05",
    isMine: false,
  },
];

export default function ChatDetailScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [message, setMessage] = useState("");

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={insets.top}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <MaterialIcons name="arrow-back" size={24} color="#101318" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerName}>Nguyễn Văn A</Text>
          <Text style={styles.headerStatus}>Đang hoạt động</Text>
        </View>
        <TouchableOpacity style={styles.moreButton} activeOpacity={0.7}>
          <MaterialIcons name="more-vert" size={24} color="#101318" />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.messagesContent,
          { paddingBottom: insets.bottom + 80 },
        ]}
      >
        {mockMessages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.messageRow,
              msg.isMine ? styles.messageRowMine : styles.messageRowOther,
            ]}
          >
            <View
              style={[
                styles.messageBubble,
                msg.isMine
                  ? styles.messageBubbleMine
                  : styles.messageBubbleOther,
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  msg.isMine ? styles.messageTextMine : styles.messageTextOther,
                ]}
              >
                {msg.text}
              </Text>
            </View>
            <Text style={styles.messageTime}>{msg.time}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Input Bar */}
      <View style={[styles.inputBar, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity style={styles.attachButton} activeOpacity={0.7}>
          <MaterialIcons name="add-circle" size={28} color={colors.primary} />
        </TouchableOpacity>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Nhập tin nhắn..."
            placeholderTextColor="#9ca3af"
            value={message}
            onChangeText={setMessage}
            multiline
          />
        </View>
        <TouchableOpacity
          style={[
            styles.sendButton,
            message.length > 0 && styles.sendButtonActive,
          ]}
          activeOpacity={0.8}
        >
          <MaterialIcons
            name="send"
            size={20}
            color={message.length > 0 ? colors.white : "#9ca3af"}
          />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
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
    backgroundColor: colors.white,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e7eb",
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  headerName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#101318",
  },
  headerStatus: {
    fontSize: 12,
    color: "#10b981",
    marginTop: 2,
  },
  moreButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  messagesContent: {
    padding: 16,
    gap: 16,
  },
  messageRow: {
    maxWidth: "80%",
    gap: 4,
  },
  messageRowMine: {
    alignSelf: "flex-end",
    alignItems: "flex-end",
  },
  messageRowOther: {
    alignSelf: "flex-start",
    alignItems: "flex-start",
  },
  messageBubble: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
  },
  messageBubbleMine: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  messageBubbleOther: {
    backgroundColor: colors.white,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  messageTextMine: {
    color: colors.white,
    fontWeight: "600",
  },
  messageTextOther: {
    color: "#101318",
    fontWeight: "500",
  },
  messageTime: {
    fontSize: 11,
    color: "#9ca3af",
    fontWeight: "600",
  },
  inputBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e5e7eb",
  },
  attachButton: {
    marginBottom: 8,
  },
  inputContainer: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    backgroundColor: "#f3f4f6",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 0,
    justifyContent: "center",
  },
  input: {
    fontSize: 15,
    fontWeight: "500",
    color: "#101318",
    maxHeight: 80,
    paddingVertical: 10,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  sendButtonActive: {
    backgroundColor: colors.primary,
  },
});
