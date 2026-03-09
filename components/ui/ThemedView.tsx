import { View, ViewProps } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedViewProps extends ViewProps {
  variant?: 'default' | 'card' | 'elevated' | 'secondary';
}

export function ThemedView({ style, variant = 'default', ...props }: ThemedViewProps) {
  const theme = useTheme();
  
  const backgroundColors = {
    default: theme.background,
    card: theme.card,
    elevated: theme.cardElevated,
    secondary: theme.backgroundSecondary,
  };
  
  return (
    <View
      style={[{ backgroundColor: backgroundColors[variant] }, style]}
      {...props}
    />
  );
}