import { Request, Response } from "express";
import { dataService } from "../utils/data.service";
import { ApiResponse, FoodItem } from "../types";
import upload from "../utils/multer.config";

export const getAllMenuItems = async (req: Request, res: Response) => {
  try {
    const menuItems = await dataService.getAllFoodItems();
    const response: ApiResponse<FoodItem[]> = {
      success: true,
      data: menuItems,
      message: "Menu items retrieved successfully",
    };
    res.status(200).json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: "Failed to retrieve menu items",
    };
    res.status(500).json(response);
  }
};

export const getMenuItemById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const menuItem = await dataService.getFoodItemById(id);

    if (!menuItem) {
      const response: ApiResponse<null> = {
        success: false,
        error: "Menu item not found",
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<FoodItem> = {
      success: true,
      data: menuItem,
      message: "Menu item retrieved successfully",
    };
    res.status(200).json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: "Failed to retrieve menu item",
    };
    res.status(500).json(response);
  }
};

// Multer middleware for single image upload
export const uploadMenuItemImage = upload.single("image");

export const addMenuItem = async (req: Request, res: Response) => {
  try {
    const { name, description, price, category, isAvailable } = req.body;

    // Get imageUrl from uploaded file
    let imageUrl = "";
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    if (!name || !description || !price || !category) {
      const response: ApiResponse<null> = {
        success: false,
        error: "Missing required fields",
      };
      return res.status(400).json(response);
    }

    const newMenuItem = await dataService.addFoodItem({
      name,
      description,
      price: Number(price),
      imageUrl,
      category,
      isAvailable: String(isAvailable).toLowerCase() === "true",
    });

    if (!newMenuItem) {
      const response: ApiResponse<null> = {
        success: false,
        error: "Failed to add menu item",
      };
      return res.status(500).json(response);
    }

    const response: ApiResponse<FoodItem> = {
      success: true,
      data: newMenuItem,
      message: "Menu item added successfully",
    };
    res.status(201).json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: "Failed to add menu item",
    };
    res.status(500).json(response);
  }
};

export const updateMenuItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedItem = await dataService.updateFoodItem(id, updates);

    if (!updatedItem) {
      const response: ApiResponse<null> = {
        success: false,
        error: "Menu item not found",
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<FoodItem> = {
      success: true,
      data: updatedItem,
      message: "Menu item updated successfully",
    };
    res.status(200).json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: "Failed to update menu item",
    };
    res.status(500).json(response);
  }
};
