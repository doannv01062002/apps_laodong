import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../utils/colors';
import type { RootStackParamList } from '../navigation/RootNavigator';

const { width, height } = Dimensions.get('window');

export default function StartupScreen() {
  const navigation = useNavigation<any>();
  const progressAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeInAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeInAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Progress bar animation
    const progressAnimation = Animated.timing(progressAnim, {
      toValue: 1,
      duration: 2500,
      useNativeDriver: false,
    });
    
    progressAnimation.start(({ finished }) => {
      // When progress animation completes, navigate to onboarding
      if (finished) {
        setTimeout(() => {
          navigation.replace('Onboarding1');
        }, 500);
      }
    });

    // Pulse animation for logo
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    return () => {
      progressAnimation.reset();
    };
  }, [navigation]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      {/* Background with gradient */}
      <LinearGradient
        colors={[colors.primary, '#2563eb']}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Ambient Effects */}
      <View style={styles.ambientLight1} />
      <View style={styles.ambientLight2} />

      {/* Dot Pattern Overlay */}
      <View style={styles.dotPattern} />

      {/* Main Content */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeInAnim,
            transform: [{ scale: pulseAnim }],
          },
        ]}
      >
        {/* Logo Container */}
        <View style={styles.logoContainer}>
          {/* Outer Rings */}
          <View style={styles.outerRing1} />
          <View style={styles.outerRing2} />

          {/* Main Logo Card */}
          <View style={styles.logoCard}>
            {/* Main Icon */}
            <MaterialCommunityIcons
              name="handshake"
              size={72}
              color={colors.primary}
            />

            {/* Badge 1: Build/Construction */}
            <View style={[styles.badge, styles.badgeTop]}>
              <MaterialCommunityIcons
                name="hammer-wrench"
                size={20}
                color={colors.primary}
              />
            </View>

            {/* Badge 2: Cleaning Service */}
            <View style={[styles.badge, styles.badgeBottom]}>
              <MaterialCommunityIcons
                name="broom"
                size={20}
                color={colors.primary}
              />
            </View>
          </View>
        </View>

        {/* Typography */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Kết Nối Lao Động</Text>
          <View style={styles.divider} />
          <Text style={styles.subtitle}>
            Kết nối việc làm,{'\n'}nâng tầm cuộc sống
          </Text>
        </View>
      </Animated.View>

      {/* Footer */}
      <Animated.View style={[styles.footer, { opacity: fadeInAnim }]}>
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <Animated.View
              style={[
                styles.progressFill,
                { width: progressWidth },
              ]}
            />
          </View>
        </View>

        {/* Trust Indicator */}
        <View style={styles.trustIndicator}>
          <MaterialCommunityIcons
            name="shield-check"
            size={14}
            color={colors.white}
          />
          <Text style={styles.trustText}>SECURE & TRUSTED</Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  ambientLight1: {
    position: 'absolute',
    top: -height * 0.2,
    left: -width * 0.2,
    width: height * 0.5,
    height: height * 0.5,
    borderRadius: height * 0.25,
    backgroundColor: colors.white,
    opacity: 0.1,
  },
  ambientLight2: {
    position: 'absolute',
    bottom: -height * 0.2,
    right: -width * 0.2,
    width: height * 0.4,
    height: height * 0.4,
    borderRadius: height * 0.2,
    backgroundColor: colors.blue300,
    opacity: 0.2,
  },
  dotPattern: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.05,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logoContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  outerRing1: {
    position: 'absolute',
    width: 168,
    height: 168,
    borderRadius: 84,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    opacity: 0.6,
  },
  outerRing2: {
    position: 'absolute',
    width: 216,
    height: 216,
    borderRadius: 108,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    opacity: 0.4,
  },
  logoCard: {
    width: 144,
    height: 144,
    borderRadius: 32,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.blue900,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 12,
  },
  badge: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: colors.primary,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  badgeTop: {
    top: -12,
    right: -12,
  },
  badgeBottom: {
    bottom: -12,
    left: -12,
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.white,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  divider: {
    height: 4,
    width: 48,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginTop: 12,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(219, 234, 254, 0.9)',
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 260,
  },
  footer: {
    paddingBottom: 48,
    paddingHorizontal: 48,
    alignItems: 'center',
  },
  progressContainer: {
    width: '100%',
    maxWidth: 180,
    marginBottom: 24,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: colors.white,
    shadowColor: colors.white,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 12,
  },
  trustIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    opacity: 0.6,
  },
  trustText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.white,
    letterSpacing: 1.2,
    marginLeft: 8,
  },
});
