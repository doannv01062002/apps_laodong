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
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../utils/colors";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";
import { useSwipe } from "../hooks/useSwipe";

type OnboardingScreen2Prop = NativeStackNavigationProp<
  RootStackParamList,
  "Onboarding2"
>;

const { width, height } = Dimensions.get("window");

export default function OnboardingScreen2() {
  const navigation = useNavigation<OnboardingScreen2Prop>();

  const handleNext = () => {
    navigation.navigate("Onboarding3");
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSkip = () => {
    navigation.navigate("Login");
  };

  const swipeResponder = useSwipe({
    onSwipeLeft: handleNext,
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
      {/* Background gradient blob */}
      <View style={styles.blobContainer}>
        <View style={styles.blob} />
      </View>

      {/* Top Navigation */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={handleSkip}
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
        {/* Illustration Area */}
        <View style={styles.illustrationContainer}>
          <ImageBackground
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQ2K5zn0AXjk9IWSckGrVllkUM66U-m_pA51oG9YbY6EbTiHiCOkRH7p2lWejElzHIKH76jlgiQTgeNNHCO1FINNtDmW5o1nVkPg0yw4VPPiT9znZfWeLTY1Fb2Zl8ZCT8BbFkeHiPgLsNCHEN8A5TN8ecDLLar4dat_EZIcOzFbd9UxmZ_AlIo2UT_ikGFeumZPl090HQ1kLRvnAaprmrX0G8tTQFpiRDSoE9VBYFzENGOGVn_ixJ1LWNH3qYxPxlJkLgHv26JnDi",
            }}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Thu nhập hấp dẫn</Text>
          <Text style={styles.subtitle}>
            Nhận lương xứng đáng và thanh toán sòng phẳng ngay sau khi hoàn
            thành công việc.
          </Text>
        </View>
      </Animated.View>

      {/* Footer Navigation */}
      <View style={styles.footer}>
        {/* Page Indicators */}
        <View style={styles.indicatorContainer}>
          <View style={styles.indicator} />
          <View style={[styles.indicator, styles.indicatorActive]} />
          <View style={styles.indicator} />
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          onPress={handleNext}
          style={styles.continueButton}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Tiếp tục</Text>
          <MaterialIcons
            name="arrow-forward"
            size={20}
            color={colors.white}
            style={styles.buttonIcon}
          />
        </TouchableOpacity>

        {/* Safe area spacer for iOS home indicator */}
        <View style={styles.safeAreaSpacer} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f8",
  },
  blobContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 0,
  },
  blob: {
    width: width * 1.2,
    height: height * 0.8,
    borderRadius: 9999,
    backgroundColor: "#eff6ff",
    opacity: 0.7,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 8,
    zIndex: 10,
  },
  skipButton: {
    alignSelf: "flex-end",
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  skipText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#647887",
    letterSpacing: 0.5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  illustrationContainer: {
    width: "100%",
    aspectRatio: 1,
    maxHeight: 380,
    marginBottom: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  illustration: {
    width: "100%",
    height: "100%",
    borderRadius: 24,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#111517",
    textAlign: "center",
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#647887",
    textAlign: "center",
    lineHeight: 26,
    maxWidth: 280,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 24,
    backgroundColor: "#f7f7f8",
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
    backgroundColor: "#dce1e5",
    marginLeft: 6,
    marginRight: 6,
  },
  indicatorActive: {
    width: 32,
    backgroundColor: "#1d81c9",
    borderRadius: 5,
  },
  continueButton: {
    width: "100%",
    height: 56,
    backgroundColor: "#1d81c9",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#1d81c9",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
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
  safeAreaSpacer: {
    height: 4,
  },
});
