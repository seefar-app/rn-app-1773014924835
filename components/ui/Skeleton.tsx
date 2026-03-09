import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function Skeleton({
  width = '100%',
  height = 20,
  borderRadius = 8,
  style,
}: SkeletonProps) {
  const theme = useTheme();
  const pulseAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, []);

  return (
    <Animated.View
      style={[
        {
          width: width as any,
          height,
          borderRadius,
          backgroundColor: theme.border,
          opacity: pulseAnim,
        },
        style,
      ]}
    />
  );
}

export function RestaurantCardSkeleton() {
  return (
    <View style={skeletonStyles.card}>
      <Skeleton width="100%" height={160} borderRadius={16} />
      <View style={skeletonStyles.content}>
        <Skeleton width="70%" height={20} />
        <Skeleton width="50%" height={14} style={{ marginTop: 8 }} />
        <View style={skeletonStyles.row}>
          <Skeleton width={60} height={14} />
          <Skeleton width={80} height={14} />
          <Skeleton width={50} height={14} />
        </View>
      </View>
    </View>
  );
}

export function MenuItemSkeleton() {
  return (
    <View style={skeletonStyles.menuItem}>
      <View style={skeletonStyles.menuContent}>
        <Skeleton width="80%" height={18} />
        <Skeleton width="100%" height={14} style={{ marginTop: 6 }} />
        <Skeleton width="30%" height={18} style={{ marginTop: 8 }} />
      </View>
      <Skeleton width={100} height={100} borderRadius={12} />
    </View>
  );
}

const skeletonStyles = StyleSheet.create({
  card: {
    marginBottom: 20,
  },
  content: {
    marginTop: 12,
  },
  row: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 12,
  },
  menuItem: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuContent: {
    flex: 1,
    marginRight: 16,
  },
});