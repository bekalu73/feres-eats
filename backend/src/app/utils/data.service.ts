import prisma from "../configs/db.config";
import {
  FoodItem,
  Order,
  CartItem,
  MenuItem,
  OrderItemWithMenuItem,
  OrderWithItems,
} from "../types";

class DataService {
  // Food Items methods
  async getAllFoodItems(): Promise<FoodItem[]> {
    try {
      const menuItems = await prisma.menuItem.findMany({
        where: { isAvailable: true },
        orderBy: { name: "asc" },
      });

      return menuItems.map((item: MenuItem) => ({
        id: item.id.toString(),
        name: item.name,
        description: item.description,
        price: item.price,
        imageUrl: item.imageUrl || "",
        category: item.category,
        isAvailable: item.isAvailable,
      }));
    } catch (error) {
      console.error("Error fetching food items:", error);
      return [];
    }
  }

  async getFoodItemById(id: string): Promise<FoodItem | undefined> {
    try {
      const menuItem = await prisma.menuItem.findFirst({
        where: {
          id: parseInt(id),
          isAvailable: true,
        },
      });

      if (!menuItem) return undefined;

      return {
        id: menuItem.id.toString(),
        name: menuItem.name,
        description: menuItem.description,
        price: menuItem.price,
        imageUrl: menuItem.imageUrl || "",
        category: menuItem.category,
        isAvailable: menuItem.isAvailable,
      };
    } catch (error) {
      console.error("Error fetching food item:", error);
      return undefined;
    }
  }

  async addFoodItem(foodItem: Omit<FoodItem, "id">): Promise<FoodItem | null> {
    try {
      const newItem = await prisma.menuItem.create({
        data: {
          name: foodItem.name,
          description: foodItem.description,
          price: foodItem.price,
          imageUrl: foodItem.imageUrl,
          category: foodItem.category,
          isAvailable: foodItem.isAvailable,
        },
      });

      return {
        id: newItem.id.toString(),
        name: newItem.name,
        description: newItem.description,
        price: newItem.price,
        imageUrl: newItem.imageUrl || "",
        category: newItem.category,
        isAvailable: newItem.isAvailable,
      };
    } catch (error) {
      console.error("Error adding food item:", error);
      return null;
    }
  }

  async updateFoodItem(
    id: string,
    updates: Partial<FoodItem>
  ): Promise<FoodItem | null> {
    try {
      const updatedItem = await prisma.menuItem.update({
        where: { id: parseInt(id) },
        data: {
          name: updates.name,
          description: updates.description,
          price: updates.price,
          imageUrl: updates.imageUrl,
          category: updates.category,
          isAvailable: updates.isAvailable,
        },
      });

      return {
        id: updatedItem.id.toString(),
        name: updatedItem.name,
        description: updatedItem.description,
        price: updatedItem.price,
        imageUrl: updatedItem.imageUrl || "",
        category: updatedItem.category,
        isAvailable: updatedItem.isAvailable,
      };
    } catch (error) {
      console.error("Error updating food item:", error);
      return null;
    }
  }

  // Orders methods
  async createOrder(
    items: Array<{ foodItemId: string; quantity: number }>
  ): Promise<Order | null> {
    try {
      let totalPrice = 0;
      const orderItems: CartItem[] = [];

      // Calculate total price and validate items
      for (const item of items) {
        const foodItem = await this.getFoodItemById(item.foodItemId);
        if (foodItem) {
          orderItems.push({
            foodItem,
            quantity: item.quantity,
          });
          totalPrice += foodItem.price * item.quantity;
        }
      }

      if (orderItems.length === 0) {
        throw new Error("No valid items in order");
      }

      // Create order in database
      const order = await prisma.order.create({
        data: {
          totalPrice: Math.round(totalPrice * 100) / 100,
          status: "pending",
          items: {
            create: items.map((item) => ({
              quantity: item.quantity,
              menuItemId: parseInt(item.foodItemId),
            })),
          },
        },
        include: {
          items: {
            include: {
              menuItem: true,
            },
          },
        },
      });

      // Convert to our Order type
      return {
        id: order.id.toString(),
        items: order.items.map((item: OrderItemWithMenuItem) => ({
          foodItem: {
            id: item.menuItem.id.toString(),
            name: item.menuItem.name,
            description: item.menuItem.description,
            price: item.menuItem.price,
            imageUrl: item.menuItem.imageUrl || "",
            category: item.menuItem.category,
            isAvailable: item.menuItem.isAvailable,
          },
          quantity: item.quantity,
        })),
        totalPrice: order.totalPrice,
        status: order.status as Order["status"],
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
      };
    } catch (error) {
      console.error("Error creating order:", error);
      return null;
    }
  }

  async getOrderById(id: string): Promise<Order | undefined> {
    try {
      const order = await prisma.order.findUnique({
        where: { id: parseInt(id) },
        include: {
          items: {
            include: {
              menuItem: true,
            },
          },
        },
      });

      if (!order) return undefined;

      return {
        id: order.id.toString(),
        items: order.items.map((item: OrderItemWithMenuItem) => ({
          foodItem: {
            id: item.menuItem.id.toString(),
            name: item.menuItem.name,
            description: item.menuItem.description,
            price: item.menuItem.price,
            imageUrl: item.menuItem.imageUrl || "",
            category: item.menuItem.category,
            isAvailable: item.menuItem.isAvailable,
          },
          quantity: item.quantity,
        })),
        totalPrice: order.totalPrice,
        status: order.status as Order["status"],
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
      };
    } catch (error) {
      console.error("Error fetching order:", error);
      return undefined;
    }
  }

  async updateOrderStatus(
    id: string,
    status: Order["status"]
  ): Promise<Order | null> {
    try {
      const order = await prisma.order.update({
        where: { id: parseInt(id) },
        data: { status },
        include: {
          items: {
            include: {
              menuItem: true,
            },
          },
        },
      });

      return {
        id: order.id.toString(),
        items: order.items.map((item: OrderItemWithMenuItem) => ({
          foodItem: {
            id: item.menuItem.id.toString(),
            name: item.menuItem.name,
            description: item.menuItem.description,
            price: item.menuItem.price,
            imageUrl: item.menuItem.imageUrl || "",
            category: item.menuItem.category,
            isAvailable: item.menuItem.isAvailable,
          },
          quantity: item.quantity,
        })),
        totalPrice: order.totalPrice,
        status: order.status as Order["status"],
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
      };
    } catch (error) {
      console.error("Error updating order status:", error);
      return null;
    }
  }

  async getAllOrders(): Promise<Order[]> {
    try {
      const orders = await prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        include: {
          items: {
            include: {
              menuItem: true,
            },
          },
        },
      });

      return orders.map((order: OrderWithItems) => ({
        id: order.id.toString(),
        items: order.items.map((item: OrderItemWithMenuItem) => ({
          foodItem: {
            id: item.menuItem.id.toString(),
            name: item.menuItem.name,
            description: item.menuItem.description,
            price: item.menuItem.price,
            imageUrl: item.menuItem.imageUrl || "",
            category: item.menuItem.category,
            isAvailable: item.menuItem.isAvailable,
          },
          quantity: item.quantity,
        })),
        totalPrice: order.totalPrice,
        status: order.status as Order["status"],
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
      }));
    } catch (error) {
      console.error("Error fetching orders:", error);
      return [];
    }
  }

  // Cleanup method
  async disconnect(): Promise<void> {
    await prisma.$disconnect();
  }
}

export const dataService = new DataService();
