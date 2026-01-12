import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import type { RootStackParamList } from "../navigation/RootNavigator";

const { width, height } = Dimensions.get("window");

type RouteParams = {
  phone?: string;
};

export default function OtpVerificationScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const params = (route?.params || {}) as RouteParams;
  const phoneLabel = useMemo(() => {
    const p = params.phone?.trim();
    if (!p) return "Số điện thoại";
    // Format to blocks e.g. 098 765 4321 when possible
    const compact = p.replace(/\D/g, "");
    return compact.replace(/(\d{3})(\d{3})(\d+)/, "$1 $2 $3");
  }, [params.phone]);

  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const inputs = useRef<Array<TextInput | null>>([]);
  const [secondsLeft, setSecondsLeft] = useState(59);
  const canResend = secondsLeft === 0;

  useEffect(() => {
    // Countdown timer
    setSecondsLeft(59);
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const formatTime = (s: number) => {
    const mm = Math.floor(s / 60)
      .toString()
      .padStart(2, "0");
    const ss = (s % 60).toString().padStart(2, "0");
    return `${mm}:${ss}`;
  };

  const focusAt = (idx: number) => {
    const ref = inputs.current[idx];
    ref?.focus();
  };

  const onChangeDigit = (val: string, idx: number) => {
    const digit = val.replace(/\D/g, "").slice(0, 1);
    setOtp((prev) => {
      const next = [...prev];
      next[idx] = digit;
      return next;
    });
    if (digit && idx < 5) focusAt(idx + 1);
  };

  const onKeyPress = (e: any, idx: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[idx] && idx > 0) {
      focusAt(idx - 1);
    }
  };

  const handleConfirm = () => {
    const code = otp.join("");
    if (code.length !== 6) {
      alert("Vui lòng nhập đủ 6 số OTP");
      return;
    }
    // TODO: Verify OTP via API
    // On success, go to role selection
    navigation.replace("RoleSelection");
  };

  const handleResend = () => {
    if (!canResend) return;
    // TODO: Call resend API
    setSecondsLeft(59);
    alert("Đã gửi lại mã OTP");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      {/* Background decorative blobs */}
      <View style={styles.ambientTop} />
      <View style={styles.ambientBottom} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={22} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bảo mật</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero Icon */}
        <View style={styles.hero}>
          <View style={styles.heroIconCard}>
            <MaterialCommunityIcons name="lock-reset" size={32} color={colors.primary} />
          </View>
        </View>

        {/* Titles */}
        <View style={styles.titles}>
          <Text style={styles.title}>Xác thực OTP</Text>
          <Text style={styles.subtitle}>
            Mã xác thực 6 số đã được gửi đến số điện thoại
            <Text style={styles.subtitleStrong}> {phoneLabel}</Text>
          </Text>
        </View>

        {/* OTP Inputs */}
        <View style={styles.otpRow}>
          {otp.map((d, idx) => (
            <TextInput
              key={idx}
              ref={(r) => {
                inputs.current[idx] = r;
              }}
              style={styles.otpInput}
              value={d}
              onChangeText={(v) => onChangeDigit(v, idx)}
              keyboardType={Platform.OS === "ios" ? "number-pad" : "numeric"}
              maxLength={1}
              textAlign="center"
              onKeyPress={(e) => onKeyPress(e, idx)}
              autoFocus={idx === 0}
            />
          ))}
        </View>

        {/* Timer / Resend */}
        <View style={styles.timerRow}>
          <View style={styles.timerBadge}>
            <MaterialCommunityIcons name="timer-outline" size={14} color={colors.primary} />
            <Text style={styles.timerText}>{formatTime(secondsLeft)}</Text>
          </View>
          <Text style={styles.resendLine}>
            Không nhận được mã?
            <Text> </Text>
            <Text
              onPress={handleResend}
              style={[styles.resendButton, !canResend && styles.resendDisabled]}
            >
              Gửi lại
            </Text>
          </Text>
        </View>

        {/* Confirm Button */}
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmText}>Xác nhận</Text>
          <MaterialCommunityIcons name="arrow-right" size={20} color={colors.white} />
        </TouchableOpacity>

        {/* Update phone link */}
        <TouchableOpacity style={styles.updatePhoneLink}>
          <Text style={styles.updatePhoneText}>Cập nhật số điện thoại?</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  ambientTop: {
    position: "absolute",
    top: -height * 0.1,
    right: -width * 0.2,
    width: height * 0.35,
    height: height * 0.35,
    borderRadius: height * 0.175,
    backgroundColor: colors.primary,
    opacity: 0.06,
  },
  ambientBottom: {
    position: "absolute",
    bottom: -height * 0.1,
    left: -width * 0.2,
    width: height * 0.3,
    height: height * 0.3,
    borderRadius: height * 0.15,
    backgroundColor: colors.blue300,
    opacity: 0.06,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "android" ? 12 : 16,
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.white,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  headerSpacer: {
    width: 40,
    height: 40,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  hero: {
    alignItems: "center",
    marginTop: 8,
    marginBottom: 24,
  },
  heroIconCard: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "3deg" }],
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  titles: {
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#121517",
    textAlign: "center",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: colors.blue300,
    textAlign: "center",
    lineHeight: 20,
    maxWidth: 320,
  },
  subtitleStrong: {
    color: "#121517",
    fontWeight: "700",
  },
  otpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 12,
    marginBottom: 20,
  },
  otpInput: {
    width: 48,
    height: 56,
    borderRadius: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    fontSize: 20,
    fontWeight: "800",
    color: "#121517",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  timerRow: {
    alignItems: "center",
    marginBottom: 8,
  },
  timerBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 24,
    backgroundColor: "#F9FAFB",
  },
  timerText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#121517",
  },
  resendLine: {
    marginTop: 8,
    fontSize: 13,
    color: colors.blue300,
  },
  resendButton: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
    textDecorationLine: "underline",
  },
  resendDisabled: {
    color: "#9ca3af",
  },
  confirmButton: {
    marginTop: 24,
    height: 56,
    borderRadius: 12,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  confirmText: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.white,
    marginRight: 4,
  },
  updatePhoneLink: {
    marginTop: 16,
    alignItems: "center",
  },
  updatePhoneText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
    textDecorationLine: "underline",
  },
});
