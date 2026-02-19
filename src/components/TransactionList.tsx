import React, { useState, useMemo } from "react";
import { Trash2, Edit2, Filter } from "lucide-react";
import { Income, Expense } from "../types";
import {
  getCategoryLabel,
  getCategoryColor,
  formatCurrency,
  normalizeToMonth,
} from "../utils";

interface TransactionListProps {
  incomes: Income[];
  expenses: Expense[];
  onEdit: (type: "income" | "expense", data: Income | Expense) => void;
  onDelete: (type: "income" | "expense", id: string) => void;
}

type FilterType = "all" | "income" | "expense";
type SortType = "date" | "amount";

const TransactionList: React.FC<TransactionListProps> = ({
  incomes,
  expenses,
  onEdit,
  onDelete,
}) => {
  const [filter, setFilter] = useState<FilterType>("all");
  const [sortBy, setSortBy] = useState<SortType>("date");
  const [searchQuery, setSearchQuery] = useState("");

  const transactions = useMemo(() => {
    let items: Array<{
      id: string;
      type: "income" | "expense";
      name: string;
      amount: number;
      monthlyAmount: number;
      date: string;
      category?: string;
      frequency: string;
      data: Income | Expense;
    }> = [];

    if (filter !== "expense") {
      items.push(
        ...incomes.map((income) => ({
          id: income.id,
          type: "income" as const,
          name: income.name,
          amount: income.amount,
          monthlyAmount: normalizeToMonth(income.amount, income.frequency),
          date: income.date,
          frequency: income.frequency,
          data: income,
        })),
      );
    }

    if (filter !== "income") {
      items.push(
        ...expenses.map((expense) => ({
          id: expense.id,
          type: "expense" as const,
          name: expense.name,
          amount: expense.amount,
          monthlyAmount: normalizeToMonth(expense.amount, expense.frequency),
          date: expense.date,
          category: expense.category,
          frequency: expense.frequency,
          data: expense,
        })),
      );
    }

    // Filter by search query
    if (searchQuery) {
      items = items.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Sort
    if (sortBy === "date") {
      items.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      );
    } else if (sortBy === "amount") {
      items.sort((a, b) => b.monthlyAmount - a.monthlyAmount);
    }

    return items;
  }, [incomes, expenses, filter, sortBy, searchQuery]);

  const getIcon = (type: "income" | "expense", category?: string) => {
    if (type === "income") return "💰";
    if (category === "housing") return "🏠";
    if (category === "utilities") return "💡";
    if (category === "food") return "🛒";
    if (category === "transportation") return "🚗";
    if (category === "dining") return "🍽️";
    if (category === "entertainment") return "🎬";
    if (category === "shopping") return "🛍️";
    if (category === "subscriptions") return "📱";
    if (category === "healthcare") return "⚕️";
    if (category === "education") return "📚";
    if (category === "insurance") return "🛡️";
    if (category === "personal") return "💅";
    return "💸";
  };

  return (
    <div className="space-y-4">
      {/* Filters and Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2">
          {(["all", "income", "expense"] as FilterType[]).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === type
                  ? "bg-blue-500 text-white"
                  : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
              }`}
            >
              {type === "all"
                ? "All"
                : type === "income"
                  ? "Income"
                  : "Expenses"}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortType)}
            className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="date">Sort by Date</option>
            <option value="amount">Sort by Amount</option>
          </select>
        </div>
      </div>

      {/* Transactions List */}
      {transactions.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/30 rounded-lg">
          <Filter
            size={48}
            className="mx-auto text-slate-300 dark:text-slate-600 mb-4"
          />
          <p className="text-slate-500 dark:text-slate-400">
            No transactions found
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {transactions.map((transaction) => (
            <div
              key={`${transaction.type}-${transaction.id}`}
              className="flex items-center justify-between p-4 bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg hover:shadow-card transition-all"
            >
              <div className="flex items-center gap-4 flex-1">
                {/* Icon and Info */}
                <div className="text-2xl">
                  {getIcon(transaction.type, transaction.category)}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-slate-900 dark:text-white">
                    {transaction.name}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {transaction.category &&
                      getCategoryLabel(transaction.category as any)}{" "}
                    • {transaction.frequency} •{" "}
                    {new Date(transaction.date).toLocaleDateString()}
                  </p>
                </div>

                {/* Amount */}
                <div className="text-right">
                  <p
                    className={`font-bold ${
                      transaction.type === "income"
                        ? "text-success-600 dark:text-success-400"
                        : "text-danger-600 dark:text-danger-400"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {formatCurrency(transaction.monthlyAmount)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {formatCurrency(transaction.amount)} {transaction.frequency}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => onEdit(transaction.type, transaction.data)}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-400 transition-colors"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => onDelete(transaction.type, transaction.id)}
                    className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg text-red-600 dark:text-red-400 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionList;
