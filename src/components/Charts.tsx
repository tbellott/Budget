import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { MonthlyData } from "../types";

interface IncomeExpenseChartProps {
  data: MonthlyData[];
}

export const IncomeExpenseChart: React.FC<IncomeExpenseChartProps> = ({
  data,
}) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
        <Legend />
        <Bar dataKey="income" fill="#10b981" name="Income" />
        <Bar dataKey="expenses" fill="#ef4444" name="Expenses" />
        <Bar dataKey="discretionary" fill="#3b82f6" name="Discretionary" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export const DiscretionaryTrendChart: React.FC<IncomeExpenseChartProps> = ({
  data,
}) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis yAxisId="left" />
        <YAxis yAxisId="right" orientation="right" />
        <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
        <Legend />
        <Line
          type="monotone"
          dataKey="discretionary"
          stroke="#3b82f6"
          strokeWidth={2}
          dot={{ fill: "#3b82f6" }}
          activeDot={{ r: 6 }}
          name="Discretionary Income"
          yAxisId="left"
        />
        <Line
          type="monotone"
          dataKey="savingsRate"
          stroke="#10b981"
          strokeWidth={2}
          dot={{ fill: "#10b981" }}
          activeDot={{ r: 6 }}
          name="Savings Rate (%)"
          yAxisId="right"
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

interface ExpenseBreakdownChartProps {
  data: Array<{
    name: string;
    value: number;
    color: string;
  }>;
}

export const ExpenseBreakdownChart: React.FC<ExpenseBreakdownChartProps> = ({
  data,
}) => {
  const filteredData = data.filter((item) => item.value > 0);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={filteredData}
          cx="50%"
          cy="50%"
          labelLine={true}
          label={({ name, value, percent }) =>
            `${name.substring(0, 8)}: ${(percent * 100).toFixed(0)}%`
          }
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {filteredData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
      </PieChart>
    </ResponsiveContainer>
  );
};

interface SavingsGoalProgressProps {
  current: number;
  target: number;
  percentage: number;
}

export const SavingsGoalProgress: React.FC<SavingsGoalProgressProps> = ({
  current,
  target,
  percentage,
}) => {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
          Progress
        </span>
        <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
          {percentage}%
        </span>
      </div>
      <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-300"
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
      <div className="flex justify-between mt-2 text-xs text-slate-500 dark:text-slate-400">
        <span>${current.toFixed(2)}</span>
        <span>${target.toFixed(2)}</span>
      </div>
    </div>
  );
};
