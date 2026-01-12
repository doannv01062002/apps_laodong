import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Dimensions,
  Animated,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Login"
>;

const { width, height } = Dimensions.get("window");

export default function LoginScreen() {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const insets = useSafeAreaInsets();
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const fadeInAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(50)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeInAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideUpAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleContinue = () => {
    if (!phone.trim()) {
      alert("Vui lòng nhập số điện thoại");
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to OTP verification screen (to be created)
      navigation.navigate("OtpVerification", { phone });
    }, 1500);
  };

  const handleSocialLogin = (provider: string) => {
    alert(`Đăng nhập với ${provider}`);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      {/* Background gradient effect */}
      <View style={styles.backgroundGradient} />
      <View style={styles.blobTop} />
      <View style={styles.blobBottom} />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 },
        ]}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Language Toggle */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.languageButton} activeOpacity={0.7}>
            <MaterialIcons name="language" size={16} color="#4b5563" />
            <Text style={styles.languageText}>Tiếng Việt</Text>
            <MaterialIcons name="expand-more" size={16} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* Main Content */}
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeInAnim,
              transform: [{ translateY: slideUpAnim }],
            },
          ]}
        >
          {/* Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logoCard}>
              <MaterialCommunityIcons
                name="handshake"
                size={56}
                color={colors.primary}
              />
            </View>
          </View>

          {/* Header Text */}
          <View style={styles.headerText}>
            <Text style={styles.title}>
              Đăng nhập hoặc{"\n"}
              <Text style={styles.titleHighlight}>Đăng ký tài khoản</Text>
            </Text>
            <Text style={styles.subtitle}>
              Tìm việc làm nhanh, uy tín hoặc tuyển dụng thợ lành nghề chỉ trong
              vài giây.
            </Text>
          </View>

          {/* Phone Input */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Số điện thoại</Text>
            <View style={styles.phoneInputContainer}>
              {/* Country Code */}
              <View style={styles.countryCode}>
                <Text style={styles.flagEmoji}>🇻🇳</Text>
                <Text style={styles.countryCodeText}>+84</Text>
                <MaterialIcons name="expand-more" size={16} color="#9ca3af" />
              </View>

              {/* Phone Input Field */}
              <TextInput
                style={styles.phoneInput}
                placeholder="901 234 567"
                placeholderTextColor="#d1d5db"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
                editable={!isLoading}
              />

              {/* Status Icon */}
              {phone.length > 0 && (
                <MaterialIcons
                  name="smartphone"
                  size={20}
                  color={colors.primary}
                  style={styles.phoneIcon}
                />
              )}
            </View>
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            onPress={handleContinue}
            disabled={isLoading}
            style={[
              styles.continueButton,
              isLoading && styles.continueButtonDisabled,
            ]}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>
              {isLoading ? "Đang xử lý..." : "Tiếp tục"}
            </Text>
            {!isLoading && (
              <MaterialIcons name="arrow-forward" size={20} color="white" />
            )}
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>Hoặc đăng nhập với</Text>
            <View style={styles.divider} />
          </View>

          {/* Social Login Buttons */}
          <View style={styles.socialContainer}>
            <TouchableOpacity
              onPress={() => handleSocialLogin("Google")}
              style={styles.socialButton}
              activeOpacity={0.7}
            >
              <Image
                source={{
                  uri: "https://www.gstatic.com/images/branding/product/1x/googleg_40dp.png",
                }}
                style={styles.socialIcon}
              />
              <Text style={styles.socialButtonText}>Google</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSocialLogin("Facebook")}
              style={styles.socialButton}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons
                name="facebook"
                size={20}
                color="#1877f2"
              />
              <Text style={styles.socialButtonText}>Facebook</Text>
            </TouchableOpacity>
          </View>

          {/* Terms & Conditions */}
          <View style={styles.termsContainer}>
            <Text style={styles.termsText}>
              Bằng việc tiếp tục, bạn đồng ý với{" "}
            </Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.termsLink}>Điều khoản sử dụng</Text>
            </TouchableOpacity>
            <Text style={styles.termsText}> và </Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.termsLink}>Chính sách bảo mật</Text>
            </TouchableOpacity>
            <Text style={styles.termsText}> của chúng tôi.</Text>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 32,
  },
  backgroundGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.backgroundLight,
  },
  blobTop: {
    position: "absolute",
    top: -height * 0.15,
    right: -width * 0.15,
    width: height * 0.4,
    height: height * 0.4,
    borderRadius: height * 0.2,
    backgroundColor: colors.blue100,
    opacity: 0.4,
  },
  blobBottom: {
    position: "absolute",
    bottom: -height * 0.2,
    left: -width * 0.2,
    width: height * 0.5,
    height: height * 0.5,
    borderRadius: height * 0.25,
    backgroundColor: colors.blue100,
    opacity: 0.2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 24,
  },
  languageButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    gap: 6,
  },
  languageText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4b5563",
  },
  content: {
    flex: 1,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  logoCard: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.blue900,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  headerText: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#101318",
    lineHeight: 36,
    marginBottom: 12,
  },
  titleHighlight: {
    color: colors.primary,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: "500",
    color: "#64748b",
    lineHeight: 22,
  },
  formGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 10,
    marginLeft: 4,
  },
  phoneInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 60,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: colors.white,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  countryCode: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#f9fafb",
    borderRightWidth: 1,
    borderRightColor: "#e5e7eb",
    gap: 6,
  },
  flagEmoji: {
    fontSize: 20,
  },
  countryCodeText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#374151",
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: 16,
    fontSize: 16,
    fontWeight: "600",
    color: "#101318",
  },
  phoneIcon: {
    marginRight: 16,
  },
  continueButton: {
    height: 56,
    backgroundColor: colors.primary,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
    gap: 8,
    marginBottom: 24,
  },
  continueButtonDisabled: {
    opacity: 0.6,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.white,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
    gap: 12,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#e5e7eb",
  },
  dividerText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#9ca3af",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  socialContainer: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 32,
  },
  socialButton: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: colors.white,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  socialIcon: {
    width: 20,
    height: 20,
  },
  socialButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#374151",
  },
  termsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 2,
  },
  termsText: {
    fontSize: 12,
    color: "#9ca3af",
    lineHeight: 18,
    textAlign: "center",
  },
  termsLink: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.primary,
    textDecorationLine: "underline",
  },
});
