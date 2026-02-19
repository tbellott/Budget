import React, { useMemo, useState } from "react";
import {
  Plus,
  DollarSign,
  TrendingUp,
  FileText,
  BarChart3,
} from "lucide-react";
import DashboardCard from "../components/DashboardCard";
import TransactionForm from "../components/TransactionForm";
import {
  IncomeExpenseChart,
  ExpenseBreakdownChart,
  SavingsGoalProgress,
  DiscretionaryTrendChart,
} from "../components/Charts";
import InsightsPanel from "../components/InsightsPanel";
import { Income, Expense, BudgetGoal } from "../types";
import {
  calculateMonthlyIncome,
  calculateMonthlyExpenses,
  calculateDiscretionaryIncome,
  calculateSavingsRate,
  getCategoryTotals,
  generateMonthlyData,
  generateSavingsSuggestions,
  getCategoryLabel,
  getCategoryColor,
  formatCurrency,
} from "../utils";

interface OverviewPageProps {
  incomes: Income[];
  expenses: Expense[];
  goals: BudgetGoal[];
  onAddIncome: (income: any) => void;
  onAddExpense: (expense: any) => void;
  onAddGoal: (goal: any) => void;
}

const OverviewPage: React.FC<OverviewPageProps> = ({
  incomes,
  expenses,
  goals,
  onAddIncome,
  onAddExpense,
  onAddGoal,
}) => {
  const [showIncomeForm, setShowIncomeForm] = useState(false);
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [showGoalForm, setShowGoalForm] = useState(false);

  const monthlyIncome = useMemo(
    () => calculateMonthlyIncome(incomes),
    [incomes],
  );
  const monthlyExpenses = useMemo(
    () => calculateMonthlyExpenses(expenses),
    [expenses],
  );
  const discretionaryIncome = useMemo(
    () => calculateDiscretionaryIncome(monthlyIncome, monthlyExpenses),
    [monthlyIncome, monthlyExpenses],
  );
  const savingsRate = useMemo(
    () => calculateSavingsRate(discretionaryIncome, monthlyIncome),
    [discretionaryIncome, monthlyIncome],
  );

  const chartData = useMemo(
    () => generateMonthlyData(incomes, expenses),
    [incomes, expenses],
  );

  const categoryTotals = useMemo(() => getCategoryTotals(expenses), [expenses]);
  const categoryChartData = useMemo(
    () =>
      Object.entries(categoryTotals).map(([category, amount]) => ({
        name: getCategoryLabel(category as any),
        value: amount,
        color: getCategoryColor(category as any),
      })),
    [categoryTotals],
  );

  const insights = useMemo(
    () => generateSavingsSuggestions(incomes, expenses),
    [incomes, expenses],
  );

  const primaryGoal = goals[0];
  const goalProgress = useMemo(() => {
    if (!primaryGoal) return { current: 0, target: 0, percentage: 0 };
    const percentage =
      (primaryGoal.currentAmount / primaryGoal.targetAmount) * 100;
    return {
      current: primaryGoal.currentAmount,
      target: primaryGoal.targetAmount,
      percentage: Math.round(percentage),
    };
  }, [primaryGoal]);

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setShowIncomeForm(true)}
          className="flex items-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
        >
          <Plus size={20} />
          <span>Add Income</span>
        </button>
        <button
          onClick={() => setShowExpenseForm(true)}
          className="flex items-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
        >
          <Plus size={20} />
          <span>Add Expense</span>
        </button>
        <button
          onClick={() => setShowGoalForm(true)}
          className="flex items-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
        >
          <Plus size={20} />
          <span>Add Goal</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard
          title="Monthly Income"
          value={formatCurrency(monthlyIncome)}
          icon={<DollarSign size={24} className="text-success-600" />}
          variant="success"
        />
        <DashboardCard
          title="Monthly Expenses"
          value={formatCurrency(monthlyExpenses)}
          icon={<TrendingUp size={24} className="text-danger-600" />}
          variant="danger"
        />
        <DashboardCard
          title="Discretionary Income"
          value={formatCurrency(discretionaryIncome)}
          icon={<BarChart3 size={24} className="text-blue-600" />}
          subtitle={`${savingsRate.toFixed(1)}% savings rate`}
        />
        {primaryGoal && (
          <DashboardCard
            title={primaryGoal.name}
            value={`${goalProgress.percentage}%`}
            subtitle={`${formatCurrency(goalProgress.current)} / ${formatCurrency(
              goalProgress.target,
            )}`}
            icon={<FileText size={24} className="text-yellow-600" />}
          />
        )}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Income vs Expenses Chart */}
        <DashboardCard title="Income vs Expenses Trend">
          <IncomeExpenseChart data={chartData} />
        </DashboardCard>

        {/* Discretionary Trend */}
        <DashboardCard title="Discretionary Income Trend">
          <DiscretionaryTrendChart data={chartData} />
        </DashboardCard>
      </div>

      {/* Expense Breakdown & Savings Goal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Expense Breakdown */}
        <DashboardCard title="Expense Breakdown by Category">
          <ExpenseBreakdownChart data={categoryChartData} />
        </DashboardCard>

        {/* Savings Goal Progress */}
        <DashboardCard title="Savings Goals Progress">
          <div className="space-y-4">
            {goals.map((goal) => (
              <div key={goal.id}>
                <h4 className="font-medium text-slate-900 dark:text-white mb-2">
                  {goal.name}
                </h4>
                <SavingsGoalProgress
                  current={goal.currentAmount}
                  target={goal.targetAmount}
                  percentage={Math.round(
                    (goal.currentAmount / goal.targetAmount) * 100,
                  )}
                />
              </div>
            ))}
            {goals.length === 0 && (
              <p className="text-center text-slate-500 dark:text-slate-400 py-8">
                No goals yet. Create one to get started!
              </p>
            )}
          </div>
        </DashboardCard>
      </div>

      {/* Insights & Suggestions */}
      <DashboardCard title="Smart Insights">
        <InsightsPanel insights={insights} />
      </DashboardCard>

      {/* Forms */}
      {showIncomeForm && (
        <TransactionForm
          type="income"
          onSubmit={(data) => {
            onAddIncome(data);
            setShowIncomeForm(false);
          }}
          onClose={() => setShowIncomeForm(false)}
        />
      )}
      {showExpenseForm && (
        <TransactionForm
          type="expense"
          onSubmit={(data) => {
            onAddExpense(data);
            setShowExpenseForm(false);
          }}
          onClose={() => setShowExpenseForm(false)}
        />
      )}
      {showGoalForm && (
        <TransactionForm
          type="expense"
          onSubmit={(data) => {
            onAddGoal({
              name: data.name,
              targetAmount: data.amount,
              currentAmount: 0,
              frequency: "monthly",
            });
            setShowGoalForm(false);
          }}
          onClose={() => setShowGoalForm(false)}
        />
      )}
    </div>
  );
};

export default OverviewPage;
