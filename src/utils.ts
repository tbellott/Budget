import {
  Income,
  Expense,
  Frequency,
  Category,
  MonthlyData,
  Insight,
} from "./types";

const FREQUENCY_MULTIPLIERS: Record<Frequency, number> = {
  weekly: 52 / 12,
  biweekly: 26 / 12,
  monthly: 1,
  annual: 1 / 12,
  "one-time": 0,
};

export function normalizeToMonth(amount: number, frequency: Frequency): number {
  return amount * FREQUENCY_MULTIPLIERS[frequency];
}

export function calculateMonthlyIncome(incomes: Income[]): number {
  return incomes.reduce((total, income) => {
    return total + normalizeToMonth(income.amount, income.frequency);
  }, 0);
}

export function calculateMonthlyExpenses(expenses: Expense[]): number {
  return expenses.reduce((total, expense) => {
    return total + normalizeToMonth(expense.amount, expense.frequency);
  }, 0);
}

export function calculateDiscretionaryIncome(
  income: number,
  expenses: number,
): number {
  return Math.max(0, income - expenses);
}

export function calculateSavingsRate(
  discretionary: number,
  income: number,
): number {
  if (income === 0) return 0;
  return (discretionary / income) * 100;
}

export function getCategoryTotals(
  expenses: Expense[],
): Record<Category, number> {
  const categories: Record<Category, number> = {
    housing: 0,
    utilities: 0,
    food: 0,
    transportation: 0,
    dining: 0,
    entertainment: 0,
    shopping: 0,
    subscriptions: 0,
    healthcare: 0,
    education: 0,
    insurance: 0,
    personal: 0,
    other: 0,
  };

  expenses.forEach((expense) => {
    const monthlyAmount = normalizeToMonth(expense.amount, expense.frequency);
    categories[expense.category] += monthlyAmount;
  });

  return categories;
}

export function getCategoryPercentages(
  categoryTotals: Record<Category, number>,
  total: number,
): Record<Category, number> {
  const percentages: Record<Category, number> = {} as Record<Category, number>;

  Object.entries(categoryTotals).forEach(([category, amount]) => {
    percentages[category as Category] =
      total === 0 ? 0 : (amount / total) * 100;
  });

  return percentages;
}

export function generateMonthlyData(
  incomes: Income[],
  expenses: Expense[],
  months: number = 6,
): MonthlyData[] {
  const data: MonthlyData[] = [];
  const now = new Date();

  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthStr = date.toLocaleString("default", {
      month: "short",
      year: "2-digit",
    });

    const income = calculateMonthlyIncome(incomes);
    const expenseTotal = calculateMonthlyExpenses(expenses);
    const discretionary = calculateDiscretionaryIncome(income, expenseTotal);
    const savingsRate = calculateSavingsRate(discretionary, income);

    data.push({
      month: monthStr,
      income,
      expenses: expenseTotal,
      discretionary,
      savingsRate,
    });
  }

  return data;
}

