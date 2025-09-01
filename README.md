# 🍕 Feres Eats - Food Ordering App

A modern food ordering application built with Node.js + Express backend and React Native + Expo frontend, featuring Redux Toolkit for state management.

## 🚀 Features

- **Browse Menu**: View all available food items with images, descriptions, and prices
- **Item Details**: Detailed view of each food item with quantity selection
- **Shopping Cart**: Add/remove items, update quantities, and view total
- **Order Management**: Place orders and track order status
- **Modern UI/UX**: Clean, responsive design with smooth navigation
- **Real-time Updates**: Live cart updates and order status tracking

## 🏗️ Project Structure

```
feres-eats/
├── backend/                 # Node.js + Express API
│   ├── src/
│   │   ├── app/
│   │   │   ├── controllers/ # API controllers
│   │   │   ├── routes/      # API routes
│   │   │   ├── types/       # TypeScript interfaces
│   │   │   └── utils/       # Data service
│   │   └── index.ts         # Main server file
│   ├── package.json
│   └── tsconfig.json
├── frontend/                # React Native + Expo app
│   ├── src/
│   │   ├── screens/         # App screens
│   │   ├── store/           # Redux store & slices
│   │   └── types/           # TypeScript interfaces
│   ├── App.tsx              # Main app component
│   ├── package.json
│   └── app.json
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **In-memory Storage** - Simple data persistence
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger

### Frontend
- **React Native** - Mobile app framework
- **Expo** - Development platform
- **Redux Toolkit** - State management
- **React Navigation** - Navigation library
- **TypeScript** - Type safety

## 📱 Screens

1. **Menu Screen** - Browse all food items
2. **Item Detail Screen** - View item details and add to cart
3. **Cart Screen** - Manage cart items and place orders
4. **Order Confirmation Screen** - Order success and details

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (for frontend)
- Android Studio / Xcode (for mobile development)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   echo "PORT=3000" > .env
   echo "NODE_ENV=development" >> .env
   ```

4. **Build the project:**
   ```bash
   npm run build
   ```

5. **Start the server:**
   ```bash
   npm run serve
   ```

   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

The backend will be running on `http://localhost:3000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the Expo development server:**
   ```bash
   npm start
   ```

4. **Run on device/simulator:**
   - Scan QR code with Expo Go app (Android/iOS)
   - Press `a` for Android emulator
   - Press `i` for iOS simulator
   - Press `w` for web browser

## 📡 API Endpoints

### Menu Endpoints
- `GET /api/menu` - Get all menu items
- `GET /api/menu/:id` - Get menu item by ID
- `POST /api/menu` - Add new menu item
- `PUT /api/menu/:id` - Update menu item

### Order Endpoints
- `POST /api/order` - Create new order
- `GET /api/order/:id` - Get order by ID
- `GET /api/order` - Get all orders
- `PUT /api/order/:id/status` - Update order status

### Health Check
- `GET /health` - API health status

## 🎯 Sample Data

The app comes with pre-loaded sample food items:
- Margherita Pizza
- Chicken Burger
- Caesar Salad
- Pasta Carbonara
- Chocolate Cake
- Iced Latte

## 🔧 Development

### Backend Development
- **Build**: `npm run build`
- **Dev Mode**: `npm run dev` (auto-reload)
- **Production**: `npm run serve`

### Frontend Development
- **Start**: `npm start`
- **Android**: `npm run android`
- **iOS**: `npm run ios`
- **Web**: `npm run web`

## 📱 Mobile App Features

- **Responsive Design**: Works on all screen sizes
- **Smooth Navigation**: Stack navigation between screens
- **State Management**: Redux Toolkit for global state
- **Real-time Updates**: Live cart and order updates
- **Modern UI**: Clean, intuitive interface
- **Error Handling**: Graceful error handling and user feedback

## 🎨 Design System

- **Primary Color**: #FF6B35 (Orange)
- **Background**: #f5f5f5 (Light Gray)
- **Text**: #333 (Dark Gray)
- **Secondary Text**: #666 (Medium Gray)
- **Success**: #4CAF50 (Green)
- **Error**: #ff4444 (Red)

## 🚀 Deployment

### Backend Deployment
1. Build the project: `npm run build`
2. Deploy the `dist/` folder to your hosting service
3. Set environment variables (PORT, NODE_ENV)

### Frontend Deployment
1. Build for production: `expo build:android` or `expo build:ios`
2. Or use EAS Build: `eas build`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

If you encounter any issues:
1. Check the console for error messages
2. Ensure all dependencies are installed
3. Verify environment variables are set correctly
4. Check that both backend and frontend are running

## 🔮 Future Enhancements

- User authentication and profiles
- Payment integration
- Push notifications
- Order tracking with maps
- Restaurant management dashboard
- Customer reviews and ratings
- Multiple restaurant support
- Offline mode support

---

**Happy Coding! 🎉**
