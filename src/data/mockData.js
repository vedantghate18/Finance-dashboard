export const statData = [
  { title: "Total Balance", value: "$45,231.89", trend: "+20.1%", isPositive: true },
  { title: "Monthly Income", value: "$8,540.00", trend: "+5.4%", isPositive: true },
  { title: "Monthly Expenses", value: "$3,212.50", trend: "-1.2%", isPositive: false },
  { title: "Active Subscriptions", value: "12", trend: "+2", isPositive: false }
];

export const balanceData = [
  { name: "Jan", balance: 32000, income: 8400, expense: 3100 },
  { name: "Feb", balance: 35000, income: 8600, expense: 3200 },
  { name: "Mar", balance: 38500, income: 9000, expense: 3500 },
  { name: "Apr", balance: 39000, income: 8500, expense: 4000 },
  { name: "May", balance: 42000, income: 9200, expense: 3100 },
  { name: "Jun", balance: 45231, income: 9500, expense: 3212 }
];

export const expenseData = [
  { name: "Housing", value: 1500, fill: "#22d3ee" },   // Cyan
  { name: "Food", value: 600, fill: "#818cf8" },      // Indigo
  { name: "Transport", value: 400, fill: "#f472b6" }, // Pink
  { name: "Entertainment", value: 300, fill: "#fbbf24"}, // Amber
  { name: "Utilities", value: 412, fill: "#a78bfa" }  // Purple
];

export const recentTransactions = [
  { id: 1, name: "Apple Store", category: "Electronics", amount: -199.99, date: "Today, 14:32", icon: "shopping" },
  { id: 2, name: "Stripe Payout", category: "Income", amount: 4500.00, date: "Today, 09:12", icon: "income" },
  { id: 3, name: "Netflix Subscription", category: "Entertainment", amount: -15.99, date: "Yesterday, 20:45", icon: "subscription" },
  { id: 4, name: "Whole Foods", category: "Groceries", amount: -85.50, date: "Yesterday, 17:20", icon: "shopping" }
];