export function identifyHighSpendCategories(
  expenses: Expense[],
  topN: number = 3,
): { category: Category; amount: number; percentage: number }[] {
  const categories = getCategoryTotals(expenses);
  const total = calculateMonthlyExpenses(expenses);
  const percentages = getCategoryPercentages(categories, total);

  return Object.entries(categories)
    .filter(([, amount]) => amount > 0)
    .map(([category, amount]) => ({
      category: category as Category,
      amount,
      percentage: percentages[category as Category],
    }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, topN);
}

export function identifySmallRepeatPurchases(
  expenses: Expense[],
  threshold: number = 50,
): Expense[] {
  return expenses.filter(
    (expense) =>
      expense.amount < threshold &&
      (expense.frequency === "weekly" ||
        expense.frequency === "biweekly" ||
        expense.frequency === "monthly"),
  );
}

export function generateSavingsSuggestions(
  incomes: Income[],
  expenses: Expense[],
  savingsGoal: number = 0.2,
): Insight[] {
  const monthlyIncome = calculateMonthlyIncome(incomes);
  const monthlyExpenses = calculateMonthlyExpenses(expenses);
  const currentDiscretionary = calculateDiscretionaryIncome(
    monthlyIncome,
    monthlyExpenses,
  );
  const targetDiscretionary = monthlyIncome * savingsGoal;
  const suggestions: Insight[] = [];

  // Suggestion 1: High spend categories
  const highSpend = identifyHighSpendCategories(expenses, 3);
  highSpend.forEach((item, index) => {
    const potentialSavings = item.amount * 0.3; // 30% reduction potential
    suggestions.push({
      id: `high-spend-${index}`,
      title: `Reduce ${item.category} spending`,
      description: `Your ${item.category} expenses are ${item.percentage.toFixed(1)}% of total spending (${item.amount.toFixed(2)}/month). Consider reducing by 10-20%.`,
      savings: potentialSavings,
      priority: item.percentage > 30 ? "high" : "medium",
      actionable: true,
    });
  });

  // Suggestion 2: Small purchases that add up
  const smallPurchases = identifySmallRepeatPurchases(expenses, 50);
  if (smallPurchases.length > 0) {
    const totalSmall = smallPurchases.reduce(
      (sum, exp) => sum + normalizeToMonth(exp.amount, exp.frequency),
      0,
    );
    suggestions.push({
      id: "small-purchases",
      title: "Consolidate small frequent purchases",
      description: `You have ${smallPurchases.length} small recurring expenses totaling $${totalSmall.toFixed(2)}/month. Batching purchases could save 5-10%.`,
      savings: totalSmall * 0.075,
      priority: totalSmall > 100 ? "medium" : "low",
      actionable: true,
    });
  }

  // Suggestion 3: Subscriptions audit
  const subscriptions = expenses.filter((e) => e.category === "subscriptions");
  if (subscriptions.length > 0) {
    const totalSubs = subscriptions.reduce(
      (sum, exp) => sum + normalizeToMonth(exp.amount, exp.frequency),
      0,
    );
    suggestions.push({
      id: "subscriptions",
      title: "Review subscription services",
      description: `You have ${subscriptions.length} active subscriptions costing $${totalSubs.toFixed(2)}/month. Cancel unused ones.`,
      savings: totalSubs * 0.3,
      priority: "medium",
      actionable: true,
    });
  }

  // Suggestion 4: Savings goal gap
  if (currentDiscretionary < targetDiscretionary) {
    const gap = targetDiscretionary - currentDiscretionary;
    suggestions.push({
      id: "savings-goal",
      title: `Increase savings rate to ${(savingsGoal * 100).toFixed(0)}%`,
      description: `Target discretionary income: $${targetDiscretionary.toFixed(2)}/month. Current: $${currentDiscretionary.toFixed(2)}/month. Gap: $${gap.toFixed(2)}.`,
      savings: gap,
      priority: gap > 200 ? "high" : "medium",
      actionable: true,
    });
  }

  // Suggestion 5: Variable vs fixed
  const fixedExpenses = expenses.filter((e) => e.type === "fixed");
  const variableExpenses = expenses.filter((e) => e.type === "variable");

  if (variableExpenses.length > 0) {
    const totalVariable = variableExpenses.reduce(
      (sum, exp) => sum + normalizeToMonth(exp.amount, exp.frequency),
      0,
    );
    const variablePercent = (totalVariable / monthlyExpenses) * 100;

    if (variablePercent > 40) {
      suggestions.push({
        id: "variable-spending",
        title: "Control variable spending",
        description: `Variable expenses are ${variablePercent.toFixed(1)}% of your total spending. Setting a weekly budget could help reduce this.`,
        savings: totalVariable * 0.15,
        priority: "medium",
        actionable: true,
      });
    }
  }

  // Sort by savings potential and priority
  return suggestions
    .sort((a, b) => {
      const priorityMap = { high: 3, medium: 2, low: 1 };
      const priorityDiff = priorityMap[b.priority] - priorityMap[a.priority];
      return priorityDiff !== 0 ? priorityDiff : b.savings - a.savings;
    })
    .slice(0, 5);
}

export function getCategoryLabel(category: Category): string {
  const labels: Record<Category, string> = {
    housing: "Housing",
    utilities: "Utilities",
    food: "Groceries",
    transportation: "Transportation",
    dining: "Dining Out",
    entertainment: "Entertainment",
    shopping: "Shopping",
    subscriptions: "Subscriptions",
    healthcare: "Healthcare",
    education: "Education",
    insurance: "Insurance",
    personal: "Personal Care",
    other: "Other",
  };
  return labels[category];
}

export function getCategoryColor(category: Category): string {
  const colors: Record<Category, string> = {
    housing: "#3b82f6",
    utilities: "#8b5cf6",
    food: "#ec4899",
    transportation: "#f59e0b",
    dining: "#ef4444",
    entertainment: "#06b6d4",
    shopping: "#14b8a6",
    subscriptions: "#6366f1",
    healthcare: "#10b981",
    education: "#f97316",
    insurance: "#64748b",
    personal: "#a855f7",
    other: "#94a3b8",
  };
  return colors[category];
}

export function formatCurrency(amount: number, currency: string = "$"): string {
  return `${currency}${amount.toFixed(2)}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
