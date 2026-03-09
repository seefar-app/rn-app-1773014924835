import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedTextProps extends TextProps {
  variant?: 'default' | 'secondary' | 'tertiary' | 'heading' | 'title' | 'caption' | 'label';
  color?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'white';
}

export function ThemedText({ 
  style, 
  variant = 'default', 
  color = 'default',
  ...props 
}: ThemedTextProps) {
  const theme = useTheme();
  
  const textColors = {
    default: theme.text,
    primary: theme.primary,
    success: theme.success,
    warning: theme.warning,
    error: theme.error,
    white: '#ffffff',
  };
  
  const variantStyles = {
    default: { fontSize: 16, color: textColors[color === 'default' ? 'default' : color] },
    secondary: { fontSize: 14, color: color === 'default' ? theme.textSecondary : textColors[color] },
    tertiary: { fontSize: 12, color: color === 'default' ? theme.textTertiary : textColors[color] },
    heading: { fontSize: 28, fontWeight: '700' as const, color: textColors[color === 'default' ? 'default' : color] },
    title: { fontSize: 20, fontWeight: '600' as const, color: textColors[color === 'default' ? 'default' : color] },
    caption: { fontSize: 12, color: color === 'default' ? theme.textSecondary : textColors[color] },
    label: { fontSize: 12, fontWeight: '600' as const, letterSpacing: 0.5, textTransform: 'uppercase' as const, color: color === 'default' ? theme.textTertiary : textColors[color] },
  };
  
  return (
    <Text
      style={[variantStyles[variant], style]}
      {...props}
    />
  );
}