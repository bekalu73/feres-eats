"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateOrderStatus = exports.getAllOrders = exports.getOrderById = exports.createOrder = void 0;
const data_service_1 = require("../utils/data.service");
const createOrder = async (req, res) => {
    try {
        const { items } = req.body;
        if (!items || !Array.isArray(items) || items.length === 0) {
            const response = {
                success: false,
                error: 'Invalid order items',
            };
            return res.status(400).json(response);
        }
        // Validate each item
        for (const item of items) {
            if (!item.foodItemId || !item.quantity || item.quantity <= 0) {
                const response = {
                    success: false,
                    error: 'Invalid item data',
                };
                return res.status(400).json(response);
            }
        }
        const order = await data_service_1.dataService.createOrder(items);
        if (!order) {
            const response = {
                success: false,
                error: 'Failed to create order',
            };
            return res.status(500).json(response);
        }
        const response = {
            success: true,
            data: order,
            message: 'Order created successfully',
        };
        res.status(201).json(response);
    }
    catch (error) {
        const response = {
            success: false,
            error: 'Failed to create order',
        };
        res.status(500).json(response);
    }
};
exports.createOrder = createOrder;
const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const order = await data_service_1.dataService.getOrderById(id);
        if (!order) {
            const response = {
                success: false,
                error: 'Order not found',
            };
            return res.status(404).json(response);
        }
        const response = {
            success: true,
            data: order,
            message: 'Order retrieved successfully',
        };
        res.status(200).json(response);
    }
    catch (error) {
        const response = {
            success: false,
            error: 'Failed to retrieve order',
        };
        res.status(500).json(response);
    }
};
exports.getOrderById = getOrderById;
const getAllOrders = async (req, res) => {
    try {
        const orders = await data_service_1.dataService.getAllOrders();
        const response = {
            success: true,
            data: orders,
            message: 'Orders retrieved successfully',
        };
        res.status(200).json(response);
    }
    catch (error) {
        const response = {
            success: false,
            error: 'Failed to retrieve orders',
        };
        res.status(500).json(response);
    }
};
exports.getAllOrders = getAllOrders;
const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        if (!status || !['pending', 'confirmed', 'preparing', 'ready', 'delivered'].includes(status)) {
            const response = {
                success: false,
                error: 'Invalid status',
            };
            return res.status(400).json(response);
        }
        const updatedOrder = await data_service_1.dataService.updateOrderStatus(id, status);
        if (!updatedOrder) {
            const response = {
                success: false,
                error: 'Order not found',
            };
            return res.status(404).json(response);
        }
        const response = {
            success: true,
            data: updatedOrder,
            message: 'Order status updated successfully',
        };
        res.status(200).json(response);
    }
    catch (error) {
        const response = {
            success: false,
            error: 'Failed to update order status',
        };
        res.status(500).json(response);
    }
};
exports.updateOrderStatus = updateOrderStatus;
