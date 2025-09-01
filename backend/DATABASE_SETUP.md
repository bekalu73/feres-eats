# Database Setup Guide for Feres Eats

## 🗄️ Database Configuration

This project uses **PostgreSQL** with **Prisma ORM** for database management.

## 📋 Prerequisites

1. **PostgreSQL** installed and running
2. **Node.js** and **npm** installed
3. **Environment variables** configured

## 🔧 Setup Steps

### 1. Environment Configuration

Create a `.env` file in the root directory with your database connection:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/feres_eats?schema=public"
NODE_ENV=development
PORT=3000
```

### 2. Database Setup

```bash
# Push the schema to your database
npm run prisma:push

# Generate Prisma client
npm run prisma:generate

# Seed the database with sample data
npm run db:seed
```

### 3. Available Scripts

- `npm run prisma:push` - Push schema changes to database
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:reset` - Reset database (⚠️ Destructive)
- `npm run db:seed` - Seed database with sample data

## 🌱 Sample Data

The seed script creates:

- **10 Menu Items** across different categories:
  - Pizza, Burger, Salad, Pasta, Dessert, Beverage, Appetizer, Seafood, Vegetarian
- **1 Sample Order** with multiple items

## 📊 Database Schema

### MenuItem
- `id` - Auto-incrementing primary key
- `name` - Food item name
- `description` - Detailed description
- `price` - Item price (Float)
- `imageUrl` - Optional image URL
- `category` - Food category
- `isAvailable` - Availability status
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

### Order
- `id` - Auto-incrementing primary key
- `totalPrice` - Order total
- `status` - Order status (pending, completed, etc.)
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

### OrderItem
- `id` - Auto-incrementing primary key
- `quantity` - Item quantity
- `menuItemId` - Reference to MenuItem
- `orderId` - Reference to Order

## 🚀 Usage

The `DataService` class now uses real database queries instead of mock data:

```typescript
import { dataService } from './app/utils/data.service';

// Get all available food items
const foodItems = await dataService.getAllFoodItems();

// Get specific food item
const item = await dataService.getFoodItemById('1');

// Create new order
const order = await dataService.createOrder([
  { foodItemId: '1', quantity: 2 },
  { foodItemId: '3', quantity: 1 }
]);
```

## 🔍 Troubleshooting

### Common Issues

1. **Connection Error**: Check your `.env` file and database credentials
2. **Schema Mismatch**: Run `npm run prisma:push` to sync schema
3. **Type Errors**: Run `npm run prisma:generate` to regenerate types

### Reset Database

If you need to start fresh:

```bash
npm run prisma:reset
npm run db:seed
```

## 📝 Notes

- All database operations are now **asynchronous**
- Error handling is built into the service methods
- The service automatically converts between Prisma types and your app types
- Database connection is managed by Prisma client
