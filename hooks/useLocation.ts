import { useState, useEffect } from 'react';
import * as Location from 'expo-location';

interface LocationState {
  latitude: number;
  longitude: number;
  address?: string;
}

export function useLocation() {
  const [location, setLocation] = useState<LocationState | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setErrorMsg('Permission to access location was denied');
          setLoading(false);
          return;
        }

        const currentLocation = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        
        const reverseGeocode = await Location.reverseGeocodeAsync({
          latitude: currentLocation.coords.latitude,
          longitude: currentLocation.coords.longitude,
        });

        const addressParts = [];
        if (reverseGeocode[0]) {
          if (reverseGeocode[0].street) addressParts.push(reverseGeocode[0].street);
          if (reverseGeocode[0].city) addressParts.push(reverseGeocode[0].city);
        }

        setLocation({
          latitude: currentLocation.coords.latitude,
          longitude: currentLocation.coords.longitude,
          address: addressParts.join(', ') || 'Current Location',
        });
      } catch (error) {
        setErrorMsg('Could not fetch location');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const refreshLocation = async () => {
    setLoading(true);
    try {
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      
      const reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });

      const addressParts = [];
      if (reverseGeocode[0]) {
        if (reverseGeocode[0].street) addressParts.push(reverseGeocode[0].street);
        if (reverseGeocode[0].city) addressParts.push(reverseGeocode[0].city);
      }

      setLocation({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
        address: addressParts.join(', ') || 'Current Location',
      });
    } catch (error) {
      setErrorMsg('Could not refresh location');
    } finally {
      setLoading(false);
    }
  };

  return { location, errorMsg, loading, refreshLocation };
}