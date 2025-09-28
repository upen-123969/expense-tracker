import { View, Text, StyleSheet } from "react-native";

export default function ExpenseItem({ expense }) {
  return (
    <View style={styles.card}>
      <Text style={styles.category}>{expense.category}</Text>
      <Text style={styles.amount}>₹{expense.amount}</Text>
      {expense.note ? <Text style={styles.note}>({expense.note})</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  category: { fontWeight: "bold" },
  amount: { color: "green" },
  note: { fontStyle: "italic", color: "#555" },
});
