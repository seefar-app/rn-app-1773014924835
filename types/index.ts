export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  favoriteRestaurants: string[];
  createdAt: Date;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  zipCode: string;
  lat: number;
  lng: number;
  isDefault: boolean;
  instructions?: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'wallet' | 'cash';
  lastFour?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  label: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string[];
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder: number;
  imageUrl: string;
  coverImageUrl: string;
  isOpen: boolean;
  hours: BusinessHours[];
  address: string;
  distance: string;
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  isFeatured: boolean;
  isNew: boolean;
  tags: string[];
}

export interface BusinessHours {
  day: string;
  open: string;
  close: string;
  isClosed: boolean;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  customizationOptions: CustomizationGroup[];
  isPopular: boolean;
  isVegetarian: boolean;
  isSpicy: boolean;
  calories?: number;
  preparationTime: string;
}

export interface CustomizationGroup {
  id: string;
  name: string;
  required: boolean;
  minSelections: number;
  maxSelections: number;
  options: CustomizationOption[];
}

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
  isDefault: boolean;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  specialInstructions: string;
  selectedCustomizations: SelectedCustomization[];
  totalPrice: number;
}

export interface SelectedCustomization {
  groupId: string;
  groupName: string;
  optionIds: string[];
  optionNames: string[];
  additionalPrice: number;
}

export interface Order {
  id: string;
  userId: string;
  restaurant: Restaurant;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  tip: number;
  discount: number;
  totalPrice: number;
  status: OrderStatus;
  deliveryAddress: Address;
  paymentMethod: PaymentMethod;
  estimatedDeliveryTime: string;
  actualDeliveryTime?: string;
  deliveryPartner?: DeliveryPartner;
  createdAt: Date;
  statusHistory: StatusUpdate[];
  promoCode?: string;
}

export type OrderStatus =
  | 'pending_confirmation'
  | 'confirmed'
  | 'preparing'
  | 'ready_for_pickup'
  | 'on_the_way'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export interface StatusUpdate {
  status: OrderStatus;
  timestamp: Date;
  message: string;
}

export interface DeliveryPartner {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  currentLocation: {
    lat: number;
    lng: number;
  };
  rating: number;
  vehicle: string;
  vehiclePlate: string;
}

export interface Review {
  id: string;
  orderId: string;
  restaurantId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  images: string[];
  createdAt: Date;
  response?: {
    message: string;
    createdAt: Date;
  };
}

export interface PromoCode {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrder: number;
  maxDiscount?: number;
  expiresAt: Date;
  isValid: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  imageUrl: string;
}

export interface SearchFilters {
  cuisine: string[];
  priceRange: string[];
  rating: number;
  deliveryTime: string;
  sortBy: 'relevance' | 'rating' | 'delivery_time' | 'distance' | 'price_low' | 'price_high';
  dietaryOptions: string[];
}