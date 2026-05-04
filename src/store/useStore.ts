import { create } from 'zustand';
import { Product, ChatMessage } from '../types';

interface AppState {
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  
  chatMessages: ChatMessage[];
  addChatMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  clearChat: () => void;
}

export const useStore = create<AppState>((set) => ({
  cart: [],
  addToCart: (product) => set((state) => ({ 
    cart: [...state.cart, product] 
  })),
  removeFromCart: (productId) => set((state) => ({ 
    cart: state.cart.filter((p) => p.id !== productId) 
  })),
  clearCart: () => set({ cart: [] }),
  
  chatMessages: [
    {
      id: 'initial',
      role: 'assistant',
      content: 'Welcome to AetherArt. I am your neural art guide. How may I assist you?',
      timestamp: Date.now(),
    }
  ],
  addChatMessage: (msg) => set((state) => ({
    chatMessages: [
      ...state.chatMessages,
      { ...msg, id: Math.random().toString(36).substr(2, 9), timestamp: Date.now() }
    ]
  })),
  clearChat: () => set({ chatMessages: [] }),
}));
