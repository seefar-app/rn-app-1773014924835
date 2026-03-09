import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface StatusIndicatorProps {
  status: 'online' | 'busy' | 'offline' | 'active';
  size?: 'sm' | 'md' | 'lg';
  pulse?: boolean;
}

export function StatusIndicator({
  status,
  size = 'md',
  pulse = true,
}: StatusIndicatorProps) {
  const theme = useTheme();
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.6)).current;

  const statusColors = {
    online: theme.success,
    active: theme.primary,
    busy: theme.warning,
    offline: theme.textTertiary,
  };

  const sizeValues = {
    sm: 8,
    md: 12,
    lg: 16,
  };

  useEffect(() => {
    if (pulse && (status === 'online' || status === 'active')) {
      const animation = Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(pulseAnim, {
              toValue: 1.5,
              duration: 1000,
              useNativeDriver: true,
            }),
            Animated.timing(pulseAnim, {
              toValue: 1,
              duration: 1000,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(opacityAnim, {
              toValue: 0,
              duration: 1000,
              useNativeDriver: true,
            }),
            Animated.timing(opacityAnim, {
              toValue: 0.6,
              duration: 1000,
              useNativeDriver: true,
            }),
          ]),
        ])
      );
      animation.start();
      return () => animation.stop();
    }
  }, [pulse, status]);

  const dimensions = sizeValues[size];

  return (
    <View style={styles.container}>
      {pulse && (status === 'online' || status === 'active') && (
        <Animated.View
          style={[
            styles.pulse,
            {
              width: dimensions * 2,
              height: dimensions * 2,
              borderRadius: dimensions,
              backgroundColor: statusColors[status],
              transform: [{ scale: pulseAnim }],
              opacity: opacityAnim,
            },
          ]}
        />
      )}
      <View
        style={[
          styles.dot,
          {
            width: dimensions,
            height: dimensions,
            borderRadius: dimensions / 2,
            backgroundColor: statusColors[status],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulse: {
    position: 'absolute',
  },
  dot: {},
});