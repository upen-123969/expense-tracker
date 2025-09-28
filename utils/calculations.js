// Normalize date (remove time)
export const normalizeDate = (d) => {
    const date = new Date(d);
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  };
  
  export const calculateTotals = (expenses) => {
    const today = normalizeDate(new Date());
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
  
    const totalToday = expenses
      .filter((exp) => normalizeDate(exp.date).getTime() === today.getTime())
      .reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
  
    const totalWeek = expenses
      .filter((exp) => normalizeDate(exp.date) >= startOfWeek)
      .reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
  
    return { totalToday, totalWeek, today, startOfWeek };
  };
  
  export const formatDate = (d) => {
    const options = { month: "short", day: "numeric" };
    return d.toLocaleDateString("en-US", options);
  };
  