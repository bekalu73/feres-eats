import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartState, CartItem, FoodItem } from '../../types';

const initialState: CartState = {
  items: [],
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ foodItem: FoodItem; quantity: number }>) => {
      const { foodItem, quantity } = action.payload;
      const existingItemIndex = state.items.findIndex(item => item.foodItem.id === foodItem.id);
      
      if (existingItemIndex >= 0) {
        // Update existing item quantity
        state.items[existingItemIndex].quantity += quantity;
      } else {
        // Add new item
        state.items.push({ foodItem, quantity });
      }
      
      // Recalculate total price
      state.totalPrice = state.items.reduce(
        (total, item) => total + (item.foodItem.price * item.quantity),
        0
      );
    },
    
    updateCartItemQuantity: (state, action: PayloadAction<{ foodItemId: string; quantity: number }>) => {
      const { foodItemId, quantity } = action.payload;
      const itemIndex = state.items.findIndex(item => item.foodItem.id === foodItemId);
      
      if (itemIndex >= 0) {
        if (quantity <= 0) {
          // Remove item if quantity is 0 or negative
          state.items.splice(itemIndex, 1);
        } else {
          // Update quantity
          state.items[itemIndex].quantity = quantity;
        }
        
        // Recalculate total price
        state.totalPrice = state.items.reduce(
          (total, item) => total + (item.foodItem.price * item.quantity),
          0
        );
      }
    },
    
    removeFromCart: (state, action: PayloadAction<string>) => {
      const foodItemId = action.payload;
      state.items = state.items.filter(item => item.foodItem.id !== foodItemId);
      
      // Recalculate total price
      state.totalPrice = state.items.reduce(
        (total, item) => total + (item.foodItem.price * item.quantity),
        0
      );
    },
    
    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
    },
  },
});

export const { addToCart, updateCartItemQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
