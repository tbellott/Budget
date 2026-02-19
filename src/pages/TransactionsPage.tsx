import React, { useState } from "react";
import { Plus } from "lucide-react";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import DashboardCard from "../components/DashboardCard";
import { Income, Expense } from "../types";

interface TransactionsPageProps {
  incomes: Income[];
  expenses: Expense[];
  onAddIncome: (income: any) => void;
  onEditIncome: (id: string, updates: any) => void;
  onDeleteIncome: (id: string) => void;
  onAddExpense: (expense: any) => void;
  onEditExpense: (id: string, updates: any) => void;
  onDeleteExpense: (id: string) => void;
}

const TransactionsPage: React.FC<TransactionsPageProps> = ({
  incomes,
  expenses,
  onAddIncome,
  onEditIncome,
  onDeleteIncome,
  onAddExpense,
  onEditExpense,
  onDeleteExpense,
}) => {
  const [showIncomeForm, setShowIncomeForm] = useState(false);
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [editingIncome, setEditingIncome] = useState<Income | null>(null);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const handleEditIncome = (income: Income) => {
    setEditingIncome(income);
    setShowIncomeForm(true);
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setShowExpenseForm(true);
  };

  const handleSubmitIncome = (data: any) => {
    if (editingIncome) {
      onEditIncome(editingIncome.id, data);
      setEditingIncome(null);
    } else {
      onAddIncome(data);
    }
    setShowIncomeForm(false);
  };

  const handleSubmitExpense = (data: any) => {
    if (editingExpense) {
      onEditExpense(editingExpense.id, data);
      setEditingExpense(null);
    } else {
      onAddExpense(data);
    }
    setShowExpenseForm(false);
  };

  const handleCloseForm = () => {
    setShowIncomeForm(false);
    setShowExpenseForm(false);
    setEditingIncome(null);
    setEditingExpense(null);
  };

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => {
            setEditingIncome(null);
            setShowIncomeForm(true);
          }}
          className="flex items-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
        >
          <Plus size={20} />
          <span>Add Income</span>
        </button>
        <button
          onClick={() => {
            setEditingExpense(null);
            setShowExpenseForm(true);
          }}
          className="flex items-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
        >
          <Plus size={20} />
          <span>Add Expense</span>
        </button>
      </div>

      {/* Transactions */}
      <DashboardCard title="All Transactions">
        <TransactionList
          incomes={incomes}
          expenses={expenses}
          onEdit={(type, data) => {
            if (type === "income") {
              handleEditIncome(data as Income);
            } else {
              handleEditExpense(data as Expense);
            }
          }}
          onDelete={(type, id) => {
            if (type === "income") {
              onDeleteIncome(id);
            } else {
              onDeleteExpense(id);
            }
          }}
        />
      </DashboardCard>

      {/* Forms */}
      {showIncomeForm && (
        <TransactionForm
          type="income"
          initialData={editingIncome}
          onSubmit={handleSubmitIncome}
          onClose={handleCloseForm}
        />
      )}
      {showExpenseForm && (
        <TransactionForm
          type="expense"
          initialData={editingExpense}
          onSubmit={handleSubmitExpense}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};

export default TransactionsPage;
