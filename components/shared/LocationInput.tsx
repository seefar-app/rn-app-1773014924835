import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  Pressable,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';

interface LocationInputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onSelectLocation?: (location: { address: string; lat: number; lng: number }) => void;
}

const mockSuggestions = [
  { id: '1', address: '123 Market Street, San Francisco, CA', lat: 37.7937, lng: -122.3965 },
  { id: '2', address: '456 Mission Street, San Francisco, CA', lat: 37.7879, lng: -122.4002 },
  { id: '3', address: '789 Howard Street, San Francisco, CA', lat: 37.7823, lng: -122.4010 },
];

export function LocationInput({
  label,
  placeholder = 'Enter address',
  value,
  onChangeText,
  onSelectLocation,
}: LocationInputProps) {
  const theme = useTheme();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState(mockSuggestions);

  const handleChangeText = (text: string) => {
    onChangeText(text);
    if (text.length > 2) {
      setShowSuggestions(true);
      setSuggestions(mockSuggestions.filter(s => 
        s.address.toLowerCase().includes(text.toLowerCase())
      ));
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSelectSuggestion = (suggestion: typeof mockSuggestions[0]) => {
    onChangeText(suggestion.address);
    setShowSuggestions(false);
    onSelectLocation?.({
      address: suggestion.address,
      lat: suggestion.lat,
      lng: suggestion.lng,
    });
  };

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          {label}
        </Text>
      )}
      <View
        style={[
          styles.inputContainer,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Ionicons
          name="location-outline"
          size={20}
          color={theme.primary}
          style={styles.icon}
        />
        <TextInput
          style={[styles.input, { color: theme.text }]}
          placeholder={placeholder}
          placeholderTextColor={theme.textTertiary}
          value={value}
          onChangeText={handleChangeText}
        />
        {value.length > 0 && (
          <Pressable onPress={() => onChangeText('')} style={styles.clearButton}>
            <Ionicons name="close-circle" size={20} color={theme.textTertiary} />
          </Pressable>
        )}
      </View>
      {showSuggestions && suggestions.length > 0 && (
        <View
          style={[
            styles.suggestionsContainer,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          {suggestions.map((suggestion) => (
            <Pressable
              key={suggestion.id}
              style={[styles.suggestionItem, { borderBottomColor: theme.border }]}
              onPress={() => handleSelectSuggestion(suggestion)}
            >
              <Ionicons name="location" size={16} color={theme.primary} />
              <Text style={[styles.suggestionText, { color: theme.text }]}>
                {suggestion.address}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 16,
    height: 56,
  },
  icon: {
    marginLeft: 16,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    height: '100%',
  },
  clearButton: {
    padding: 12,
  },
  suggestionsContainer: {
    marginTop: 8,
    borderWidth: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    gap: 12,
  },
  suggestionText: {
    flex: 1,
    fontSize: 14,
  },
});