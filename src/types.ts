export type Frequency =
  | "weekly"
  | "biweekly"
  | "monthly"
  | "annual"
  | "one-time";
export type ExpenseType = "fixed" | "variable";
export type Category =
  | "housing"
  | "utilities"
  | "food"
  | "transportation"
  | "dining"
  | "entertainment"
  | "shopping"
  | "subscriptions"
  | "healthcare"
  | "education"
  | "insurance"
  | "personal"
  | "other";

export interface Income {
  id: string;
  name: string;
  amount: number;
  frequency: Frequency;
  date: string;
  createdAt: string;
}

export interface Expense {
  id: string;
  name: string;
  category: Category;
  amount: number;
  frequency: Frequency;
  type: ExpenseType;
  date: string;
  notes?: string;
  createdAt: string;
}

export interface BudgetGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  frequency: "monthly" | "annual";
  deadline?: string;
  createdAt: string;
}

export interface Settings {
  currency: string;
  currencySymbol: string;
  theme: "light" | "dark";
  monthStartDay: number;
  savingsThreshold: number;
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  discretionary: number;
  savingsRate: number;
}

export interface Insight {
  id: string;
  title: string;
  description: string;
  savings: number;
  priority: "high" | "medium" | "low";
  actionable: boolean;
}
