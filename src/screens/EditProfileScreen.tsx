import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

type Skill = {
  id: string;
  name: string;
};

export default function EditProfileScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const [fullName, setFullName] = useState("Nguyễn Văn Nam");
  const [email, setEmail] = useState("nam.nguyen@example.com");
  const [address, setAddress] = useState("Quận Bình Thạnh, TP. Hồ Chí Minh");
  const [bio, setBio] = useState(
    "Tôi có 5 năm kinh nghiệm trong lĩnh vực điện dân dụng và nước. Chăm chỉ, thật thà và luôn đúng giờ."
  );
  const [skills, setSkills] = useState<Skill[]>([
    { id: "1", name: "Sửa điện" },
    { id: "2", name: "Lắp đặt máy lạnh" },
    { id: "3", name: "Sửa ống nước" },
  ]);

  const removeSkill = (id: string) => {
    setSkills(skills.filter((skill) => skill.id !== id));
  };

  const handleSave = () => {
    // Handle save logic
    console.log("Saving profile...");
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <MaterialIcons name="arrow-back-ios" size={20} color="#101318" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chỉnh sửa hồ sơ</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
      >
        {/* Profile Photo */}
        <View style={styles.photoSection}>
          <View style={styles.avatarContainer}>
            <Image
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_Y1yFRFBcATaIhk2FSV_Y7-tK17zs2Yc__tRehUND4t8FKRMa1-lvb9YCJ5eVvPNsVded1FV6N0U3K-v54EVKZbPBrE5WB-I3LTE-A6iPNEBruzVNYDgJBPz9wD3lT_y-RJvH03770EaEz76zidYZeNpxmVgeP_lz5EDLWbJTXIqm1ZO1WmRV9HZsTMDZzQ15dr66uHgWvy_yggPvC_x9frbFujCpCtsGDDxjuNh7GoXd3Q1r1uujEy6InNzdYHIuthR3j-u7xUmj",
              }}
              style={styles.avatar}
            />
            <TouchableOpacity style={styles.cameraButton} activeOpacity={0.8}>
              <MaterialIcons
                name="photo-camera"
                size={20}
                color={colors.white}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.changePhotoText}>Thay đổi ảnh đại diện</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.formContainer}>
          {/* Personal Info Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>THÔNG TIN CÁ NHÂN</Text>

            {/* Full Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Họ và tên</Text>
              <TextInput
                style={styles.input}
                placeholder="Nhập họ tên của bạn"
                placeholderTextColor="#9ca3af"
                value={fullName}
                onChangeText={setFullName}
              />
            </View>

            {/* Phone (Read Only) */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Số điện thoại</Text>
              <View style={styles.inputReadOnly}>
                <TextInput
                  style={styles.inputReadOnlyText}
                  value="0912 345 678"
                  editable={false}
                />
                <MaterialIcons name="lock" size={20} color="#9ca3af" />
              </View>
            </View>

            {/* Email */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="Nhập địa chỉ email"
                placeholderTextColor="#9ca3af"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Address */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Địa chỉ</Text>
              <View style={styles.inputWithIcon}>
                <TextInput
                  style={styles.inputWithIconText}
                  placeholder="Nhập địa chỉ hiện tại"
                  placeholderTextColor="#9ca3af"
                  value={address}
                  onChangeText={setAddress}
                />
                <MaterialIcons
                  name="location-on"
                  size={20}
                  color="#9ca3af"
                  style={styles.inputIcon}
                />
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* About Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>GIỚI THIỆU</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Giới thiệu bản thân</Text>
              <TextInput
                style={styles.textarea}
                placeholder="Mô tả kinh nghiệm làm việc, điểm mạnh và mong muốn công việc..."
                placeholderTextColor="#9ca3af"
                value={bio}
                onChangeText={setBio}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                maxLength={500}
              />
              <Text style={styles.charCount}>{bio.length}/500 ký tự</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Skills Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>KỸ NĂNG CHUYÊN MÔN</Text>
              <TouchableOpacity style={styles.addButton} activeOpacity={0.7}>
                <MaterialIcons name="add" size={18} color={colors.primary} />
                <Text style={styles.addButtonText}>Thêm</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.skillsContainer}>
              {skills.map((skill) => (
                <View key={skill.id} style={styles.skillChip}>
                  <Text style={styles.skillText}>{skill.name}</Text>
                  <TouchableOpacity
                    onPress={() => removeSkill(skill.id)}
                    activeOpacity={0.7}
                  >
                    <MaterialIcons
                      name="close"
                      size={16}
                      color="rgba(56, 132, 255, 0.6)"
                    />
                  </TouchableOpacity>
                </View>
              ))}

              {/* Add Skill Placeholder */}
              <TouchableOpacity
                style={styles.addSkillButton}
                activeOpacity={0.7}
              >
                <Text style={styles.addSkillText}>+ Thêm kỹ năng</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Save Button */}
      <View
        style={[
          styles.saveButtonContainer,
          { paddingBottom: insets.bottom + 16 },
        ]}
      >
        <TouchableOpacity
          style={styles.saveButton}
          activeOpacity={0.8}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Lưu thay đổi</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "rgba(255,255,255,0.95)",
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
  headerSpacer: {
    width: 40,
  },
  scrollContent: {
    paddingTop: 32,
  },
  photoSection: {
    alignItems: "center",
    paddingBottom: 24,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 12,
  },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 4,
    borderColor: colors.white,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  cameraButton: {
    position: "absolute",
    bottom: 4,
    right: 4,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  changePhotoText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },
  formContainer: {
    paddingHorizontal: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "800",
    color: "#6b7280",
    letterSpacing: 1,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#101318",
    marginBottom: 6,
    marginLeft: 4,
  },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    fontWeight: "500",
    color: "#101318",
  },
  inputReadOnly: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  inputReadOnlyText: {
    flex: 1,
    fontSize: 16,
    color: "#9ca3af",
    fontWeight: "500",
  },
  inputWithIcon: {
    position: "relative",
  },
  inputWithIconText: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingRight: 44,
    paddingVertical: 14,
    fontSize: 16,
    fontWeight: "500",
    color: "#101318",
  },
  inputIcon: {
    position: "absolute",
    right: 12,
    top: "50%",
    marginTop: -10,
  },
  textarea: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    fontWeight: "500",
    color: "#101318",
    minHeight: 100,
  },
  charCount: {
    fontSize: 12,
    color: "#9ca3af",
    textAlign: "right",
    marginTop: 4,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#e5e7eb",
    marginVertical: 8,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: "rgba(56, 132, 255, 0.05)",
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  skillChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(56, 132, 255, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(56, 132, 255, 0.2)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  skillText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  addSkillButton: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderStyle: "dashed",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  addSkillText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6b7280",
  },
  saveButtonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -4 },
    elevation: 8,
  },
  saveButton: {
    height: 56,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.white,
  },
});
