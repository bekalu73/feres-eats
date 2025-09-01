"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.dataService = void 0;
const db_config_1 = __importDefault(require("../configs/db.config"));
class DataService {
    // Food Items methods
    async getAllFoodItems() {
        try {
            const menuItems = await db_config_1.default.menuItem.findMany({
                where: { isAvailable: true },
                orderBy: { name: "asc" },
            });
            return menuItems.map((item) => ({
                id: item.id.toString(),
                name: item.name,
                description: item.description,
                price: item.price,
                imageUrl: item.imageUrl || "",
                category: item.category,
                isAvailable: item.isAvailable,
            }));
        }
        catch (error) {
            console.error("Error fetching food items:", error);
            return [];
        }
    }
    async getFoodItemById(id) {
        try {
            const menuItem = await db_config_1.default.menuItem.findFirst({
                where: {
                    id: parseInt(id),
                    isAvailable: true,
                },
            });
            if (!menuItem)
                return undefined;
            return {
                id: menuItem.id.toString(),
                name: menuItem.name,
                description: menuItem.description,
                price: menuItem.price,
                imageUrl: menuItem.imageUrl || "",
                category: menuItem.category,
                isAvailable: menuItem.isAvailable,
            };
        }
        catch (error) {
            console.error("Error fetching food item:", error);
            return undefined;
        }
    }
    async addFoodItem(foodItem) {
        try {
            const newItem = await db_config_1.default.menuItem.create({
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
        }
        catch (error) {
            console.error("Error adding food item:", error);
            return null;
        }
    }
    async updateFoodItem(id, updates) {
        try {
            const updatedItem = await db_config_1.default.menuItem.update({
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
        }
        catch (error) {
            console.error("Error updating food item:", error);
            return null;
        }
    }
    // Orders methods
    async createOrder(items) {
        try {
            let totalPrice = 0;
            const orderItems = [];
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
            const order = await db_config_1.default.order.create({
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
                items: order.items.map((item) => ({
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
                status: order.status,
                createdAt: order.createdAt,
                updatedAt: order.updatedAt,
            };
        }
        catch (error) {
            console.error("Error creating order:", error);
            return null;
        }
    }
    async getOrderById(id) {
        try {
            const order = await db_config_1.default.order.findUnique({
                where: { id: parseInt(id) },
                include: {
                    items: {
                        include: {
                            menuItem: true,
                        },
                    },
                },
            });
            if (!order)
                return undefined;
            return {
                id: order.id.toString(),
                items: order.items.map((item) => ({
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
                status: order.status,
                createdAt: order.createdAt,
                updatedAt: order.updatedAt,
            };
        }
        catch (error) {
            console.error("Error fetching order:", error);
            return undefined;
        }
    }
    async updateOrderStatus(id, status) {
        try {
            const order = await db_config_1.default.order.update({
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
                items: order.items.map((item) => ({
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
                status: order.status,
                createdAt: order.createdAt,
                updatedAt: order.updatedAt,
            };
        }
        catch (error) {
            console.error("Error updating order status:", error);
            return null;
        }
    }
    async getAllOrders() {
        try {
            const orders = await db_config_1.default.order.findMany({
                orderBy: { createdAt: "desc" },
                include: {
                    items: {
                        include: {
                            menuItem: true,
                        },
                    },
                },
            });
            return orders.map((order) => ({
                id: order.id.toString(),
                items: order.items.map((item) => ({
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
                status: order.status,
                createdAt: order.createdAt,
                updatedAt: order.updatedAt,
            }));
        }
        catch (error) {
            console.error("Error fetching orders:", error);
            return [];
        }
    }
    // Cleanup method
    async disconnect() {
        await db_config_1.default.$disconnect();
    }
}
exports.dataService = new DataService();
