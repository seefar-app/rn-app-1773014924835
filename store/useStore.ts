import { create } from 'zustand';
import {
  Restaurant,
  MenuItem,
  CartItem,
  Order,
  OrderStatus,
  DeliveryPartner,
  Category,
  SearchFilters,
  PromoCode,
  Review,
} from '@/types';

// Mock Data
const mockCategories: Category[] = [
  { id: 'cat_1', name: 'Pizza', icon: 'pizza-outline', imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400' },
  { id: 'cat_2', name: 'Burgers', icon: 'fast-food-outline', imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
  { id: 'cat_3', name: 'Sushi', icon: 'fish-outline', imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400' },
  { id: 'cat_4', name: 'Mexican', icon: 'restaurant-outline', imageUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400' },
  { id: 'cat_5', name: 'Chinese', icon: 'nutrition-outline', imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400' },
  { id: 'cat_6', name: 'Indian', icon: 'flame-outline', imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400' },
  { id: 'cat_7', name: 'Thai', icon: 'leaf-outline', imageUrl: 'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=400' },
  { id: 'cat_8', name: 'Desserts', icon: 'ice-cream-outline', imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400' },
];

const mockRestaurants: Restaurant[] = [
  {
    id: 'rest_1',
    name: 'Golden Dragon Kitchen',
    cuisine: ['Chinese', 'Asian'],
    rating: 4.8,
    reviewCount: 324,
    deliveryTime: '25-35 min',
    deliveryFee: 2.99,
    minOrder: 15,
    imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400',
    coverImageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800',
    isOpen: true,
    hours: [{ day: 'Mon-Sun', open: '11:00 AM', close: '10:00 PM', isClosed: false }],
    address: '123 Golden Gate Ave, SF',
    distance: '0.8 mi',
    priceRange: '$$',
    isFeatured: true,
    isNew: false,
    tags: ['Family Style', 'Szechuan', 'Dim Sum'],
  },
  {
    id: 'rest_2',
    name: 'Sunrise Sushi Bar',
    cuisine: ['Japanese', 'Sushi'],
    rating: 4.9,
    reviewCount: 512,
    deliveryTime: '30-40 min',
    deliveryFee: 3.99,
    minOrder: 20,
    imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400',
    coverImageUrl: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800',
    isOpen: true,
    hours: [{ day: 'Mon-Sun', open: '12:00 PM', close: '11:00 PM', isClosed: false }],
    address: '456 Sunset Blvd, SF',
    distance: '1.2 mi',
    priceRange: '$$$',
    isFeatured: true,
    isNew: false,
    tags: ['Omakase', 'Fresh Fish', 'Premium'],
  },
  {
    id: 'rest_3',
    name: 'Bella Italia Trattoria',
    cuisine: ['Italian', 'Pizza'],
    rating: 4.7,
    reviewCount: 289,
    deliveryTime: '20-30 min',
    deliveryFee: 1.99,
    minOrder: 12,
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    coverImageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
    isOpen: true,
    hours: [{ day: 'Mon-Sun', open: '11:00 AM', close: '10:30 PM', isClosed: false }],
    address: '789 Roma Street, SF',
    distance: '0.5 mi',
    priceRange: '$$',
    isFeatured: false,
    isNew: true,
    tags: ['Wood-Fired', 'Pasta', 'Wine Bar'],
  },
  {
    id: 'rest_4',
    name: 'El Sol Mexican Grill',
    cuisine: ['Mexican', 'Tacos'],
    rating: 4.6,
    reviewCount: 198,
    deliveryTime: '15-25 min',
    deliveryFee: 1.49,
    minOrder: 10,
    imageUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400',
    coverImageUrl: 'https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?w=800',
    isOpen: true,
    hours: [{ day: 'Mon-Sun', open: '10:00 AM', close: '11:00 PM', isClosed: false }],
    address: '321 Mission St, SF',
    distance: '0.3 mi',
    priceRange: '$',
    isFeatured: false,
    isNew: false,
    tags: ['Street Tacos', 'Burritos', 'Fresh Salsa'],
  },
  {
    id: 'rest_5',
    name: 'Burger Barn Premium',
    cuisine: ['American', 'Burgers'],
    rating: 4.5,
    reviewCount: 445,
    deliveryTime: '20-30 min',
    deliveryFee: 2.49,
    minOrder: 12,
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
    coverImageUrl: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800',
    isOpen: true,
    hours: [{ day: 'Mon-Sun', open: '11:00 AM', close: '12:00 AM', isClosed: false }],
    address: '555 Market St, SF',
    distance: '0.9 mi',
    priceRange: '$$',
    isFeatured: true,
    isNew: false,
    tags: ['Wagyu', 'Craft Beer', 'Loaded Fries'],
  },
  {
    id: 'rest_6',
    name: 'Spice Route Indian',
    cuisine: ['Indian', 'Curry'],
    rating: 4.8,
    reviewCount: 267,
    deliveryTime: '35-45 min',
    deliveryFee: 2.99,
    minOrder: 18,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
    coverImageUrl: 'https://images.unsplash.com/photo-1517244683847-7456b63c5969?w=800',
    isOpen: true,
    hours: [{ day: 'Mon-Sun', open: '11:30 AM', close: '10:00 PM', isClosed: false }],
    address: '888 Curry Lane, SF',
    distance: '1.5 mi',
    priceRange: '$$',
    isFeatured: false,
    isNew: false,
    tags: ['Tandoori', 'Biryani', 'Naan'],
  },
];

const mockMenuItems: Record<string, MenuItem[]> = {
  rest_1: [
    {
      id: 'item_1_1',
      restaurantId: 'rest_1',
      name: 'Kung Pao Chicken',
      description: 'Tender chicken stir-fried with peanuts, vegetables, and chili peppers in a savory sauce',
      price: 16.99,
      imageUrl: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400',
      category: 'Mains',
      isPopular: true,
      isVegetarian: false,
      isSpicy: true,
      calories: 650,
      preparationTime: '15-20 min',
      customizationOptions: [
        {
          id: 'spice_level',
          name: 'Spice Level',
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: 'mild', name: 'Mild', price: 0, isDefault: true },
            { id: 'medium', name: 'Medium', price: 0, isDefault: false },
            { id: 'hot', name: 'Hot', price: 0, isDefault: false },
            { id: 'extra_hot', name: 'Extra Hot', price: 0, isDefault: false },
          ],
        },
        {
          id: 'add_ons',
          name: 'Add-ons',
          required: false,
          minSelections: 0,
          maxSelections: 3,
          options: [
            { id: 'extra_chicken', name: 'Extra Chicken', price: 4.00, isDefault: false },
            { id: 'extra_peanuts', name: 'Extra Peanuts', price: 1.50, isDefault: false },
            { id: 'steamed_rice', name: 'Steamed Rice', price: 2.50, isDefault: false },
          ],
        },
      ],
    },
    {
      id: 'item_1_2',
      restaurantId: 'rest_1',
      name: 'Dim Sum Platter',
      description: 'Assortment of steamed dumplings including har gow, siu mai, and char siu bao',
      price: 22.99,
      imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400',
      category: 'Appetizers',
      isPopular: true,
      isVegetarian: false,
      isSpicy: false,
      calories: 480,
      preparationTime: '20-25 min',
      customizationOptions: [],
    },
    {
      id: 'item_1_3',
      restaurantId: 'rest_1',
      name: 'Mapo Tofu',
      description: 'Silken tofu in spicy Sichuan chili sauce with minced pork and Sichuan peppercorns',
      price: 14.99,
      imageUrl: 'https://images.unsplash.com/photo-1582452932781-1b1c6b76c2ed?w=400',
      category: 'Mains',
      isPopular: false,
      isVegetarian: false,
      isSpicy: true,
      calories: 420,
      preparationTime: '12-15 min',
      customizationOptions: [],
    },
    {
      id: 'item_1_4',
      restaurantId: 'rest_1',
      name: 'Vegetable Fried Rice',
      description: 'Wok-tossed jasmine rice with seasonal vegetables, egg, and green onions',
      price: 12.99,
      imageUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
      category: 'Rice & Noodles',
      isPopular: true,
      isVegetarian: true,
      isSpicy: false,
      calories: 520,
      preparationTime: '10-12 min',
      customizationOptions: [
        {
          id: 'protein',
          name: 'Add Protein',
          required: false,
          minSelections: 0,
          maxSelections: 1,
          options: [
            { id: 'chicken', name: 'Chicken', price: 4.00, isDefault: false },
            { id: 'shrimp', name: 'Shrimp', price: 5.00, isDefault: false },
            { id: 'tofu', name: 'Tofu', price: 3.00, isDefault: false },
          ],
        },
      ],
    },
  ],
  rest_2: [
    {
      id: 'item_2_1',
      restaurantId: 'rest_2',
      name: 'Premium Sashimi Platter',
      description: 'Chef\'s selection of 15 pieces of the freshest sashimi including tuna, salmon, and yellowtail',
      price: 38.99,
      imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400',
      category: 'Sashimi',
      isPopular: true,
      isVegetarian: false,
      isSpicy: false,
      calories: 320,
      preparationTime: '10-15 min',
      customizationOptions: [],
    },
    {
      id: 'item_2_2',
      restaurantId: 'rest_2',
      name: 'Dragon Roll',
      description: 'Shrimp tempura and cucumber topped with avocado, eel, and sweet sauce',
      price: 18.99,
      imageUrl: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400',
      category: 'Specialty Rolls',
      isPopular: true,
      isVegetarian: false,
      isSpicy: false,
      calories: 450,
      preparationTime: '15-20 min',
      customizationOptions: [],
    },
    {
      id: 'item_2_3',
      restaurantId: 'rest_2',
      name: 'Spicy Tuna Roll',
      description: 'Fresh tuna mixed with spicy mayo and sriracha, topped with tempura crunch',
      price: 14.99,
      imageUrl: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400',
      category: 'Rolls',
      isPopular: true,
      isVegetarian: false,
      isSpicy: true,
      calories: 380,
      preparationTime: '12-15 min',
      customizationOptions: [],
    },
  ],
  rest_3: [
    {
      id: 'item_3_1',
      restaurantId: 'rest_3',
      name: 'Margherita Pizza',
      description: 'San Marzano tomatoes, fresh mozzarella, basil, and extra virgin olive oil on wood-fired crust',
      price: 18.99,
      imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
      category: 'Pizza',
      isPopular: true,
      isVegetarian: true,
      isSpicy: false,
      calories: 720,
      preparationTime: '15-20 min',
      customizationOptions: [
        {
          id: 'size',
          name: 'Size',
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: 'personal', name: 'Personal (10")', price: 0, isDefault: true },
            { id: 'medium', name: 'Medium (14")', price: 6.00, isDefault: false },
            { id: 'large', name: 'Large (18")', price: 10.00, isDefault: false },
          ],
        },
        {
          id: 'toppings',
          name: 'Extra Toppings',
          required: false,
          minSelections: 0,
          maxSelections: 5,
          options: [
            { id: 'pepperoni', name: 'Pepperoni', price: 2.50, isDefault: false },
            { id: 'mushrooms', name: 'Mushrooms', price: 2.00, isDefault: false },
            { id: 'olives', name: 'Olives', price: 1.50, isDefault: false },
            { id: 'extra_cheese', name: 'Extra Cheese', price: 3.00, isDefault: false },
          ],
        },
      ],
    },
    {
      id: 'item_3_2',
      restaurantId: 'rest_3',
      name: 'Truffle Pasta',
      description: 'Fresh tagliatelle with black truffle cream sauce, parmesan, and truffle oil',
      price: 24.99,
      imageUrl: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400',
      category: 'Pasta',
      isPopular: true,
      isVegetarian: true,
      isSpicy: false,
      calories: 680,
      preparationTime: '18-22 min',
      customizationOptions: [],
    },
    {
      id: 'item_3_3',
      restaurantId: 'rest_3',
      name: 'Tiramisu',
      description: 'Classic Italian dessert with espresso-soaked ladyfingers and mascarpone cream',
      price: 9.99,
      imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
      category: 'Desserts',
      isPopular: true,
      isVegetarian: true,
      isSpicy: false,
      calories: 420,
      preparationTime: '5 min',
      customizationOptions: [],
    },
  ],
};

const mockDeliveryPartner: DeliveryPartner = {
  id: 'driver_1',
  name: 'Michael Chen',
  phone: '+1 555-987-6543',
  avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
  currentLocation: {
    lat: 37.7749,
    lng: -122.4194,
  },
  rating: 4.9,
  vehicle: 'Honda Civic',
  vehiclePlate: 'ABC 1234',
};

const mockPromoCodes: PromoCode[] = [
  {
    id: 'promo_1',
    code: 'GOLDEN20',
    description: '20% off your first order',
    discountType: 'percentage',
    discountValue: 20,
    minOrder: 15,
    maxDiscount: 10,
    expiresAt: new Date('2025-12-31'),
    isValid: true,
  },
  {
    id: 'promo_2',
    code: 'FREESHIP',
    description: 'Free delivery on orders over $25',
    discountType: 'fixed',
    discountValue: 3.99,
    minOrder: 25,
    expiresAt: new Date('2025-06-30'),
    isValid: true,
  },
];

interface StoreState {
  // Data
  categories: Category[];
  restaurants: Restaurant[];
  menuItems: Record<string, MenuItem[]>;
  promoCodes: PromoCode[];
  
  // Cart
  cartItems: CartItem[];
  cartRestaurantId: string | null;
  
  // Orders
  orders: Order[];
  activeOrder: Order | null;
  
  // Search
  searchQuery: string;
  searchFilters: SearchFilters;
  
  // UI State
  isLoading: boolean;
  selectedCategory: string | null;
  
  // Actions - Restaurants
  getRestaurant: (id: string) => Restaurant | undefined;
  getMenuItems: (restaurantId: string) => MenuItem[];
  getFeaturedRestaurants: () => Restaurant[];
  searchRestaurants: (query: string) => Restaurant[];
  
  // Actions - Cart
  addToCart: (menuItem: MenuItem, quantity: number, customizations: any[], instructions: string) => void;
  updateCartItemQuantity: (cartItemId: string, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  getCartTotal: () => { subtotal: number; deliveryFee: number; serviceFee: number; total: number };
  
  // Actions - Orders
  createOrder: (deliveryAddressId: string, paymentMethodId: string, tip: number, promoCode?: string) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  setActiveOrder: (order: Order | null) => void;
  getOrderById: (id: string) => Order | undefined;
  
  // Actions - Search
  setSearchQuery: (query: string) => void;
  setSearchFilters: (filters: Partial<SearchFilters>) => void;
  resetFilters: () => void;
  
  // Actions - Categories
  setSelectedCategory: (categoryId: string | null) => void;
  
  // Actions - Promo
  validatePromoCode: (code: string, subtotal: number) => PromoCode | null;
}

const defaultFilters: SearchFilters = {
  cuisine: [],
  priceRange: [],
  rating: 0,
  deliveryTime: '',
  sortBy: 'relevance',
  dietaryOptions: [],
};

export const useStore = create<StoreState>((set, get) => ({
  // Initial Data
  categories: mockCategories,
  restaurants: mockRestaurants,
  menuItems: mockMenuItems,
  promoCodes: mockPromoCodes,
  
  // Cart
  cartItems: [],
  cartRestaurantId: null,
  
  // Orders
  orders: [],
  activeOrder: null,
  
  // Search
  searchQuery: '',
  searchFilters: defaultFilters,
  
  // UI
  isLoading: false,
  selectedCategory: null,

  // Restaurant Actions
  getRestaurant: (id) => {
    return get().restaurants.find(r => r.id === id);
  },

  getMenuItems: (restaurantId) => {
    return get().menuItems[restaurantId] || [];
  },

  getFeaturedRestaurants: () => {
    return get().restaurants.filter(r => r.isFeatured);
  },

  searchRestaurants: (query) => {
    const { restaurants, searchFilters } = get();
    let results = restaurants;
    
    if (query) {
      const lowerQuery = query.toLowerCase();
      results = results.filter(r =>
        r.name.toLowerCase().includes(lowerQuery) ||
        r.cuisine.some(c => c.toLowerCase().includes(lowerQuery)) ||
        r.tags.some(t => t.toLowerCase().includes(lowerQuery))
      );
    }
    
    if (searchFilters.cuisine.length > 0) {
      results = results.filter(r =>
        r.cuisine.some(c => searchFilters.cuisine.includes(c))
      );
    }
    
    if (searchFilters.rating > 0) {
      results = results.filter(r => r.rating >= searchFilters.rating);
    }
    
    if (searchFilters.priceRange.length > 0) {
      results = results.filter(r => searchFilters.priceRange.includes(r.priceRange));
    }
    
    switch (searchFilters.sortBy) {
      case 'rating':
        results.sort((a, b) => b.rating - a.rating);
        break;
      case 'delivery_time':
        results.sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
        break;
      case 'distance':
        results.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
        break;
    }
    
    return results;
  },

  // Cart Actions
  addToCart: (menuItem, quantity, customizations, instructions) => {
    const { cartItems, cartRestaurantId } = get();
    
    // If adding from different restaurant, clear cart first
    if (cartRestaurantId && cartRestaurantId !== menuItem.restaurantId) {
      set({ cartItems: [], cartRestaurantId: null });
    }
    
    const additionalPrice = customizations.reduce((sum: number, c: any) => sum + (c.additionalPrice || 0), 0);
    const totalPrice = (menuItem.price + additionalPrice) * quantity;
    
    const newCartItem: CartItem = {
      id: `cart_${Date.now()}`,
      menuItem,
      quantity,
      specialInstructions: instructions,
      selectedCustomizations: customizations,
      totalPrice,
    };
    
    set({
      cartItems: [...cartItems, newCartItem],
      cartRestaurantId: menuItem.restaurantId,
    });
  },

  updateCartItemQuantity: (cartItemId, quantity) => {
    const { cartItems } = get();
    
    if (quantity <= 0) {
      get().removeFromCart(cartItemId);
      return;
    }
    
    set({
      cartItems: cartItems.map(item => {
        if (item.id === cartItemId) {
          const pricePerUnit = item.totalPrice / item.quantity;
          return {
            ...item,
            quantity,
            totalPrice: pricePerUnit * quantity,
          };
        }
        return item;
      }),
    });
  },

  removeFromCart: (cartItemId) => {
    const { cartItems } = get();
    const newItems = cartItems.filter(item => item.id !== cartItemId);
    
    set({
      cartItems: newItems,
      cartRestaurantId: newItems.length === 0 ? null : get().cartRestaurantId,
    });
  },

  clearCart: () => {
    set({ cartItems: [], cartRestaurantId: null });
  },

  getCartTotal: () => {
    const { cartItems, cartRestaurantId, restaurants } = get();
    const subtotal = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
    const restaurant = restaurants.find(r => r.id === cartRestaurantId);
    const deliveryFee = restaurant?.deliveryFee || 0;
    const serviceFee = subtotal * 0.05; // 5% service fee
    
    return {
      subtotal,
      deliveryFee,
      serviceFee: Math.round(serviceFee * 100) / 100,
      total: Math.round((subtotal + deliveryFee + serviceFee) * 100) / 100,
    };
  },

  // Order Actions
  createOrder: async (deliveryAddressId, paymentMethodId, tip, promoCode) => {
    const { cartItems, cartRestaurantId, restaurants } = get();
    const { subtotal, deliveryFee, serviceFee } = get().getCartTotal();
    
    const restaurant = restaurants.find(r => r.id === cartRestaurantId)!;
    
    let discount = 0;
    if (promoCode) {
      const promo = get().validatePromoCode(promoCode, subtotal);
      if (promo) {
        discount = promo.discountType === 'percentage'
          ? Math.min(subtotal * (promo.discountValue / 100), promo.maxDiscount || Infinity)
          : promo.discountValue;
      }
    }
    
    const newOrder: Order = {
      id: `order_${Date.now()}`,
      userId: 'user_1',
      restaurant,
      items: cartItems,
      subtotal,
      deliveryFee,
      serviceFee,
      tip,
      discount,
      totalPrice: subtotal + deliveryFee + serviceFee + tip - discount,
      status: 'pending_confirmation',
      deliveryAddress: {
        id: deliveryAddressId,
        label: 'Home',
        street: '123 Golden Avenue',
        city: 'San Francisco',
        zipCode: '94102',
        lat: 37.7749,
        lng: -122.4194,
        isDefault: true,
      },
      paymentMethod: {
        id: paymentMethodId,
        type: 'card',
        lastFour: '4242',
        brand: 'Visa',
        isDefault: true,
        label: 'Visa •••• 4242',
      },
      estimatedDeliveryTime: '30-40 min',
      createdAt: new Date(),
      statusHistory: [
        {
          status: 'pending_confirmation',
          timestamp: new Date(),
          message: 'Order placed successfully',
        },
      ],
      promoCode,
    };
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    set(state => ({
      orders: [newOrder, ...state.orders],
      activeOrder: newOrder,
      cartItems: [],
      cartRestaurantId: null,
    }));
    
    // Simulate order status updates
    setTimeout(() => {
      get().updateOrderStatus(newOrder.id, 'confirmed');
    }, 3000);
    
    setTimeout(() => {
      get().updateOrderStatus(newOrder.id, 'preparing');
    }, 8000);
    
    return newOrder;
  },

  updateOrderStatus: (orderId, status) => {
    set(state => ({
      orders: state.orders.map(order => {
        if (order.id === orderId) {
          const statusMessages: Record<OrderStatus, string> = {
            pending_confirmation: 'Order placed',
            confirmed: 'Restaurant confirmed your order',
            preparing: 'Your food is being prepared',
            ready_for_pickup: 'Ready for pickup',
            on_the_way: 'Driver is on the way',
            delivered: 'Order delivered',
            cancelled: 'Order cancelled',
            refunded: 'Refund processed',
          };
          
          return {
            ...order,
            status,
            deliveryPartner: status === 'on_the_way' ? mockDeliveryPartner : order.deliveryPartner,
            statusHistory: [
              ...order.statusHistory,
              {
                status,
                timestamp: new Date(),
                message: statusMessages[status],
              },
            ],
          };
        }
        return order;
      }),
      activeOrder: state.activeOrder?.id === orderId
        ? {
            ...state.activeOrder,
            status,
            deliveryPartner: status === 'on_the_way' ? mockDeliveryPartner : state.activeOrder.deliveryPartner,
          }
        : state.activeOrder,
    }));
  },

  setActiveOrder: (order) => {
    set({ activeOrder: order });
  },

  getOrderById: (id) => {
    return get().orders.find(o => o.id === id);
  },

  // Search Actions
  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },

  setSearchFilters: (filters) => {
    set(state => ({
      searchFilters: { ...state.searchFilters, ...filters },
    }));
  },

  resetFilters: () => {
    set({ searchFilters: defaultFilters });
  },

  // Category Actions
  setSelectedCategory: (categoryId) => {
    set({ selectedCategory: categoryId });
  },

  // Promo Actions
  validatePromoCode: (code, subtotal) => {
    const promo = get().promoCodes.find(p => p.code.toUpperCase() === code.toUpperCase());
    
    if (!promo) return null;
    if (!promo.isValid) return null;
    if (new Date() > promo.expiresAt) return null;
    if (subtotal < promo.minOrder) return null;
    
    return promo;
  },
}));