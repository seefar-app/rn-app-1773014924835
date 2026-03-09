import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Animated,
  RefreshControl,
  FlatList,
  ImageBackground,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { useAuthStore } from '@/store/useAuthStore';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Skeleton, RestaurantCardSkeleton } from '@/components/ui/Skeleton';
import { Restaurant, Category } from '@/types';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { user } = useAuthStore();
  const { categories, restaurants, getFeaturedRestaurants, selectedCategory, setSelectedCategory } = useStore();

  const [refreshing, setRefreshing] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  const scrollY = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();

    // Simulate loading
    setTimeout(() => setLoading(false), 1000);
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
  };

  const featuredRestaurants = getFeaturedRestaurants();
  const filteredRestaurants = selectedCategory
    ? restaurants.filter(r => r.cuisine.some(c => c.toLowerCase().includes(categories.find(cat => cat.id === selectedCategory)?.name.toLowerCase() || '')))
    : restaurants;

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const renderCategoryItem = ({ item }: { item: Category }) => (
    <Pressable
      onPress={() => setSelectedCategory(selectedCategory === item.id ? null : item.id)}
      style={[
        styles.categoryItem,
        {
          backgroundColor: selectedCategory === item.id ? theme.primary : theme.card,
          borderColor: selectedCategory === item.id ? theme.primary : theme.border,
        },
      ]}
    >
      <Image
        source={{ uri: item.imageUrl }}
        style={styles.categoryImage}
        contentFit="cover"
      />
      <Text
        style={[
          styles.categoryName,
          { color: selectedCategory === item.id ? '#ffffff' : theme.text },
        ]}
      >
        {item.name}
      </Text>
    </Pressable>
  );

  const renderRestaurantCard = (restaurant: Restaurant, index: number) => (
    <Animated.View
      key={restaurant.id}
      style={{
        opacity: fadeAnim,
        transform: [{
          translateY: fadeAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [30 * (index + 1), 0],
          }),
        }],
      }}
    >
      <Card
        onPress={() => router.push(`/restaurant/${restaurant.id}`)}
        padding="none"
        variant="elevated"
        style={styles.restaurantCard}
      >
        <ImageBackground
          source={{ uri: restaurant.imageUrl }}
          style={styles.restaurantImage}
          imageStyle={{ borderTopLeftRadius: 20, borderTopRightRadius: 20 }}
        >
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.6)']}
            style={styles.imageGradient}
          >
            {restaurant.isNew && (
              <Badge variant="warning" label="NEW" size="sm" />
            )}
            {restaurant.isFeatured && (
              <Badge variant="success" label="FEATURED" size="sm" style={{ marginLeft: 6 }} />
            )}
          </LinearGradient>
        </ImageBackground>
        <View style={styles.restaurantContent}>
          <View style={styles.restaurantHeader}>
            <Text style={[styles.restaurantName, { color: theme.text }]} numberOfLines={1}>
              {restaurant.name}
            </Text>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color={theme.primary} />
              <Text style={[styles.rating, { color: theme.text }]}>{restaurant.rating}</Text>
              <Text style={[styles.reviewCount, { color: theme.textSecondary }]}>
                ({restaurant.reviewCount})
              </Text>
            </View>
          </View>
          <Text style={[styles.cuisineText, { color: theme.textSecondary }]} numberOfLines={1}>
            {restaurant.cuisine.join(' • ')}
          </Text>
          <View style={styles.restaurantMeta}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={14} color={theme.textTertiary} />
              <Text style={[styles.metaText, { color: theme.textSecondary }]}>
                {restaurant.deliveryTime}
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="bicycle-outline" size={14} color={theme.textTertiary} />
              <Text style={[styles.metaText, { color: theme.textSecondary }]}>
                ${restaurant.deliveryFee.toFixed(2)}
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="location-outline" size={14} color={theme.textTertiary} />
              <Text style={[styles.metaText, { color: theme.textSecondary }]}>
                {restaurant.distance}
              </Text>
            </View>
          </View>
        </View>
      </Card>
    </Animated.View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Sticky Header */}
      <Animated.View
        style={[
          styles.stickyHeader,
          {
            backgroundColor: theme.card,
            paddingTop: insets.top,
            opacity: headerOpacity,
            borderBottomColor: theme.border,
          },
        ]}
      >
        <View style={styles.stickyHeaderContent}>
          <Text style={[styles.stickyTitle, { color: theme.text }]}>FoodieGo</Text>
        </View>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
          />
        }
      >
        {/* Hero Header */}
        <LinearGradient
          colors={theme.gradient.warm as [string, string, ...string[]]}
          style={[styles.header, { paddingTop: insets.top + 16 }]}
        >
          <View style={styles.headerTop}>
            <View style={styles.headerLeft}>
              <View style={styles.locationRow}>
                <Ionicons name="location" size={18} color="#ffffff" />
                <Text style={styles.deliveryLabel}>Deliver to</Text>
                <Ionicons name="chevron-down" size={16} color="rgba(255,255,255,0.8)" />
              </View>
              <Text style={styles.address} numberOfLines={1}>
                {user?.addresses[0]?.street || '123 Golden Avenue, SF'}
              </Text>
            </View>
            <Pressable style={styles.notificationButton}>
              <Ionicons name="notifications-outline" size={24} color="#ffffff" />
              <View style={[styles.notificationBadge, { backgroundColor: '#ef4444' }]}>
                <Text style={styles.notificationBadgeText}>2</Text>
              </View>
            </Pressable>
          </View>

          <View style={styles.greetingContainer}>
            <Avatar source={user?.avatar} name={user?.name || 'Guest'} size="lg" />
            <View style={styles.greetingText}>
              <Text style={styles.greetingLabel}>Good afternoon! 👋</Text>
              <Text style={styles.greetingName}>{user?.name || 'Guest'}</Text>
            </View>
          </View>

          {/* Search Bar */}
          <Pressable
            onPress={() => router.push('/(tabs)/search')}
            style={styles.searchBar}
          >
            <Ionicons name="search" size={20} color={theme.textTertiary} />
            <Text style={[styles.searchPlaceholder, { color: theme.textTertiary }]}>
              Search restaurants, cuisines...
            </Text>
          </Pressable>
        </LinearGradient>

        {/* Categories */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Categories</Text>
            <Pressable>
              <Text style={[styles.seeAll, { color: theme.primary }]}>See all</Text>
            </Pressable>
          </View>
          {loading ? (
            <View style={styles.categorySkeleton}>
              {[1, 2, 3, 4].map(i => (
                <Skeleton key={i} width={80} height={100} borderRadius={16} />
              ))}
            </View>
          ) : (
            <FlatList
              data={categories}
              renderItem={renderCategoryItem}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryList}
            />
          )}
        </View>

        {/* Featured Promo Banner */}
        <View style={styles.promoBanner}>
          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800' }}
            style={styles.promoImage}
            imageStyle={{ borderRadius: 20 }}
          >
            <LinearGradient
              colors={['transparent', 'rgba(217,119,6,0.95)']}
              style={styles.promoGradient}
            >
              <View style={styles.promoContent}>
                <Text style={styles.promoTitle}>Golden Hour Special</Text>
                <Text style={styles.promoSubtitle}>20% off your first order</Text>
                <View style={styles.promoCode}>
                  <Text style={styles.promoCodeText}>GOLDEN20</Text>
                </View>
              </View>
            </LinearGradient>
          </ImageBackground>
        </View>

        {/* Featured Restaurants */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Featured ⭐</Text>
            <Pressable>
              <Text style={[styles.seeAll, { color: theme.primary }]}>See all</Text>
            </Pressable>
          </View>
          {loading ? (
            <>
              <RestaurantCardSkeleton />
              <RestaurantCardSkeleton />
            </>
          ) : (
            featuredRestaurants.slice(0, 3).map((restaurant, index) =>
              renderRestaurantCard(restaurant, index)
            )
          )}
        </View>

        {/* All Restaurants */}
        <View style={[styles.sectionContainer, { paddingBottom: 100 }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              {selectedCategory
                ? `${categories.find(c => c.id === selectedCategory)?.name} Restaurants`
                : 'All Restaurants'}
            </Text>
            {selectedCategory && (
              <Pressable onPress={() => setSelectedCategory(null)}>
                <Text style={[styles.seeAll, { color: theme.primary }]}>Clear filter</Text>
              </Pressable>
            )}
          </View>
          {loading ? (
            <>
              <RestaurantCardSkeleton />
              <RestaurantCardSkeleton />
            </>
          ) : (
            filteredRestaurants.map((restaurant, index) =>
              renderRestaurantCard(restaurant, index)
            )
          )}
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  stickyHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    borderBottomWidth: 1,
  },
  stickyHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  stickyTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    flex: 1,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  deliveryLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  address: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
  },
  greetingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 20,
  },
  greetingText: {
    marginLeft: 16,
  },
  greetingLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  greetingName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  searchPlaceholder: {
    fontSize: 16,
  },
  sectionContainer: {
    marginTop: 24,
    paddingHorizontal: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
  },
  categoryList: {
    paddingRight: 24,
  },
  categoryItem: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginRight: 12,
    borderWidth: 1,
    minWidth: 80,
  },
  categoryImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
  },
  categorySkeleton: {
    flexDirection: 'row',
    gap: 12,
  },
  promoBanner: {
    marginTop: 24,
    marginHorizontal: 24,
    height: 160,
    borderRadius: 20,
    overflow: 'hidden',
  },
  promoImage: {
    flex: 1,
  },
  promoGradient: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
  },
  promoContent: {},
  promoTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  promoSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 12,
  },
  promoCode: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  promoCodeText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
  },
  restaurantCard: {
    marginBottom: 20,
  },
  restaurantImage: {
    height: 180,
  },
  imageGradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 12,
  },
  restaurantContent: {
    padding: 16,
  },
  restaurantHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
  },
  reviewCount: {
    fontSize: 12,
  },
  cuisineText: {
    fontSize: 14,
    marginBottom: 12,
  },
  restaurantMeta: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 13,
  },
});