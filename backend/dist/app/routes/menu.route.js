"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const menu_controller_1 = require("../controllers/menu.controller");
const router = (0, express_1.Router)();
// GET /menu - Get all menu items
router.get('/', menu_controller_1.getAllMenuItems);
// GET /menu/:id - Get menu item by ID
router.get('/:id', menu_controller_1.getMenuItemById);
// POST /menu - Add new menu item
router.post('/', menu_controller_1.addMenuItem);
// PUT /menu/:id - Update menu item
router.put('/:id', menu_controller_1.updateMenuItem);
exports.default = router;
