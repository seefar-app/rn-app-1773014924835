import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Animated,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CartItem as CartItemType } from '@/types';

export default function CartScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  
  const {
    cartItems,
    cartRestaurantId,
    getRestaurant,
    updateCartItemQuantity,
    removeFromCart,
    clearCart,
    getCartTotal,
  } = useStore();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const restaurant = cartRestaurantId ? getRestaurant(cartRestaurantId) : null;
  const { subtotal, deliveryFee, serviceFee, total } = getCartTotal();
  
  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    updateCartItemQuantity(itemId, newQuantity);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };
  
  const handleRemoveItem = (itemId: string) => {
    removeFromCart(itemId);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };
  
  const handleClearCart = () => {
    clearCart();
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  };
  
  const handleCheckout = () => {
    router.push('/checkout');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };
  
  const renderCartItem = ({ item, index }: { item: CartItemType; index: number }) => (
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
      <Card variant="elevated" style={styles.cartItemCard}>
        <View style={styles.cartItemContent}>
          <Image
            source={{ uri: item.menuItem.imageUrl }}
            style={styles.cartItemImage}
            contentFit="cover"
          />
          <View style={styles.cartItemInfo}>
            <Text style={[styles.cartItemName, { color: theme.text }]} numberOfLines={2}>
              {item.menuItem.name}
            </Text>
            {item.selectedCustomizations.length > 0 && (
              <Text style={[styles.customizationsText, { color: theme.textSecondary }]} numberOfLines={2}>
                {item.selectedCustomizations.map(c => c.optionNames.join(', ')).join(' • ')}
              </Text>
            )}
            {item.specialInstructions && (
              <Text style={[styles.instructionsText, { color: theme.textTertiary }]} numberOfLines={1}>
                Note: {item.specialInstructions}
              </Text>
            )}
            <Text style={[styles.cartItemPrice, { color: theme.primary }]}>
              ${item.totalPrice.toFixed(2)}
            </Text>
          </View>
        </View>
        
        <View style={styles.cartItemActions}>
          <View style={styles.quantityControls}>
            <Pressable
              onPress={() => handleUpdateQuantity(item.id, item.quantity - 1)}
              style={[styles.quantityButton, { backgroundColor: theme.secondary }]}
            >
              <Ionicons name="remove" size={18} color={theme.text} />
            </Pressable>
            <Text style={[styles.quantityText, { color: theme.text }]}>{item.quantity}</Text>
            <Pressable
              onPress={() => handleUpdateQuantity(item.id, item.quantity + 1)}
              style={[styles.quantityButton, { backgroundColor: theme.secondary }]}
            >
              <Ionicons name="add" size={18} color={theme.text} />
            </Pressable>
          </View>
          
          <Pressable
            onPress={() => handleRemoveItem(item.id)}
            style={[styles.removeButton, { backgroundColor: theme.errorLight }]}
          >
            <Ionicons name="trash-outline" size={18} color={theme.error} />
          </Pressable>
        </View>
      </Card>
    </Animated.View>
  );
  
  if (cartItems.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Cart</Text>
        </View>
        
        <View style={styles.emptyContainer}>
          <View style={[styles.emptyIcon, { backgroundColor: theme.secondary }]}>
            <Ionicons name="cart-outline" size={64} color={theme.textTertiary} />
          </View>
          <Text style={[styles.emptyTitle, { color: theme.text }]}>Your cart is empty</Text>
          <Text style={[styles.emptySubtitle, { color: theme.textSecondary }]}>
            Add items from a restaurant to get started
          </Text>
          <Button
            title="Browse Restaurants"
            onPress={() => router.push('/(tabs)/')}
            variant="primary"
            size="lg"
            style={styles.browseButton}
          />
        </View>
      </View>
    );
  }
  
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Cart</Text>
        <Pressable onPress={handleClearCart}>
          <Text style={[styles.clearButton, { color: theme.error }]}>Clear All</Text>
        </Pressable>
      </View>
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Restaurant Info */}
        {restaurant && (
          <Card variant="elevated" style={styles.restaurantCard}>
            <View style={styles.restaurantInfo}>
              <Image
                source={{ uri: restaurant.imageUrl }}
                style={styles.restaurantImage}
                contentFit="cover"
              />
              <View style={styles.restaurantDetails}>
                <Text style={[styles.restaurantName, { color: theme.text }]}>
                  {restaurant.name}
                </Text>
                <View style={styles.restaurantMeta}>
                  <Ionicons name="time-outline" size={14} color={theme.textTertiary} />
                  <Text style={[styles.restaurantMetaText, { color: theme.textSecondary }]}>
                    {restaurant.deliveryTime}
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        )}
        
        {/* Cart Items */}
        <View style={styles.itemsSection}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Items</Text>
          <FlatList
            data={cartItems}
            renderItem={renderCartItem}
            keyExtractor={item => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.itemsList}
          />
        </View>
        
        {/* Order Summary */}
        <Card variant="elevated" style={styles.summaryCard}>
          <Text style={[styles.summaryTitle, { color: theme.text }]}>Order Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Subtotal</Text>
            <Text style={[styles.summaryValue, { color: theme.text }]}>
              ${subtotal.toFixed(2)}
            </Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Delivery Fee</Text>
            <Text style={[styles.summaryValue, { color: theme.text }]}>
              ${deliveryFee.toFixed(2)}
            </Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Service Fee</Text>
            <Text style={[styles.summaryValue, { color: theme.text }]}>
              ${serviceFee.toFixed(2)}
            </Text>
          </View>
          
          <View style={[styles.summaryDivider, { backgroundColor: theme.border }]} />
          
          <View style={styles.summaryRow}>
            <Text style={[styles.totalLabel, { color: theme.text }]}>Total</Text>
            <Text style={[styles.totalValue, { color: theme.primary }]}>
              ${total.toFixed(2)}
            </Text>
          </View>
        </Card>
        
        <View style={{ height: 120 }} />
      </ScrollView>
      
      {/* Checkout Button */}
      <View style={[styles.checkoutContainer, { backgroundColor: theme.card, paddingBottom: insets.bottom + 16 }]}>
        <Button
          title={`Proceed to Checkout • $${total.toFixed(2)}`}
          onPress={handleCheckout}
          variant="primary"
          size="lg"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
  },
  clearButton: {
    fontSize: 15,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 48,
  },
  emptyIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 32,
  },
  browseButton: {
    minWidth: 200,
  },
  restaurantCard: {
    marginHorizontal: 24,
    marginTop: 8,
  },
  restaurantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  restaurantImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  restaurantDetails: {
    marginLeft: 16,
    flex: 1,
  },
  restaurantName: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  restaurantMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  restaurantMetaText: {
    fontSize: 13,
  },
  itemsSection: {
    marginTop: 24,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  itemsList: {
    gap: 12,
  },
  cartItemCard: {
    padding: 16,
  },
  cartItemContent: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  cartItemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  cartItemInfo: {
    marginLeft: 16,
    flex: 1,
  },
  cartItemName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  customizationsText: {
    fontSize: 13,
    marginBottom: 4,
  },
  instructionsText: {
    fontSize: 12,
    fontStyle: 'italic',
    marginBottom: 8,
  },
  cartItemPrice: {
    fontSize: 17,
    fontWeight: '700',
  },
  cartItemActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  quantityButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 17,
    fontWeight: '700',
    minWidth: 24,
    textAlign: 'center',
  },
  removeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryCard: {
    marginHorizontal: 24,
    marginTop: 24,
    padding: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 15,
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
  },
  summaryDivider: {
    height: 1,
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  checkoutContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
});