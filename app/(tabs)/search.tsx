import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Pressable,
  Animated,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Restaurant } from '@/types';

const cuisineFilters = ['All', 'Chinese', 'Japanese', 'Italian', 'Mexican', 'American', 'Indian'];
const priceFilters = ['$', '$$', '$$$', '$$$$'];
const sortOptions = [
  { id: 'relevance', label: 'Relevance' },
  { id: 'rating', label: 'Top Rated' },
  { id: 'delivery_time', label: 'Fastest' },
  { id: 'distance', label: 'Nearest' },
];

export default function SearchScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { searchRestaurants, searchQuery, setSearchQuery, searchFilters, setSearchFilters, resetFilters } = useStore();

  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState<string[]>([]);
  const [selectedSort, setSelectedSort] = useState('relevance');
  const [showFilters, setShowFilters] = useState(false);

  const inputRef = useRef<TextInput>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
    inputRef.current?.focus();
  }, []);

  const results = searchRestaurants(localQuery);

  const handleSearch = (text: string) => {
    setLocalQuery(text);
    setSearchQuery(text);
  };

  const handleCuisineSelect = (cuisine: string) => {
    setSelectedCuisine(cuisine);
    if (cuisine === 'All') {
      setSearchFilters({ cuisine: [] });
    } else {
      setSearchFilters({ cuisine: [cuisine] });
    }
  };

  const handlePriceSelect = (price: string) => {
    const newPrices = selectedPrice.includes(price)
      ? selectedPrice.filter(p => p !== price)
      : [...selectedPrice, price];
    setSelectedPrice(newPrices);
    setSearchFilters({ priceRange: newPrices });
  };

  const handleSortSelect = (sort: string) => {
    setSelectedSort(sort);
    setSearchFilters({ sortBy: sort as any });
  };

  const renderRestaurantItem = ({ item }: { item: Restaurant }) => (
    <Pressable
      onPress={() => router.push(`/restaurant/${item.id}`)}
      style={[styles.resultItem, { borderBottomColor: theme.border }]}
    >
      <Image
        source={{ uri: item.imageUrl }}
        style={styles.resultImage}
        contentFit="cover"
      />
      <View style={styles.resultContent}>
        <View style={styles.resultHeader}>
          <Text style={[styles.resultName, { color: theme.text }]} numberOfLines={1}>
            {item.name}
          </Text>
          {item.isOpen && (
            <Badge variant="success" label="Open" size="sm" />
          )}
        </View>
        <Text style={[styles.resultCuisine, { color: theme.textSecondary }]} numberOfLines={1}>
          {item.cuisine.join(' • ')} • {item.priceRange}
        </Text>
        <View style={styles.resultMeta}>
          <View style={styles.metaItem}>
            <Ionicons name="star" size={12} color={theme.primary} />
            <Text style={[styles.metaText, { color: theme.text }]}>{item.rating}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={12} color={theme.textTertiary} />
            <Text style={[styles.metaText, { color: theme.textSecondary }]}>
              {item.deliveryTime}
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="bicycle-outline" size={12} color={theme.textTertiary} />
            <Text style={[styles.metaText, { color: theme.textSecondary }]}>
              ${item.deliveryFee.toFixed(2)}
            </Text>
          </View>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color={theme.textTertiary} />
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Search Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8, backgroundColor: theme.card }]}>
        <View style={[styles.searchContainer, { backgroundColor: theme.secondary }]}>
          <Ionicons name="search" size={20} color={theme.textTertiary} />
          <TextInput
            ref={inputRef}
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search restaurants, cuisines..."
            placeholderTextColor={theme.textTertiary}
            value={localQuery}
            onChangeText={handleSearch}
          />
          {localQuery.length > 0 && (
            <Pressable onPress={() => handleSearch('')}>
              <Ionicons name="close-circle" size={20} color={theme.textTertiary} />
            </Pressable>
          )}
        </View>
        <Pressable
          onPress={() => setShowFilters(!showFilters)}
          style={[styles.filterButton, { backgroundColor: showFilters ? theme.primary : theme.secondary }]}
        >
          <Ionicons name="options-outline" size={20} color={showFilters ? '#ffffff' : theme.text} />
        </Pressable>
      </View>

      {/* Filters */}
      {showFilters && (
        <Animated.View
          style={[
            styles.filtersContainer,
            { backgroundColor: theme.card, borderBottomColor: theme.border },
            { opacity: fadeAnim },
          ]}
        >
          {/* Cuisine Filter */}
          <View style={styles.filterSection}>
            <Text style={[styles.filterLabel, { color: theme.textSecondary }]}>Cuisine</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.filterRow}>
                {cuisineFilters.map(cuisine => (
                  <Pressable
                    key={cuisine}
                    onPress={() => handleCuisineSelect(cuisine)}
                    style={[
                      styles.filterChip,
                      {
                        backgroundColor: selectedCuisine === cuisine ? theme.primary : theme.secondary,
                        borderColor: selectedCuisine === cuisine ? theme.primary : theme.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.filterChipText,
                        { color: selectedCuisine === cuisine ? '#ffffff' : theme.text },
                      ]}
                    >
                      {cuisine}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Price Filter */}
          <View style={styles.filterSection}>
            <Text style={[styles.filterLabel, { color: theme.textSecondary }]}>Price</Text>
            <View style={styles.filterRow}>
              {priceFilters.map(price => (
                <Pressable
                  key={price}
                  onPress={() => handlePriceSelect(price)}
                  style={[
                    styles.filterChip,
                    {
                      backgroundColor: selectedPrice.includes(price) ? theme.primary : theme.secondary,
                      borderColor: selectedPrice.includes(price) ? theme.primary : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      { color: selectedPrice.includes(price) ? '#ffffff' : theme.text },
                    ]}
                  >
                    {price}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Sort Options */}
          <View style={styles.filterSection}>
            <Text style={[styles.filterLabel, { color: theme.textSecondary }]}>Sort by</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.filterRow}>
                {sortOptions.map(sort => (
                  <Pressable
                    key={sort.id}
                    onPress={() => handleSortSelect(sort.id)}
                    style={[
                      styles.filterChip,
                      {
                        backgroundColor: selectedSort === sort.id ? theme.primary : theme.secondary,
                        borderColor: selectedSort === sort.id ? theme.primary : theme.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.filterChipText,
                        { color: selectedSort === sort.id ? '#ffffff' : theme.text },
                      ]}
                    >
                      {sort.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </ScrollView>
          </View>
        </Animated.View>
      )}

      {/* Results */}
      <FlatList
        data={results}
        renderItem={renderRestaurantItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.resultsList}
        ListHeaderComponent={
          <View style={styles.resultsHeader}>
            <Text style={[styles.resultsCount, { color: theme.textSecondary }]}>
              {results.length} restaurant{results.length !== 1 ? 's' : ''} found
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="restaurant-outline" size={64} color={theme.textTertiary} />
            <Text style={[styles.emptyTitle, { color: theme.text }]}>No restaurants found</Text>
            <Text style={[styles.emptySubtitle, { color: theme.textSecondary }]}>
              Try adjusting your search or filters
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 12,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 48,
    borderRadius: 14,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    height: '100%',
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filtersContainer: {
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  filterSection: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  filterChip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 100,
    borderWidth: 1,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  resultsHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  resultsCount: {
    fontSize: 14,
    fontWeight: '500',
  },
  resultsList: {
    paddingBottom: 100,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    gap: 12,
  },
  resultImage: {
    width: 72,
    height: 72,
    borderRadius: 12,
  },
  resultContent: {
    flex: 1,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  resultName: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  resultCuisine: {
    fontSize: 13,
    marginBottom: 6,
  },
  resultMeta: {
    flexDirection: 'row',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
  },
});