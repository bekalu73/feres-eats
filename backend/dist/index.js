"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const consola_1 = __importDefault(require("consola"));
const envalid_1 = require("envalid");
require("dotenv/config");
require("reflect-metadata");
const error_config_1 = require("./app/configs/error.config");
const app_error_1 = __importDefault(require("./app/shared/errors/app.error"));
const test_route_1 = __importDefault(require("./app/routes/test.route"));
const menu_route_1 = __importDefault(require("./app/routes/menu.route"));
const order_route_1 = __importDefault(require("./app/routes/order.route"));
const env = (0, envalid_1.cleanEnv)(process.env, {
    PORT: (0, envalid_1.port)(),
    NODE_ENV: (0, envalid_1.str)(),
});
const app = (0, express_1.default)();
/**
 * Global Middlewares
 */
if (env.NODE_ENV === "development") {
    app.use((0, morgan_1.default)("dev"));
}
const corsOptions = {
    origin: "*",
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
};
app.use((0, cors_1.default)(corsOptions));
app.use(express_1.default.json());
/**
 * REST API Route Middleware
 */
app.use("/api/test", test_route_1.default);
app.use("/api/menu", menu_route_1.default);
app.use("/api/order", order_route_1.default);
/**
 * Health check endpoint
 */
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Feres Eats API is running",
        timestamp: new Date().toISOString(),
    });
});
/**
 * Non existing url middleware
 */
app.use("*", (req, res, next) => {
    return next(new app_error_1.default(`Can't find ${req.originalUrl} on the server!`, 404));
});
/**
 * Error middleware controller
 */
app.use(error_config_1.errorController);
/**
 * Start the server
 */
const PORT = env.PORT;
app.listen(PORT, () => {
    consola_1.default.success(`Server running on port ${PORT}`);
    consola_1.default.info(`API Documentation:`);
    consola_1.default.info(`  GET  /health - Health check`);
    consola_1.default.info(`  GET  /api/menu - Get all menu items`);
    consola_1.default.info(`  GET  /api/menu/:id - Get menu item by ID`);
    consola_1.default.info(`  POST /api/menu - Add new menu item`);
    consola_1.default.info(`  PUT  /api/menu/:id - Update menu item`);
    consola_1.default.info(`  POST /api/order - Create new order`);
    consola_1.default.info(`  GET  /api/order/:id - Get order by ID`);
    consola_1.default.info(`  PUT  /api/order/:id/status - Update order status`);
});
