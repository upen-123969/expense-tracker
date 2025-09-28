import { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function AddExpense() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const router = useRouter();

  const saveExpense = async () => {
    if (!amount || !category) {
      Alert.alert("Error", "Amount and Category are required!");
      return;
    }

    const newExpense = {
      amount: parseFloat(amount),
      category,
      note,
      date: new Date().toISOString(),
    };

    const stored = await AsyncStorage.getItem("expenses");
    const expenses = stored ? JSON.parse(stored) : [];
    expenses.push(newExpense);

    await AsyncStorage.setItem("expenses", JSON.stringify(expenses));
    router.back();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Amount (₹)"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
        style={styles.input}
      />
      <TextInput
        placeholder="Category (Food, Travel, etc.)"
        value={category}
        onChangeText={setCategory}
        style={styles.input}
      />
      <TextInput
        placeholder="Note (optional)"
        value={note}
        onChangeText={setNote}
        style={styles.input}
      />
      <Button title="Save Expense" onPress={saveExpense} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
