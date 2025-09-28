import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ navigation }) {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const loadExpenses = async () => {
      const stored = await AsyncStorage.getItem('expenses');
      if (stored) setExpenses(JSON.parse(stored));
    };
    const unsubscribe = navigation.addListener('focus', loadExpenses);
    return unsubscribe;
  }, [navigation]);

  // ✅ Calculate totals
  const today = new Date().toDateString();
  const startOfWeek = new Date();
  startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay()); // Sunday

  const totalToday = expenses
    .filter(exp => new Date(exp.date).toDateString() === today)
    .reduce((sum, exp) => sum + parseFloat(exp.amount), 0);

  const totalWeek = expenses
    .filter(exp => new Date(exp.date) >= startOfWeek)
    .reduce((sum, exp) => sum + parseFloat(exp.amount), 0);

  return (
    <View style={styles.container}>
      <Text style={styles.total}>Today: ₹{totalToday.toFixed(2)}</Text>
      <Text style={styles.total}>This Week: ₹{totalWeek.toFixed(2)}</Text>

      <FlatList
        data={expenses}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={styles.item}>
            {item.category}: ₹{item.amount} ({item.note})
          </Text>
        )}
      />

      <Button title="Add Expense" onPress={() => navigation.navigate('Add Expense')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  total: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  item: { padding: 8, borderBottomWidth: 1, borderBottomColor: '#ddd' },
});
