import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "expenses";

export const getExpenses = async () => {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveExpense = async (expense) => {
  const expenses = await getExpenses();
  expenses.push(expense);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
};
