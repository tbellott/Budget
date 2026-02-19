import React, { useMemo } from "react";
import DashboardCard from "../components/DashboardCard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Expense } from "../types";
import {
  getCategoryTotals,
  getCategoryLabel,
  getCategoryColor,
  normalizeToMonth,
  formatCurrency,
} from "../utils";

interface ExpensesPageProps {
  expenses: Expense[];
}

const ExpensesPage: React.FC<ExpensesPageProps> = ({ expenses }) => {
  const categoryTotals = useMemo(() => getCategoryTotals(expenses), [expenses]);
  const totalExpenses = useMemo(
    () => Object.values(categoryTotals).reduce((a, b) => a + b, 0),
    [categoryTotals],
  );

  const chartData = useMemo(
    () =>
      Object.entries(categoryTotals)
        .filter(([, amount]) => amount > 0)
        .map(([category, amount]) => ({
          category: getCategoryLabel(category as any),
          amount,
          percentage: ((amount / totalExpenses) * 100).toFixed(1),
        }))
        .sort((a, b) => b.amount - a.amount),
    [categoryTotals, totalExpenses],
  );

  const fixedVsVariable = useMemo(() => {
    const fixed = expenses
      .filter((e) => e.type === "fixed")
      .reduce((sum, e) => sum + normalizeToMonth(e.amount, e.frequency), 0);

    const variable = expenses
      .filter((e) => e.type === "variable")
      .reduce((sum, e) => sum + normalizeToMonth(e.amount, e.frequency), 0);

    return [
      { name: "Fixed", value: fixed, color: "#ef4444" },
      { name: "Variable", value: variable, color: "#f59e0b" },
    ];
  }, [expenses]);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <DashboardCard
          title="Total Monthly Expenses"
          value={formatCurrency(totalExpenses)}
          variant="danger"
        />
        <DashboardCard
          title="Fixed Expenses"
          value={formatCurrency(fixedVsVariable[0].value)}
        />
        <DashboardCard
          title="Variable Expenses"
          value={formatCurrency(fixedVsVariable[1].value)}
        />
      </div>

      {/* Category Breakdown Chart */}
      <DashboardCard title="Expenses by Category">
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip formatter={(value: number) => formatCurrency(value)} />
            <Legend />
            <Bar dataKey="amount" fill="#ef4444" name="Monthly Amount" />
          </BarChart>
        </ResponsiveContainer>
      </DashboardCard>

      {/* Category Details */}
      <DashboardCard title="Category Breakdown">
        <div className="space-y-4">
          {chartData.map((item) => (
            <div key={item.category}>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-slate-900 dark:text-white">
                  {item.category}
                </span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {item.percentage}%
                </span>
              </div>
              <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-500 to-orange-500 transition-all duration-300"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
              <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {formatCurrency(item.amount)}/month
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>

      {/* Fixed vs Variable */}
      <DashboardCard title="Fixed vs Variable Expenses">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={fixedVsVariable}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value: number) => formatCurrency(value)} />
            <Legend />
            <Bar dataKey="value" fill="#3b82f6" name="Monthly Amount" />
          </BarChart>
        </ResponsiveContainer>
      </DashboardCard>

      {/* All Expenses List */}
      <DashboardCard title="All Expenses">
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {expenses.map((expense) => {
            const monthlyAmount = normalizeToMonth(
              expense.amount,
              expense.frequency,
            );
            return (
              <div
                key={expense.id}
                className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg"
              >
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {expense.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {getCategoryLabel(expense.category)} • {expense.frequency} •{" "}
                    {expense.type}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900 dark:text-white">
                    {formatCurrency(monthlyAmount)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {formatCurrency(expense.amount)} {expense.frequency}
                  </p>
                </div>
              </div>
            );
          })}
          {expenses.length === 0 && (
            <p className="text-center text-slate-500 dark:text-slate-400 py-8">
              No expenses yet. Add one to get started!
            </p>
          )}
        </div>
      </DashboardCard>
    </div>
  );
};

export default ExpensesPage;
