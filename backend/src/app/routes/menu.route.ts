import { Router } from "express";
import {
  getAllMenuItems,
  getMenuItemById,
  addMenuItem,
  updateMenuItem,
  uploadMenuItemImage,
} from "../controllers/menu.controller";

const router = Router();

// GET /menu - Get all menu items
router.get("/", getAllMenuItems);

// GET /menu/:id - Get menu item by ID
router.get("/:id", getMenuItemById);

// POST /menu - Add new menu item with image upload
router.post("/", uploadMenuItemImage, addMenuItem);

// PUT /menu/:id - Update menu item
router.put("/:id", updateMenuItem);

export default router;
