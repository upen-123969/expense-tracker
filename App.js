import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './app/screens/HomeScreen';
import AddExpenseScreen from './app/screens/AddExpenseScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Expenses" component={HomeScreen} />
        <Stack.Screen name="Add Expense" component={AddExpenseScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
