import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Animated,
  Dimensions,
  ImageBackground,
  FlatList,
  Modal,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { MapCard } from '@/components/shared/MapCard';
import { MenuItem as MenuItemType } from '@/types';

const { width, height } = Dimensions.get('window');
const HEADER_HEIGHT = 300;

export default function RestaurantDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  
  const { getRestaurant, getMenuItems, cartItems, addToCart } = useStore();
  const restaurant = getRestaurant(id as string);
  const menuItems = getMenuItems(id as string);
  
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItemType | null>(null);
  const [showMenuItemModal, setShowMenuItemModal] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [selectedCustomizations, setSelectedCustomizations] = useState<any[]>([]);
  
  const scrollY = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  if (!restaurant) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.errorText, { color: theme.text }]}>Restaurant not found</Text>
      </View>
    );
  }
  
  const categories = ['All', ...Array.from(new Set(menuItems.map(item => item.category)))];
  const filteredMenuItems = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);
  
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_HEIGHT - 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  
  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, HEADER_HEIGHT],
    outputRange: [0, -HEADER_HEIGHT / 2],
    extrapolate: 'clamp',
  });
  
  const handleAddToCart = () => {
    if (!selectedMenuItem) return;
    
    addToCart(selectedMenuItem, quantity, selectedCustomizations, specialInstructions);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    
    setShowMenuItemModal(false);
    setQuantity(1);
    setSpecialInstructions('');
    setSelectedCustomizations([]);
    setSelectedMenuItem(null);
  };
  
  const openMenuItemModal = (item: MenuItemType) => {
    setSelectedMenuItem(item);
    setShowMenuItemModal(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };
  
  const calculateItemTotal = () => {
    if (!selectedMenuItem) return 0;
    const customizationPrice = selectedCustomizations.reduce((sum, c) => sum + (c.additionalPrice || 0), 0);
    return (selectedMenuItem.price + customizationPrice) * quantity;
  };
  
  const renderMenuItem = ({ item, index }: { item: MenuItemType; index: number }) => (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{
          translateY: fadeAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [20 * (index + 1), 0],
          }),
        }],
      }}
    >
      <Card
        onPress={() => openMenuItemModal(item)}
        padding="none"
        variant="elevated"
        style={styles.menuItemCard}
      >
        <View style={styles.menuItemContent}>
          <View style={styles.menuItemInfo}>
            <View style={styles.menuItemHeader}>
              <Text style={[styles.menuItemName, { color: theme.text }]} numberOfLines={2}>
                {item.name}
              </Text>
              {item.isPopular && (
                <Badge variant="warning" label="POPULAR" size="sm" />
              )}
            </View>
            <Text style={[styles.menuItemDescription, { color: theme.textSecondary }]} numberOfLines={2}>
              {item.description}
            </Text>
            <View style={styles.menuItemMeta}>
              <Text style={[styles.menuItemPrice, { color: theme.primary }]}>
                ${item.price.toFixed(2)}
              </Text>
              <View style={styles.menuItemTags}>
                {item.isVegetarian && (
                  <View style={[styles.tag, { backgroundColor: theme.successLight }]}>
                    <Ionicons name="leaf" size={12} color={theme.success} />
                  </View>
                )}
                {item.isSpicy && (
                  <View style={[styles.tag, { backgroundColor: theme.errorLight }]}>
                    <Ionicons name="flame" size={12} color={theme.error} />
                  </View>
                )}
                {item.calories && (
                  <Text style={[styles.caloriesText, { color: theme.textTertiary }]}>
                    {item.calories} cal
                  </Text>
                )}
              </View>
            </View>
          </View>
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.menuItemImage}
            contentFit="cover"
          />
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
          <Pressable
            onPress={() => router.back()}
            style={[styles.headerButton, { backgroundColor: 'transparent' }]}
          >
            <Ionicons name="arrow-back" size={24} color={theme.text} />
          </Pressable>
          <Text style={[styles.stickyTitle, { color: theme.text }]} numberOfLines={1}>
            {restaurant.name}
          </Text>
          <Pressable
            style={[styles.headerButton, { backgroundColor: 'transparent' }]}
          >
            <Ionicons name="heart-outline" size={24} color={theme.text} />
          </Pressable>
        </View>
      </Animated.View>
      
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        {/* Hero Image */}
        <Animated.View
          style={{
            transform: [{ translateY: headerTranslateY }],
          }}
        >
          <ImageBackground
            source={{ uri: restaurant.coverImageUrl }}
            style={styles.heroImage}
          >
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.8)']}
              style={styles.heroGradient}
            >
              <View style={[styles.heroButtons, { paddingTop: insets.top + 8 }]}>
                <Pressable
                  onPress={() => router.back()}
                  style={[styles.heroButton, { backgroundColor: 'rgba(0,0,0,0.5)' }]}
                >
                  <Ionicons name="arrow-back" size={24} color="#ffffff" />
                </Pressable>
                <View style={styles.heroButtonsRight}>
                  <Pressable
                    style={[styles.heroButton, { backgroundColor: 'rgba(0,0,0,0.5)' }]}
                  >
                    <Ionicons name="share-outline" size={24} color="#ffffff" />
                  </Pressable>
                  <Pressable
                    style={[styles.heroButton, { backgroundColor: 'rgba(0,0,0,0.5)' }]}
                  >
                    <Ionicons name="heart-outline" size={24} color="#ffffff" />
                  </Pressable>
                </View>
              </View>
            </LinearGradient>
          </ImageBackground>
        </Animated.View>
        
        {/* Restaurant Info */}
        <View style={[styles.infoSection, { backgroundColor: theme.card }]}>
          <View style={styles.infoHeader}>
            <View style={styles.infoLeft}>
              <Text style={[styles.restaurantName, { color: theme.text }]}>
                {restaurant.name}
              </Text>
              <Text style={[styles.cuisineText, { color: theme.textSecondary }]}>
                {restaurant.cuisine.join(' • ')}
              </Text>
            </View>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={16} color={theme.primary} />
              <Text style={[styles.ratingText, { color: theme.text }]}>
                {restaurant.rating}
              </Text>
            </View>
          </View>
          
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={18} color={theme.textTertiary} />
              <Text style={[styles.metaText, { color: theme.textSecondary }]}>
                {restaurant.deliveryTime}
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="bicycle-outline" size={18} color={theme.textTertiary} />
              <Text style={[styles.metaText, { color: theme.textSecondary }]}>
                ${restaurant.deliveryFee.toFixed(2)} delivery
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="cash-outline" size={18} color={theme.textTertiary} />
              <Text style={[styles.metaText, { color: theme.textSecondary }]}>
                ${restaurant.minOrder} min
              </Text>
            </View>
          </View>
          
          <View style={styles.tagsRow}>
            {restaurant.tags.map(tag => (
              <View key={tag} style={[styles.tagBadge, { backgroundColor: theme.secondary }]}>
                <Text style={[styles.tagText, { color: theme.textSecondary }]}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
        
        {/* Location Map */}
        <View style={styles.mapSection}>
          <MapCard
            latitude={37.7749}
            longitude={-122.4194}
            title={restaurant.address}
            subtitle={restaurant.distance}
            height={160}
          />
        </View>
        
        {/* Category Tabs */}
        <View style={styles.categorySection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {categories.map(category => (
              <Pressable
                key={category}
                onPress={() => {
                  setSelectedCategory(category);
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }}
                style={[
                  styles.categoryTab,
                  {
                    backgroundColor: selectedCategory === category ? theme.primary : theme.card,
                    borderColor: selectedCategory === category ? theme.primary : theme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.categoryTabText,
                    { color: selectedCategory === category ? '#ffffff' : theme.text },
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
        
        {/* Menu Items */}
        <View style={[styles.menuSection, { paddingBottom: 120 }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            {selectedCategory === 'All' ? 'Menu' : selectedCategory}
          </Text>
          <FlatList
            data={filteredMenuItems}
            renderItem={renderMenuItem}
            keyExtractor={item => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.menuList}
          />
        </View>
      </Animated.ScrollView>
      
      {/* Cart Button */}
      {cartItemCount > 0 && (
        <View style={[styles.cartButtonContainer, { paddingBottom: insets.bottom + 16 }]}>
          <Pressable
            onPress={() => router.push('/(tabs)/cart')}
            style={[styles.cartButton, { backgroundColor: theme.primary }]}
          >
            <View style={styles.cartButtonContent}>
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartItemCount}</Text>
              </View>
              <Text style={styles.cartButtonText}>View Cart</Text>
              <Text style={styles.cartButtonPrice}>
                ${cartItems.reduce((sum, item) => sum + item.totalPrice, 0).toFixed(2)}
              </Text>
            </View>
          </Pressable>
        </View>
      )}
      
      {/* Menu Item Modal */}
      <Modal
        visible={showMenuItemModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowMenuItemModal(false)}
      >
        {selectedMenuItem && (
          <View style={[styles.modalContainer, { backgroundColor: theme.background }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Image
                source={{ uri: selectedMenuItem.imageUrl }}
                style={styles.modalImage}
                contentFit="cover"
              />
              <Pressable
                onPress={() => setShowMenuItemModal(false)}
                style={[styles.modalCloseButton, { backgroundColor: 'rgba(0,0,0,0.5)' }]}
              >
                <Ionicons name="close" size={24} color="#ffffff" />
              </Pressable>
              
              <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                  <Text style={[styles.modalTitle, { color: theme.text }]}>
                    {selectedMenuItem.name}
                  </Text>
                  {selectedMenuItem.isPopular && (
                    <Badge variant="warning" label="POPULAR" size="sm" />
                  )}
                </View>
                
                <Text style={[styles.modalDescription, { color: theme.textSecondary }]}>
                  {selectedMenuItem.description}
                </Text>
                
                <View style={styles.modalMeta}>
                  <Text style={[styles.modalPrice, { color: theme.primary }]}>
                    ${selectedMenuItem.price.toFixed(2)}
                  </Text>
                  <View style={styles.modalTags}>
                    {selectedMenuItem.isVegetarian && (
                      <View style={[styles.tag, { backgroundColor: theme.successLight }]}>
                        <Ionicons name="leaf" size={14} color={theme.success} />
                        <Text style={[styles.tagLabel, { color: theme.success }]}>Vegetarian</Text>
                      </View>
                    )}
                    {selectedMenuItem.isSpicy && (
                      <View style={[styles.tag, { backgroundColor: theme.errorLight }]}>
                        <Ionicons name="flame" size={14} color={theme.error} />
                        <Text style={[styles.tagLabel, { color: theme.error }]}>Spicy</Text>
                      </View>
                    )}
                  </View>
                </View>
                
                {selectedMenuItem.calories && (
                  <Text style={[styles.caloriesInfo, { color: theme.textTertiary }]}>
                    {selectedMenuItem.calories} calories • {selectedMenuItem.preparationTime}
                  </Text>
                )}
                
                {/* Customizations */}
                {selectedMenuItem.customizationOptions.map(group => (
                  <View key={group.id} style={styles.customizationGroup}>
                    <Text style={[styles.customizationTitle, { color: theme.text }]}>
                      {group.name}
                      {group.required && <Text style={{ color: theme.error }}> *</Text>}
                    </Text>
                    {group.options.map(option => (
                      <Pressable
                        key={option.id}
                        onPress={() => {
                          // Handle customization selection
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        }}
                        style={[styles.customizationOption, { borderColor: theme.border }]}
                      >
                        <Text style={[styles.optionName, { color: theme.text }]}>
                          {option.name}
                        </Text>
                        {option.price > 0 && (
                          <Text style={[styles.optionPrice, { color: theme.textSecondary }]}>
                            +${option.price.toFixed(2)}
                          </Text>
                        )}
                      </Pressable>
                    ))}
                  </View>
                ))}
                
                {/* Quantity Selector */}
                <View style={styles.quantitySection}>
                  <Text style={[styles.quantityLabel, { color: theme.text }]}>Quantity</Text>
                  <View style={styles.quantitySelector}>
                    <Pressable
                      onPress={() => {
                        if (quantity > 1) {
                          setQuantity(quantity - 1);
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        }
                      }}
                      style={[styles.quantityButton, { backgroundColor: theme.secondary }]}
                    >
                      <Ionicons name="remove" size={20} color={theme.text} />
                    </Pressable>
                    <Text style={[styles.quantityText, { color: theme.text }]}>{quantity}</Text>
                    <Pressable
                      onPress={() => {
                        setQuantity(quantity + 1);
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      }}
                      style={[styles.quantityButton, { backgroundColor: theme.secondary }]}
                    >
                      <Ionicons name="add" size={20} color={theme.text} />
                    </Pressable>
                  </View>
                </View>
              </View>
            </ScrollView>
            
            {/* Add to Cart Button */}
            <View style={[styles.modalFooter, { backgroundColor: theme.card, paddingBottom: insets.bottom + 16 }]}>
              <Button
                title={`Add to Cart • $${calculateItemTotal().toFixed(2)}`}
                onPress={handleAddToCart}
                variant="primary"
                size="lg"
              />
            </View>
          </View>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 100,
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
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stickyTitle: {
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  heroImage: {
    height: HEADER_HEIGHT,
    width: '100%',
  },
  heroGradient: {
    flex: 1,
    justifyContent: 'space-between',
  },
  heroButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  heroButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroButtonsRight: {
    flexDirection: 'row',
    gap: 12,
  },
  infoSection: {
    padding: 24,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -32,
  },
  infoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  infoLeft: {
    flex: 1,
  },
  restaurantName: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 4,
  },
  cuisineText: {
    fontSize: 15,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(217, 119, 6, 0.1)',
  },
  ratingText: {
    fontSize: 16,
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 14,
    fontWeight: '500',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  mapSection: {
    paddingHorizontal: 24,
    marginTop: 24,
  },
  categorySection: {
    marginTop: 24,
  },
  categoryScroll: {
    paddingHorizontal: 24,
    gap: 12,
  },
  categoryTab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryTabText: {
    fontSize: 14,
    fontWeight: '600',
  },
  menuSection: {
    paddingHorizontal: 24,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },
  menuList: {
    gap: 16,
  },
  menuItemCard: {
    marginBottom: 0,
  },
  menuItemContent: {
    flexDirection: 'row',
    padding: 16,
  },
  menuItemInfo: {
    flex: 1,
    marginRight: 16,
  },
  menuItemHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 6,
  },
  menuItemName: {
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
  },
  menuItemDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  menuItemMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuItemPrice: {
    fontSize: 18,
    fontWeight: '700',
  },
  menuItemTags: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tag: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caloriesText: {
    fontSize: 12,
  },
  menuItemImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
  },
  cartButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  cartButton: {
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  cartButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cartBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  cartButtonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
  },
  cartButtonPrice: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '700',
  },
  modalContainer: {
    flex: 1,
  },
  modalImage: {
    width: '100%',
    height: 300,
  },
  modalCloseButton: {
    position: 'absolute',
    top: 48,
    right: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContent: {
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    flex: 1,
  },
  modalDescription: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
  },
  modalMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalPrice: {
    fontSize: 22,
    fontWeight: '700',
  },
  modalTags: {
    flexDirection: 'row',
    gap: 8,
  },
  tagLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  caloriesInfo: {
    fontSize: 13,
    marginBottom: 24,
  },
  customizationGroup: {
    marginBottom: 24,
  },
  customizationTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 12,
  },
  customizationOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  optionName: {
    fontSize: 15,
  },
  optionPrice: {
    fontSize: 15,
    fontWeight: '600',
  },
  quantitySection: {
    marginTop: 8,
  },
  quantityLabel: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 12,
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  quantityButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 20,
    fontWeight: '700',
    minWidth: 40,
    textAlign: 'center',
  },
  modalFooter: {
    padding: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
});