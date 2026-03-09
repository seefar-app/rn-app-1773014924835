import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  ImageBackground,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/useAuthStore';

const { width, height } = Dimensions.get('window');

const onboardingSlides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200',
    title: 'Discover Amazing Food',
    subtitle: 'Explore hundreds of restaurants and cuisines near you',
    icon: 'restaurant-outline',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200',
    title: 'Fast Delivery',
    subtitle: 'Get your favorite meals delivered hot and fresh',
    icon: 'bicycle-outline',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200',
    title: 'Track in Real-Time',
    subtitle: 'Know exactly when your food will arrive',
    icon: 'location-outline',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { isAuthenticated } = useAuthStore();
  
  const [currentSlide, setCurrentSlide] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.8)).current;
  const contentTranslate = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    // Entry animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(contentTranslate, {
        toValue: 0,
        duration: 600,
        delay: 300,
        useNativeDriver: true,
      }),
    ]).start();

    // Auto-advance slides
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % onboardingSlides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Slide transition animation
    Animated.sequence([
      Animated.timing(slideAnim, {
        toValue: 0.5,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [currentSlide]);

  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.replace('/(tabs)');
    } else {
      router.replace('/(auth)/login');
    }
  };

  const currentSlideData = onboardingSlides[currentSlide];

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: currentSlideData.image }}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.85)']}
          style={styles.gradient}
        >
          {/* Logo */}
          <Animated.View
            style={[
              styles.logoContainer,
              { 
                paddingTop: insets.top + 20,
                opacity: fadeAnim,
                transform: [{ scale: logoScale }],
              },
            ]}
          >
            <LinearGradient
              colors={theme.gradient.primary as [string, string, ...string[]]}
              style={styles.logoBackground}
            >
              <Ionicons name="flame" size={40} color="#ffffff" />
            </LinearGradient>
            <Text style={styles.logoText}>FoodieGo</Text>
          </Animated.View>

          {/* Slide Content */}
          <Animated.View
            style={[
              styles.contentContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: contentTranslate }],
              },
            ]}
          >
            {/* Slide Icon */}
            <View style={[styles.slideIcon, { backgroundColor: theme.primary }]}>
              <Ionicons
                name={currentSlideData.icon as any}
                size={32}
                color="#ffffff"
              />
            </View>

            {/* Slide Text */}
            <Animated.Text
              style={[
                styles.title,
                { opacity: slideAnim },
              ]}
            >
              {currentSlideData.title}
            </Animated.Text>
            <Animated.Text
              style={[
                styles.subtitle,
                { opacity: slideAnim },
              ]}
            >
              {currentSlideData.subtitle}
            </Animated.Text>

            {/* Pagination Dots */}
            <View style={styles.pagination}>
              {onboardingSlides.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.dot,
                    {
                      backgroundColor: index === currentSlide ? theme.primary : 'rgba(255,255,255,0.4)',
                      width: index === currentSlide ? 24 : 8,
                    },
                  ]}
                />
              ))}
            </View>
          </Animated.View>

          {/* CTA Buttons */}
          <Animated.View
            style={[
              styles.ctaContainer,
              {
                paddingBottom: insets.bottom + 24,
                opacity: fadeAnim,
                transform: [{ translateY: contentTranslate }],
              },
            ]}
          >
            <Button
              title="Get Started"
              onPress={handleGetStarted}
              variant="gradient"
              size="lg"
              fullWidth
              icon="arrow-forward"
              iconPosition="right"
            />
            <Text style={styles.termsText}>
              By continuing, you agree to our{' '}
              <Text style={[styles.termsLink, { color: theme.primary }]}>Terms of Service</Text>
              {' '}and{' '}
              <Text style={[styles.termsLink, { color: theme.primary }]}>Privacy Policy</Text>
            </Text>
          </Animated.View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  gradient: {
    flex: 1,
    justifyContent: 'space-between',
  },
  logoContainer: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logoBackground: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  logoText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 1,
  },
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  slideIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 17,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  ctaContainer: {
    paddingHorizontal: 24,
  },
  termsText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 20,
  },
  termsLink: {
    fontWeight: '600',
  },
});