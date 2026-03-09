import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { OrderStatus } from '@/types';

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'status';
  status?: OrderStatus;
  label: string;
  size?: 'sm' | 'md';
  icon?: keyof typeof Ionicons.glyphMap;
}

export function Badge({
  variant = 'default',
  status,
  label,
  size = 'md',
  icon,
}: BadgeProps) {
  const theme = useTheme();

  const getStatusConfig = (status: OrderStatus) => {
    const configs: Record<OrderStatus, { bg: string; text: string; icon: keyof typeof Ionicons.glyphMap }> = {
      pending_confirmation: { bg: theme.warningLight, text: theme.warning, icon: 'time-outline' },
      confirmed: { bg: theme.infoLight, text: theme.info, icon: 'checkmark-circle-outline' },
      preparing: { bg: '#f3e8ff', text: '#7c3aed', icon: 'restaurant-outline' },
      ready_for_pickup: { bg: theme.successLight, text: theme.success, icon: 'bag-check-outline' },
      on_the_way: { bg: theme.infoLight, text: theme.info, icon: 'bicycle-outline' },
      delivered: { bg: theme.successLight, text: theme.success, icon: 'checkmark-done-outline' },
      cancelled: { bg: theme.errorLight, text: theme.error, icon: 'close-circle-outline' },
      refunded: { bg: theme.errorLight, text: theme.error, icon: 'return-down-back-outline' },
    };
    return configs[status];
  };

  const variantColors: Record<string, { bg: string; text: string }> = {
    default: { bg: theme.secondary, text: theme.textSecondary },
    success: { bg: theme.successLight, text: theme.success },
    warning: { bg: theme.warningLight, text: theme.warning },
    error: { bg: theme.errorLight, text: theme.error },
    info: { bg: theme.infoLight, text: theme.info },
  };

  const sizeStyles = {
    sm: { paddingVertical: 4, paddingHorizontal: 8, fontSize: 10, iconSize: 12 },
    md: { paddingVertical: 6, paddingHorizontal: 12, fontSize: 12, iconSize: 14 },
  };

  let colors = variantColors[variant];
  let badgeIcon = icon;

  if (variant === 'status' && status) {
    const statusConfig = getStatusConfig(status);
    colors = { bg: statusConfig.bg, text: statusConfig.text };
    badgeIcon = badgeIcon || statusConfig.icon;
  }

  const currentSize = sizeStyles[size];

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: colors.bg,
          paddingVertical: currentSize.paddingVertical,
          paddingHorizontal: currentSize.paddingHorizontal,
        },
      ]}
    >
      {badgeIcon && (
        <Ionicons
          name={badgeIcon}
          size={currentSize.iconSize}
          color={colors.text}
          style={styles.icon}
        />
      )}
      <Text
        style={[
          styles.text,
          { color: colors.text, fontSize: currentSize.fontSize },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  icon: {
    marginRight: 4,
  },
  text: {
    fontWeight: '600',
  },
});