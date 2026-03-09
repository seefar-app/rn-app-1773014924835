import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '@/hooks/useTheme';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showStatus?: boolean;
  status?: 'online' | 'offline' | 'busy';
  style?: ViewStyle;
}

export function Avatar({
  source,
  name = '',
  size = 'md',
  showStatus = false,
  status = 'offline',
  style,
}: AvatarProps) {
  const theme = useTheme();

  const sizeValues = {
    xs: 28,
    sm: 36,
    md: 48,
    lg: 64,
    xl: 96,
  };

  const fontSizes = {
    xs: 10,
    sm: 12,
    md: 16,
    lg: 22,
    xl: 32,
  };

  const statusColors = {
    online: theme.success,
    offline: theme.textTertiary,
    busy: theme.error,
  };

  const dimensions = sizeValues[size];
  const fontSize = fontSizes[size];
  const statusSize = dimensions * 0.25;

  const getInitials = (name: string) => {
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <View
      style={[
        styles.container,
        {
          width: dimensions,
          height: dimensions,
          borderRadius: dimensions / 2,
        },
        style,
      ]}
    >
      {source ? (
        <Image
          source={{ uri: source }}
          style={[
            styles.image,
            {
              width: dimensions,
              height: dimensions,
              borderRadius: dimensions / 2,
            },
          ]}
          contentFit="cover"
          transition={200}
        />
      ) : (
        <View
          style={[
            styles.fallback,
            {
              width: dimensions,
              height: dimensions,
              borderRadius: dimensions / 2,
              backgroundColor: theme.primary,
            },
          ]}
        >
          <Text
            style={[
              styles.initials,
              { fontSize, color: '#ffffff' },
            ]}
          >
            {getInitials(name)}
          </Text>
        </View>
      )}
      {showStatus && (
        <View
          style={[
            styles.status,
            {
              width: statusSize,
              height: statusSize,
              borderRadius: statusSize / 2,
              backgroundColor: statusColors[status],
              borderColor: theme.card,
              right: 0,
              bottom: 0,
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  image: {
    backgroundColor: '#e5e5e5',
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontWeight: '600',
  },
  status: {
    position: 'absolute',
    borderWidth: 2,
  },
});