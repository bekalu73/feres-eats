"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateMenuItem = exports.addMenuItem = exports.getMenuItemById = exports.getAllMenuItems = void 0;
const data_service_1 = require("../utils/data.service");
const getAllMenuItems = async (req, res) => {
    try {
        const menuItems = await data_service_1.dataService.getAllFoodItems();
        const response = {
            success: true,
            data: menuItems,
            message: 'Menu items retrieved successfully',
        };
        res.status(200).json(response);
    }
    catch (error) {
        const response = {
            success: false,
            error: 'Failed to retrieve menu items',
        };
        res.status(500).json(response);
    }
};
exports.getAllMenuItems = getAllMenuItems;
const getMenuItemById = async (req, res) => {
    try {
        const { id } = req.params;
        const menuItem = await data_service_1.dataService.getFoodItemById(id);
        if (!menuItem) {
            const response = {
                success: false,
                error: 'Menu item not found',
            };
            return res.status(404).json(response);
        }
        const response = {
            success: true,
            data: menuItem,
            message: 'Menu item retrieved successfully',
        };
        res.status(200).json(response);
    }
    catch (error) {
        const response = {
            success: false,
            error: 'Failed to retrieve menu item',
        };
        res.status(500).json(response);
    }
};
exports.getMenuItemById = getMenuItemById;
const addMenuItem = async (req, res) => {
    try {
        const { name, description, price, imageUrl, category, isAvailable } = req.body;
        if (!name || !description || !price || !imageUrl || !category) {
            const response = {
                success: false,
                error: 'Missing required fields',
            };
            return res.status(400).json(response);
        }
        const newMenuItem = await data_service_1.dataService.addFoodItem({
            name,
            description,
            price: Number(price),
            imageUrl,
            category,
            isAvailable: isAvailable !== undefined ? isAvailable : true,
        });
        if (!newMenuItem) {
            const response = {
                success: false,
                error: 'Failed to add menu item',
            };
            return res.status(500).json(response);
        }
        const response = {
            success: true,
            data: newMenuItem,
            message: 'Menu item added successfully',
        };
        res.status(201).json(response);
    }
    catch (error) {
        const response = {
            success: false,
            error: 'Failed to add menu item',
        };
        res.status(500).json(response);
    }
};
exports.addMenuItem = addMenuItem;
const updateMenuItem = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const updatedItem = await data_service_1.dataService.updateFoodItem(id, updates);
        if (!updatedItem) {
            const response = {
                success: false,
                error: 'Menu item not found',
            };
            return res.status(404).json(response);
        }
        const response = {
            success: true,
            data: updatedItem,
            message: 'Menu item updated successfully',
        };
        res.status(200).json(response);
    }
    catch (error) {
        const response = {
            success: false,
            error: 'Failed to update menu item',
        };
        res.status(500).json(response);
    }
};
exports.updateMenuItem = updateMenuItem;
