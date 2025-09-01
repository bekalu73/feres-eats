// Type definitions for the data service
export type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string | null;
  category: string;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type OrderItemWithMenuItem = {
  id: number;
  orderId: number;
  menuItemId: number;
  quantity: number;
  menuItem: MenuItem;
};

export type OrderWithItems = {
  id: number;
  totalPrice: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  items: OrderItemWithMenuItem[];
};

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  isAvailable: boolean;
}

export interface CartItem {
  foodItem: FoodItem;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalPrice: number;
  status: "pending" | "confirmed" | "preparing" | "ready" | "delivered";
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateOrderRequest {
  items: Array<{
    foodItemId: string;
    quantity: number;
  }>;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
