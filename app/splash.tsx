// app/splash.tsx
import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
  withSequence,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { router } from 'expo-router';
import { Colors } from '../constants/theme';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  // Opacity values
  const opacityLU = useSharedValue(0);
  const opacityFRUIT = useSharedValue(0);
  const opacityLeaf = useSharedValue(0);
  const opacityTagline = useSharedValue(0);

  // Scale values
  const scaleLU = useSharedValue(0.8);
  const scaleFRUIT = useSharedValue(0.8);
  const scaleLeaf = useSharedValue(0.6);

  // Background transition
  const bgOpacity = useSharedValue(1);

  useEffect(() => {
    // Leaf icon
    opacityLeaf.value = withDelay(200, withTiming(1, { duration: 600 }));
    scaleLeaf.value = withDelay(200, withSpring(1, { damping: 12, stiffness: 80 }));

    // "LU" text — aparece primeiro
    opacityLU.value = withDelay(600, withTiming(1, { duration: 500 }));
    scaleLU.value = withDelay(600, withSpring(1, { damping: 10, stiffness: 100 }));

    // "FRUIT" — Spring easing, staggered after LU
    opacityFRUIT.value = withDelay(900, withTiming(1, { duration: 500 }));
    scaleFRUIT.value = withDelay(900, withSpring(1, { damping: 10, stiffness: 100 }));

    // Tagline fade in
    opacityTagline.value = withDelay(1400, withTiming(1, { duration: 600 }));

    // Navigate after 2.8s
    const timer = setTimeout(() => {
      router.replace('/(auth)/login');
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  const leafStyle = useAnimatedStyle(() => ({
    opacity: opacityLeaf.value,
    transform: [{ scale: scaleLeaf.value }],
  }));

  const luStyle = useAnimatedStyle(() => ({
    opacity: opacityLU.value,
    transform: [{ scale: scaleLU.value }],
  }));

  const fruitStyle = useAnimatedStyle(() => ({
    opacity: opacityFRUIT.value,
    transform: [{ scale: scaleFRUIT.value }],
  }));

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: opacityTagline.value,
  }));

  return (
    <View style={styles.container}>
      {/* Leaf Icon */}
      <Animated.View style={[styles.leafContainer, leafStyle]}>
        <Text style={styles.leafEmoji}>🌿</Text>
      </Animated.View>

      {/* Logo Row: LU + FRUIT */}
      <View style={styles.logoRow}>
        <Animated.Text style={[styles.logoLU, luStyle]}>LU</Animated.Text>
        <Animated.Text style={[styles.logoFRUIT, fruitStyle]}>FRUIT</Animated.Text>
      </View>

      {/* Tagline */}
      <Animated.Text style={[styles.tagline, taglineStyle]}>
        Sabor, Saúde e Tecnologia
      </Animated.Text>

      {/* Subtle footer */}
      <Animated.Text style={[styles.footer, taglineStyle]}>
        ENGENHARIA DE SOFTWARE & DESIGN MINIMALISTA
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary, // #2D3A28 — depois transita para cream
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  leafContainer: {
    marginBottom: 16,
  },
  leafEmoji: {
    fontSize: 56,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  logoLU: {
    fontSize: 64,
    fontWeight: '800',
    color: Colors.background,
    letterSpacing: 4,
  },
  logoFRUIT: {
    fontSize: 64,
    fontWeight: '800',
    color: Colors.accent,
    letterSpacing: 4,
  },
  tagline: {
    fontSize: 15,
    color: Colors.accentLight,
    letterSpacing: 1.5,
    marginBottom: 8,
    fontStyle: 'italic',
  },
  footer: {
    position: 'absolute',
    bottom: 48,
    fontSize: 9,
    color: Colors.accentLight,
    letterSpacing: 2,
    opacity: 0.6,
  },
});
