import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Card } from '@/components/ui/Card';

interface MapCardProps {
  latitude: number;
  longitude: number;
  title?: string;
  subtitle?: string;
  onPress?: () => void;
  height?: number;
  showMarker?: boolean;
}

export function MapCard({
  latitude,
  longitude,
  title,
  subtitle,
  onPress,
  height = 180,
  showMarker = true,
}: MapCardProps) {
  const theme = useTheme();

  return (
    <Card onPress={onPress} padding="none">
      <View style={[styles.container, { height }]}>
        <MapView
          style={StyleSheet.absoluteFillObject}
          initialRegion={{
            latitude,
            longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          scrollEnabled={false}
          zoomEnabled={false}
          rotateEnabled={false}
          pitchEnabled={false}
        >
          {showMarker && (
            <Marker coordinate={{ latitude, longitude }}>
              <View style={[styles.marker, { backgroundColor: theme.primary }]}>
                <Ionicons name="location" size={20} color="#ffffff" />
              </View>
            </Marker>
          )}
        </MapView>
        {(title || subtitle) && (
          <View style={[styles.overlay, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
            {title && (
              <Text style={styles.title}>{title}</Text>
            )}
            {subtitle && (
              <Text style={styles.subtitle}>{subtitle}</Text>
            )}
          </View>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  marker: {
    padding: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  title: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    marginTop: 2,
  },
});