import React, { useState } from "react";
import { Plus, Trash2, Edit2, Target } from "lucide-react";
import DashboardCard from "../components/DashboardCard";
import TransactionForm from "../components/TransactionForm";
import { SavingsGoalProgress } from "../components/Charts";
import { BudgetGoal } from "../types";
import { formatCurrency, formatDate } from "../utils";

interface GoalsPageProps {
  goals: BudgetGoal[];
  onAddGoal: (goal: any) => void;
  onUpdateGoal: (id: string, updates: any) => void;
  onDeleteGoal: (id: string) => void;
}

const GoalsPage: React.FC<GoalsPageProps> = ({
  goals,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal,
}) => {
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState<BudgetGoal | null>(null);

  const handleSubmit = (data: any) => {
    if (editingGoal) {
      onUpdateGoal(editingGoal.id, {
        name: data.name,
        targetAmount: data.amount,
      });
      setEditingGoal(null);
    } else {
      onAddGoal({
        name: data.name,
        targetAmount: data.amount,
        currentAmount: 0,
        frequency: "monthly",
      });
    }
    setShowGoalForm(false);
  };

  const totalProgress =
    goals.length > 0
      ? (goals.reduce((sum, g) => sum + g.currentAmount, 0) /
          goals.reduce((sum, g) => sum + g.targetAmount, 0)) *
        100
      : 0;

  const completedGoals = goals.filter(
    (g) => g.currentAmount >= g.targetAmount,
  ).length;

  return (
    <div className="space-y-6">
      {/* Quick Action */}
      <button
        onClick={() => {
          setEditingGoal(null);
          setShowGoalForm(true);
        }}
        className="flex items-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
      >
        <Plus size={20} />
        <span>Add New Goal</span>
      </button>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <DashboardCard
          title="Total Goals"
          value={goals.length.toString()}
          subtitle={`${completedGoals} completed`}
          icon={<Target size={24} className="text-blue-600" />}
        />
        <DashboardCard
          title="Total Savings"
          value={formatCurrency(
            goals.reduce((sum, g) => sum + g.currentAmount, 0),
          )}
          subtitle={`from ${formatCurrency(goals.reduce((sum, g) => sum + g.targetAmount, 0))} target`}
        />
        <DashboardCard
          title="Overall Progress"
          value={`${Math.round(totalProgress)}%`}
          subtitle={`${completedGoals}/${goals.length} goals completed`}
        />
      </div>

      {/* Goals List */}
      {goals.length === 0 ? (
        <DashboardCard title="Your Goals">
          <div className="text-center py-12">
            <Target
              size={48}
              className="mx-auto text-slate-300 dark:text-slate-600 mb-4"
            />
            <p className="text-slate-500 dark:text-slate-400 mb-4">
              No savings goals yet. Create your first goal!
            </p>
            <button
              onClick={() => {
                setEditingGoal(null);
                setShowGoalForm(true);
              }}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium"
            >
              Create a Goal
            </button>
          </div>
        </DashboardCard>
      ) : (
        <div className="space-y-4">
          {goals.map((goal) => {
            const percentage = (goal.currentAmount / goal.targetAmount) * 100;
            const isCompleted = percentage >= 100;
            const remaining = Math.max(
              0,
              goal.targetAmount - goal.currentAmount,
            );

            return (
              <DashboardCard
                key={goal.id}
                title={goal.name}
                variant={isCompleted ? "success" : "default"}
                className="relative"
              >
                <div className="space-y-4">
                  {/* Progress Bar */}
                  <SavingsGoalProgress
                    current={goal.currentAmount}
                    target={goal.targetAmount}
                    percentage={Math.round(percentage)}
                  />

                  {/* Goal Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                        Current Amount
                      </p>
                      <p className="text-xl font-bold text-slate-900 dark:text-white">
                        {formatCurrency(goal.currentAmount)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                        Remaining
                      </p>
                      <p className="text-xl font-bold text-slate-900 dark:text-white">
                        {formatCurrency(remaining)}
                      </p>
                    </div>
                    {goal.deadline && (
                      <div className="col-span-2">
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                          Target Deadline
                        </p>
                        <p className="text-slate-900 dark:text-white">
                          {formatDate(goal.deadline)}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Status Badge & Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                    {isCompleted && (
                      <span className="px-3 py-1 bg-success-100 dark:bg-success-900/30 text-success-700 dark:text-success-400 rounded-full text-sm font-medium">
                        ✓ Goal Achieved!
                      </span>
                    )}
                    {!isCompleted && (
                      <span className="text-sm text-slate-500 dark:text-slate-400">
                        {formatCurrency(remaining / 12)}/month to reach goal
                      </span>
                    )}

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingGoal(goal);
                          setShowGoalForm(true);
                        }}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-400 transition-colors"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => onDeleteGoal(goal.id)}
                        className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg text-red-600 dark:text-red-400 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </DashboardCard>
            );
          })}
        </div>
      )}

      {/* Form */}
      {showGoalForm && (
        <TransactionForm
          type="expense"
          initialData={
            editingGoal
              ? {
                  id: editingGoal.id,
                  name: editingGoal.name,
                  amount: editingGoal.targetAmount,
                  frequency: "monthly",
                  date: new Date().toISOString().split("T")[0],
                  category: "other",
                  type: "fixed",
                  createdAt: editingGoal.createdAt,
                }
              : null
          }
          onSubmit={handleSubmit}
          onClose={() => {
            setShowGoalForm(false);
            setEditingGoal(null);
          }}
        />
      )}
    </div>
  );
};

export default GoalsPage;
