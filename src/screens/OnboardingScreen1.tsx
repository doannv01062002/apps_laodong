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
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";
import { useSwipe } from "../hooks/useSwipe";
import { colors } from "../utils/colors";

type OnboardingScreen1Prop = NativeStackNavigationProp<
  RootStackParamList,
  "Onboarding1"
>;

const { width, height } = Dimensions.get("window");

export default function OnboardingScreen1() {
  const navigation = useNavigation<OnboardingScreen1Prop>();

  const handleNext = () => {
    navigation.navigate("Onboarding2");
  };

  const handleSkip = () => {
    navigation.navigate("Login");
  };

  const swipeResponder = useSwipe({
    onSwipeLeft: handleNext,
  });

  const bounceAnim1 = useRef(new Animated.Value(0)).current;
  const bounceAnim2 = useRef(new Animated.Value(0)).current;
  const fadeInAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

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

    // Bounce animation for first location pin
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim1, {
          toValue: -20,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim1, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Bounce animation for second work pin (delayed)
    setTimeout(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(bounceAnim2, {
            toValue: -20,
            duration: 1200,
            useNativeDriver: true,
          }),
          Animated.timing(bounceAnim2, {
            toValue: 0,
            duration: 1200,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }, 500);
  }, []);

  return (
    <View style={styles.container} {...swipeResponder.panHandlers}>
      {/* Background blob effect */}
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
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Illustration Area with floating icons */}
        <View style={styles.illustrationContainer}>
          {/* Location pin - floating animation */}
          <Animated.View
            style={[
              styles.floatingIcon,
              styles.iconPosition1,
              {
                transform: [{ translateY: bounceAnim1 }],
              },
            ]}
          >
            <View style={styles.iconCard}>
              <MaterialIcons name="location-on" size={32} color="#ef4444" />
            </View>
          </Animated.View>

          {/* Work icon - floating animation */}
          <Animated.View
            style={[
              styles.floatingIcon,
              styles.iconPosition2,
              {
                transform: [{ translateY: bounceAnim2 }],
              },
            ]}
          >
            <View style={styles.iconCard}>
              <MaterialIcons name="work" size={32} color={colors.primary} />
            </View>
          </Animated.View>

          {/* Main illustration image placeholder */}
          <ImageBackground
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDK1r3wvBuXO6E82ExuPlkY69_X7Yc2n6mI7BRUlc84VjN5NLdz1rC96LOjizp3408jP9erRrCndXArUBtrB9tOjsRcAo3MkZsNUS8gRbijXYzwQmlbX57Hq-tFTYtZhx66IQfqTtOlvrbndBh2Djy0nPyZPn6ZYKPJNjbzk4PA75MQb60v0iKyFTpPRPISPoOnHK69WJHrafKRLG5un8-F6_DbVJ4V-xB0GwiBvzmH4LKWcE4Pt8FnLYxjusOsEypCQT0W-lHGWM2q",
            }}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Tìm việc gần bạn</Text>
          <Text style={styles.subtitle}>
            Dễ dàng tìm thấy các công việc phù hợp ngay tại khu vực bạn sinh
            sống.
          </Text>
        </View>
      </Animated.View>

      {/* Footer Navigation */}
      <View style={styles.footer}>
        {/* Page Indicators */}
        <View style={styles.indicatorContainer}>
          <View style={[styles.indicator, styles.indicatorActive]} />
          <View style={styles.indicator} />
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
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  blobContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 0,
  },
  blob: {
    width: width * 1.2,
    height: height * 0.6,
    borderRadius: 9999,
    backgroundColor: "#eff6ff",
    opacity: 0.6,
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
    color: "#64748b",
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
    maxHeight: 320,
    marginBottom: 32,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  illustration: {
    width: "100%",
    height: "100%",
    borderRadius: 24,
  },
  floatingIcon: {
    position: "absolute",
    zIndex: 20,
  },
  iconPosition1: {
    top: "10%",
    left: "10%",
  },
  iconPosition2: {
    bottom: "20%",
    right: "5%",
  },
  iconCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 16,
    maxWidth: 280,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#19202e",
    textAlign: "center",
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#64748b",
    textAlign: "center",
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 16,
    backgroundColor: colors.backgroundLight,
    zIndex: 10,
  },
  indicatorContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 32,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#e2e8f0",
    marginLeft: 4,
    marginRight: 4,
  },
  indicatorActive: {
    width: 32,
    backgroundColor: colors.primary,
  },
  continueButton: {
    width: "100%",
    height: 56,
    backgroundColor: colors.primary,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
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
