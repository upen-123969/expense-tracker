import { useState, useCallback } from "react";
import { View, Text, FlatList, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import ExpenseItem from "../components/ExpenseItem";
import { getExpenses } from "../services/storage";
import { calculateTotals, formatDate } from "../utils/calculations";

export default function HomeScreen() {
  const [expenses, setExpenses] = useState([]);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      const load = async () => setExpenses(await getExpenses());
      load();
    }, [])
  );

  const { totalToday, totalWeek, today, startOfWeek } = calculateTotals(expenses);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expense Tracker</Text>
      <Text style={styles.summary}>Today: ₹{totalToday.toFixed(2)}</Text>
      <Text style={styles.summary}>
        This Week ({formatDate(startOfWeek)} – {formatDate(today)}): ₹{totalWeek.toFixed(2)}
      </Text>

      <FlatList
        data={expenses}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <ExpenseItem expense={item} />}
      />

      <Button title="Add Expense" onPress={() => router.push("/add-expense")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  summary: { fontSize: 18, marginBottom: 5, textAlign: "center" },
});
