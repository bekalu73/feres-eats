import { Request, Response } from 'express';
import { dataService } from '../utils/data.service';
import { ApiResponse, Order, CreateOrderRequest } from '../types';

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { items }: CreateOrderRequest = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid order items',
      };
      return res.status(400).json(response);
    }

    // Validate each item
    for (const item of items) {
      if (!item.foodItemId || !item.quantity || item.quantity <= 0) {
        const response: ApiResponse<null> = {
          success: false,
          error: 'Invalid item data',
        };
        return res.status(400).json(response);
      }
    }

    const order = await dataService.createOrder(items);

    if (!order) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Failed to create order',
      };
      return res.status(500).json(response);
    }

    const response: ApiResponse<Order> = {
      success: true,
      data: order,
      message: 'Order created successfully',
    };
    res.status(201).json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to create order',
    };
    res.status(500).json(response);
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const order = await dataService.getOrderById(id);

    if (!order) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Order not found',
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<Order> = {
      success: true,
      data: order,
      message: 'Order retrieved successfully',
    };
    res.status(200).json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to retrieve order',
    };
    res.status(500).json(response);
  }
};

export const getAllOrders = async (req: Request, res: Response) => {
  try {
    const orders = await dataService.getAllOrders();
    const response: ApiResponse<Order[]> = {
      success: true,
      data: orders,
      message: 'Orders retrieved successfully',
    };
    res.status(200).json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to retrieve orders',
    };
    res.status(500).json(response);
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !['pending', 'confirmed', 'preparing', 'ready', 'delivered'].includes(status)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid status',
      };
      return res.status(400).json(response);
    }

    const updatedOrder = await dataService.updateOrderStatus(id, status);

    if (!updatedOrder) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Order not found',
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<Order> = {
      success: true,
      data: updatedOrder,
      message: 'Order status updated successfully',
    };
    res.status(200).json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to update order status',
    };
    res.status(500).json(response);
  }
};
