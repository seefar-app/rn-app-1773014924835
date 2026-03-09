import { create } from 'zustand';
import { User, Address, PaymentMethod } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, phone: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, updates: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  addPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => void;
  deletePaymentMethod: (id: string) => void;
  setDefaultPaymentMethod: (id: string) => void;
  toggleFavoriteRestaurant: (restaurantId: string) => void;
}

const mockUser: User = {
  id: 'user_1',
  name: 'Alex Thompson',
  email: 'alex@example.com',
  phone: '+1 555-123-4567',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  addresses: [
    {
      id: 'addr_1',
      label: 'Home',
      street: '123 Golden Avenue',
      city: 'San Francisco',
      zipCode: '94102',
      lat: 37.7749,
      lng: -122.4194,
      isDefault: true,
      instructions: 'Ring doorbell twice',
    },
    {
      id: 'addr_2',
      label: 'Work',
      street: '456 Market Street',
      city: 'San Francisco',
      zipCode: '94103',
      lat: 37.7897,
      lng: -122.4001,
      isDefault: false,
    },
  ],
  paymentMethods: [
    {
      id: 'pm_1',
      type: 'card',
      lastFour: '4242',
      brand: 'Visa',
      expiryMonth: 12,
      expiryYear: 2026,
      isDefault: true,
      label: 'Visa •••• 4242',
    },
    {
      id: 'pm_2',
      type: 'wallet',
      isDefault: false,
      label: 'Apple Pay',
    },
    {
      id: 'pm_3',
      type: 'cash',
      isDefault: false,
      label: 'Cash on Delivery',
    },
  ],
  favoriteRestaurants: ['rest_1', 'rest_3'],
  createdAt: new Date('2024-01-15'),
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1000));
    set({ user: mockUser, isAuthenticated: true, isLoading: false });
  },

  signup: async (name: string, email: string, password: string, phone: string) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newUser: User = {
      ...mockUser,
      id: `user_${Date.now()}`,
      name,
      email,
      phone,
      addresses: [],
      paymentMethods: [],
      favoriteRestaurants: [],
      createdAt: new Date(),
    };
    set({ user: newUser, isAuthenticated: true, isLoading: false });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  updateProfile: (updates) => {
    const { user } = get();
    if (user) {
      set({ user: { ...user, ...updates } });
    }
  },

  addAddress: (address) => {
    const { user } = get();
    if (user) {
      const newAddress: Address = {
        ...address,
        id: `addr_${Date.now()}`,
      };
      set({
        user: {
          ...user,
          addresses: [...user.addresses, newAddress],
        },
      });
    }
  },

  updateAddress: (id, updates) => {
    const { user } = get();
    if (user) {
      set({
        user: {
          ...user,
          addresses: user.addresses.map(addr =>
            addr.id === id ? { ...addr, ...updates } : addr
          ),
        },
      });
    }
  },

  deleteAddress: (id) => {
    const { user } = get();
    if (user) {
      set({
        user: {
          ...user,
          addresses: user.addresses.filter(addr => addr.id !== id),
        },
      });
    }
  },

  setDefaultAddress: (id) => {
    const { user } = get();
    if (user) {
      set({
        user: {
          ...user,
          addresses: user.addresses.map(addr => ({
            ...addr,
            isDefault: addr.id === id,
          })),
        },
      });
    }
  },

  addPaymentMethod: (method) => {
    const { user } = get();
    if (user) {
      const newMethod: PaymentMethod = {
        ...method,
        id: `pm_${Date.now()}`,
      };
      set({
        user: {
          ...user,
          paymentMethods: [...user.paymentMethods, newMethod],
        },
      });
    }
  },

  deletePaymentMethod: (id) => {
    const { user } = get();
    if (user) {
      set({
        user: {
          ...user,
          paymentMethods: user.paymentMethods.filter(pm => pm.id !== id),
        },
      });
    }
  },

  setDefaultPaymentMethod: (id) => {
    const { user } = get();
    if (user) {
      set({
        user: {
          ...user,
          paymentMethods: user.paymentMethods.map(pm => ({
            ...pm,
            isDefault: pm.id === id,
          })),
        },
      });
    }
  },

  toggleFavoriteRestaurant: (restaurantId) => {
    const { user } = get();
    if (user) {
      const isFavorite = user.favoriteRestaurants.includes(restaurantId);
      set({
        user: {
          ...user,
          favoriteRestaurants: isFavorite
            ? user.favoriteRestaurants.filter(id => id !== restaurantId)
            : [...user.favoriteRestaurants, restaurantId],
        },
      });
    }
  },
}));