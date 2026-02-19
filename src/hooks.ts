import { useState, useEffect, useCallback } from "react";
import { Income, Expense, BudgetGoal, Settings } from "./types";

const DEFAULT_SETTINGS: Settings = {
  currency: "$",
  currencySymbol: "USD",
  theme: "light",
  monthStartDay: 1,
  savingsThreshold: 0.2,
};

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading from localStorage:`, error);
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.error(`Error writing to localStorage:`, error);
      }
    },
    [key, storedValue],
  );

  return [storedValue, setValue] as const;
}

export function useBudgetData() {
  const [incomes, setIncomes] = useLocalStorage<Income[]>("budget_incomes", []);
  const [expenses, setExpenses] = useLocalStorage<Expense[]>(
    "budget_expenses",
    [],
  );
  const [goals, setGoals] = useLocalStorage<BudgetGoal[]>("budget_goals", []);
  const [settings, setSettings] = useLocalStorage<Settings>(
    "budget_settings",
    DEFAULT_SETTINGS,
  );

  const addIncome = useCallback(
    (income: Omit<Income, "id" | "createdAt">) => {
      const newIncome: Income = {
        ...income,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      setIncomes((prev) => [...prev, newIncome]);
      return newIncome;
    },
    [setIncomes],
  );

  const updateIncome = useCallback(
    (id: string, updates: Partial<Income>) => {
      setIncomes((prev) =>
        prev.map((income) =>
          income.id === id ? { ...income, ...updates } : income,
        ),
      );
    },
    [setIncomes],
  );

  const deleteIncome = useCallback(
    (id: string) => {
      setIncomes((prev) => prev.filter((income) => income.id !== id));
    },
    [setIncomes],
  );

  const addExpense = useCallback(
    (expense: Omit<Expense, "id" | "createdAt">) => {
      const newExpense: Expense = {
        ...expense,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      setExpenses((prev) => [...prev, newExpense]);
      return newExpense;
    },
    [setExpenses],
  );

  const updateExpense = useCallback(
    (id: string, updates: Partial<Expense>) => {
      setExpenses((prev) =>
        prev.map((expense) =>
          expense.id === id ? { ...expense, ...updates } : expense,
        ),
      );
    },
    [setExpenses],
  );

  const deleteExpense = useCallback(
    (id: string) => {
      setExpenses((prev) => prev.filter((expense) => expense.id !== id));
    },
    [setExpenses],
  );

  const addGoal = useCallback(
    (goal: Omit<BudgetGoal, "id" | "createdAt">) => {
      const newGoal: BudgetGoal = {
        ...goal,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      setGoals((prev) => [...prev, newGoal]);
      return newGoal;
    },
    [setGoals],
  );

  const updateGoal = useCallback(
    (id: string, updates: Partial<BudgetGoal>) => {
      setGoals((prev) =>
        prev.map((goal) => (goal.id === id ? { ...goal, ...updates } : goal)),
      );
    },
    [setGoals],
  );

  const deleteGoal = useCallback(
    (id: string) => {
      setGoals((prev) => prev.filter((goal) => goal.id !== id));
    },
    [setGoals],
  );

  const clearAllData = useCallback(() => {
    setIncomes([]);
    setExpenses([]);
    setGoals([]);
  }, [setIncomes, setExpenses, setGoals]);

  const exportData = useCallback(() => {
    const data = {
      incomes,
      expenses,
      goals,
      settings,
      exportDate: new Date().toISOString(),
    };
    return JSON.stringify(data, null, 2);
  }, [incomes, expenses, goals, settings]);

  const importData = useCallback(
    (jsonData: string) => {
      try {
        const data = JSON.parse(jsonData);
        if (data.incomes) setIncomes(data.incomes);
        if (data.expenses) setExpenses(data.expenses);
        if (data.goals) setGoals(data.goals);
        if (data.settings) setSettings(data.settings);
        return true;
      } catch (error) {
        console.error("Error importing data:", error);
        return false;
      }
    },
    [setIncomes, setExpenses, setGoals, setSettings],
  );

  return {
    incomes,
    expenses,
    goals,
    settings,
    addIncome,
    updateIncome,
    deleteIncome,
    addExpense,
    updateExpense,
    deleteExpense,
    addGoal,
    updateGoal,
    deleteGoal,
    setSettings,
    clearAllData,
    exportData,
    importData,
  };
}
