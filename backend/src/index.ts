import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import morgan from "morgan";
import consola from "consola";
import { cleanEnv, port, str } from "envalid";
import "dotenv/config";
import "reflect-metadata";

import { errorController } from "./app/configs/error.config";
import AppError from "./app/shared/errors/app.error";

import testRouter from "./app/routes/test.route";
import menuRouter from "./app/routes/menu.route";
import orderRouter from "./app/routes/order.route";

const env = cleanEnv(process.env, {
  PORT: port(),
  NODE_ENV: str(),
});

const app = express();

/**
 * Global Middlewares
 */

if (env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}
const corsOptions = {
  origin: "*",
  methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
app.use(cors(corsOptions));
app.use(express.json());

/**
 * REST API Route Middleware
 */

app.use("/api/test", testRouter);
app.use("/api/menu", menuRouter);
app.use("/api/order", orderRouter);

/**
 * Health check endpoint
 */
app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Feres Eats API is running",
    timestamp: new Date().toISOString(),
  });
});

/**
 * Non existing url middleware
 */

app.use("*", (req: Request, res: Response, next: NextFunction) => {
  return next(
    new AppError(`Can't find ${req.originalUrl} on the server!`, 404)
  );
});

/**
 * Error middleware controller
 */
app.use(errorController);

/**
 * Start the server
 */
const PORT = env.PORT;
app.listen(PORT, () => {
  consola.success(`Server running on port ${PORT}`);
  consola.info(`API Documentation:`);
  consola.info(`  GET  /health - Health check`);
  consola.info(`  GET  /api/menu - Get all menu items`);
  consola.info(`  GET  /api/menu/:id - Get menu item by ID`);
  consola.info(`  POST /api/menu - Add new menu item`);
  consola.info(`  PUT  /api/menu/:id - Update menu item`);
  consola.info(`  POST /api/order - Create new order`);
  consola.info(`  GET  /api/order/:id - Get order by ID`);
  consola.info(`  PUT  /api/order/:id/status - Update order status`);
});
