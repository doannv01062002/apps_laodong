import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";
import { useSwipe } from "../hooks/useSwipe";

type OnboardingScreen3Prop = NativeStackNavigationProp<
  RootStackParamList,
  "Onboarding3"
>;

const { width, height } = Dimensions.get("window");

export default function OnboardingScreen3() {
  const navigation = useNavigation<OnboardingScreen3Prop>();

  const handleFinish = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const swipeResponder = useSwipe({
    onSwipeLeft: handleFinish,
    onSwipeRight: handleBack,
  });

  const fadeInAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const slideUpAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    // Fade in main content
    Animated.timing(fadeInAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Scale animation
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();

    // Slide up animation
    Animated.timing(slideUpAnim, {
      toValue: 0,
      duration: 700,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container} {...swipeResponder.panHandlers}>
      {/* Background grid pattern and blob effect */}
      <View style={styles.backgroundPattern} />

      {/* Background blob */}
      <View style={styles.blobContainer}>
        <View style={styles.blob} />
      </View>

      {/* Top Navigation */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={handleFinish}
          style={styles.skipButton}
          activeOpacity={0.7}
        >
          <Text style={styles.skipText}>Bỏ qua</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeInAnim,
            transform: [{ scale: scaleAnim }, { translateY: slideUpAnim }],
          },
        ]}
      >
        {/* Illustration Container with Card */}
        <View style={styles.illustrationCardContainer}>
          <View style={styles.illustrationCard}>
            <ImageBackground
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwfEj_xr2WpzkE6f56-hBU6HqMx5ZuJvdCOrzwitpD3ggqT7Yp6pAoR_mJBbiBxFqsorUdKQrfdLoSWxwOH93NSY6zGwKuiLewYt9Q-YZuxhVCxptchwZYDQ7LUGtKtDzFYuQilaoCo390WeuMs5HPES7gmRICIQI7RfIoop-Mn-C8ea4fKJpeczzLvOl4s9b0uC5HwUUwXm7UOGXiOM503OTWvALoZpz400OnE0q7Z1A-gYxeE7XGj_qHAHWL_WrdTfwlFlSWk-3S",
              }}
              style={styles.illustration}
              resizeMode="contain"
            />

            {/* Verified Badge */}
            <View style={styles.verifiedBadge}>
              <MaterialIcons name="verified-user" size={16} color="#059669" />
              <Text style={styles.verifiedText}>Đã xác minh</Text>
            </View>
          </View>
        </View>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>An toàn & Tin cậy</Text>
          <View style={styles.textWithHighlight}>
            <Text style={styles.subtitle}>Hệ thống định danh </Text>
            <Text style={styles.subtitleHighlight}>eKYC</Text>
            <Text style={styles.subtitle}>
              {" "}
              giúp đảm bảo an toàn cho cả người làm và người thuê.
            </Text>
          </View>
        </View>
      </Animated.View>

      {/* Footer Navigation */}
      <View style={styles.footer}>
        {/* Page Indicators */}
        <View style={styles.indicatorContainer}>
          <View style={styles.indicator} />
          <View style={styles.indicator} />
          <View style={[styles.indicator, styles.indicatorActive]} />
        </View>

        {/* Start Button */}
        <TouchableOpacity
          onPress={handleFinish}
          style={styles.startButton}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Bắt đầu ngay</Text>
          <MaterialIcons
            name="arrow-forward"
            size={20}
            color={colors.white}
            style={styles.buttonIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
  },
  backgroundPattern: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
    zIndex: 0,
  },
  blobContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  blob: {
    width: width * 0.9,
    height: height * 0.9,
    borderRadius: 9999,
    backgroundColor: "#eff6ff",
    opacity: 0.7,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 8,
    zIndex: 10,
  },
  skipButton: {
    alignSelf: "flex-end",
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  skipText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#6b7280",
    letterSpacing: 0.5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  illustrationCardContainer: {
    width: "100%",
    maxWidth: 340,
    aspectRatio: 1,
    marginBottom: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  illustrationCard: {
    width: "100%",
    height: "100%",
    backgroundColor: colors.white,
    borderRadius: 32,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#f3f4f6",
    padding: 32,
  },
  illustration: {
    width: "100%",
    height: "100%",
  },
  verifiedBadge: {
    position: "absolute",
    bottom: 24,
    alignSelf: "center",
    backgroundColor: "#dcfce7",
    borderRadius: 9999,
    paddingVertical: 8,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#bbf7d0",
  },
  verifiedText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#059669",
    marginLeft: 8,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#121417",
    textAlign: "center",
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  textWithHighlight: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
  },
  subtitle: {
    fontSize: 17,
    fontWeight: "500",
    color: "#4b5563",
    textAlign: "center",
    lineHeight: 26,
  },
  subtitleHighlight: {
    fontSize: 17,
    fontWeight: "700",
    color: "#2e73b8",
    textAlign: "center",
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 8,
    backgroundColor: "#fafafa",
    zIndex: 10,
  },
  indicatorContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",

    marginBottom: 32,
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#d1d5db",
  },
  indicatorActive: {
    width: 32,
    backgroundColor: "#2e73b8",
    borderRadius: 5,
  },
  startButton: {
    width: "100%",
    height: 56,
    backgroundColor: "#2e73b8",
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#2e73b8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.white,
  },
  buttonIcon: {
    marginLeft: 8,
  },
});
