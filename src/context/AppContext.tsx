import React, { createContext, useContext, useReducer, useCallback } from 'react';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  calories: number;
  image: string;
  category: string;
  modifiers?: Modifier[];
}

export interface Modifier {
  id: string;
  name: string;
  options: ModifierOption[];
  required?: boolean;
}

export interface ModifierOption {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  selectedModifiers: Record<string, string>;
  totalPrice: number;
}

export type Screen = 'home' | 'item-detail' | 'cart' | 'checkout' | 'order-tracking' | 'tv-menu';

interface AppState {
  screen: Screen;
  selectedItem: MenuItem | null;
  cart: CartItem[];
  activeCategory: string;
  searchQuery: string;
  orderStatus: 'idle' | 'preparing' | 'ready' | 'completed';
  isTVMode: boolean;
}

type AppAction =
  | { type: 'NAVIGATE'; screen: Screen }
  | { type: 'SELECT_ITEM'; item: MenuItem }
  | { type: 'SET_CATEGORY'; category: string }
  | { type: 'SET_SEARCH'; query: string }
  | { type: 'ADD_TO_CART'; item: CartItem }
  | { type: 'REMOVE_FROM_CART'; cartItemId: string }
  | { type: 'UPDATE_QUANTITY'; cartItemId: string; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'PLACE_ORDER' }
  | { type: 'UPDATE_ORDER_STATUS'; status: 'idle' | 'preparing' | 'ready' | 'completed' }
  | { type: 'TOGGLE_TV_MODE' }
  | { type: 'GO_BACK' };

const initialState: AppState = {
  screen: 'home',
  selectedItem: null,
  cart: [],
  activeCategory: 'All',
  searchQuery: '',
  orderStatus: 'idle',
  isTVMode: false,
};

const screenHistory: Screen[] = ['home'];

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'NAVIGATE':
      if (state.screen !== action.screen) {
        screenHistory.push(action.screen);
      }
      return { ...state, screen: action.screen };
    case 'SELECT_ITEM':
      screenHistory.push('item-detail');
      return { ...state, selectedItem: action.item, screen: 'item-detail' };
    case 'SET_CATEGORY':
      return { ...state, activeCategory: action.category };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.query };
    case 'ADD_TO_CART': {
      const existingIndex = state.cart.findIndex(
        (ci) =>
          ci.menuItem.id === action.item.menuItem.id &&
          JSON.stringify(ci.selectedModifiers) === JSON.stringify(action.item.selectedModifiers)
      );
      if (existingIndex >= 0) {
        const updatedCart = [...state.cart];
        updatedCart[existingIndex].quantity += action.item.quantity;
        updatedCart[existingIndex].totalPrice += action.item.totalPrice;
        return { ...state, cart: updatedCart };
      }
      return { ...state, cart: [...state.cart, action.item] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((ci) => ci.id !== action.cartItemId) };
    case 'UPDATE_QUANTITY':
      if (action.quantity <= 0) {
        return { ...state, cart: state.cart.filter((ci) => ci.id !== action.cartItemId) };
      }
      return {
        ...state,
        cart: state.cart.map((ci) =>
          ci.id === action.cartItemId
            ? { ...ci, quantity: action.quantity, totalPrice: (ci.totalPrice / ci.quantity) * action.quantity }
            : ci
        ),
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'PLACE_ORDER':
      screenHistory.push('order-tracking');
      return { ...state, screen: 'order-tracking', orderStatus: 'preparing' };
    case 'UPDATE_ORDER_STATUS':
      return { ...state, orderStatus: action.status };
    case 'TOGGLE_TV_MODE':
      return { ...state, isTVMode: !state.isTVMode };
    case 'GO_BACK':
      screenHistory.pop();
      const previousScreen = screenHistory[screenHistory.length - 1] || 'home';
      return { ...state, screen: previousScreen };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  navigate: (screen: Screen) => void;
  goBack: () => void;
  cartTotal: number;
  cartCount: number;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const navigate = useCallback((screen: Screen) => {
    dispatch({ type: 'NAVIGATE', screen });
  }, []);

  const goBack = useCallback(() => {
    dispatch({ type: 'GO_BACK' });
  }, []);

  const cartTotal = state.cart.reduce((sum, ci) => sum + ci.totalPrice, 0);
  const cartCount = state.cart.reduce((sum, ci) => sum + ci.quantity, 0);

  return (
    <AppContext.Provider value={{ state, dispatch, navigate, goBack, cartTotal, cartCount }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
