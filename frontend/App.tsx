import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider } from 'react-redux';
import { store } from './src/store';
import { StatusBar } from 'expo-status-bar';

// Screens
import MenuScreen from './src/screens/MenuScreen';
import ItemDetailScreen from './src/screens/ItemDetailScreen';
import CartScreen from './src/screens/CartScreen';
import OrderConfirmationScreen from './src/screens/OrderConfirmationScreen';
import LoginScreen from './src/screens/LoginScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import LocationPickerScreen from './src/screens/LocationPickerScreen';
import Tabs from './src/screens/Tabs';

export type RootStackParamList = {
  Login: undefined;
  ForgotPassword: undefined;
  LocationPicker: undefined;
  MainTabs: undefined;
  ItemDetail: { foodItem: any };
  Cart: undefined;
  OrderConfirmation: { order: any };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#FF6B35',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="ForgotPassword" 
            component={ForgotPasswordScreen} 
            options={{ title: 'Forgot Password' }}
          />
          <Stack.Screen 
            name="LocationPicker" 
            component={LocationPickerScreen} 
            options={{ title: 'Choose Location' }}
          />
          <Stack.Screen 
            name="MainTabs" 
            component={Tabs} 
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="ItemDetail" 
            component={ItemDetailScreen} 
            options={{ title: 'Item Details' }}
          />
          <Stack.Screen 
            name="Cart" 
            component={CartScreen} 
            options={{ title: 'Your Cart' }}
          />
          <Stack.Screen 
            name="OrderConfirmation" 
            component={OrderConfirmationScreen} 
            options={{ title: 'Order Confirmation' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
