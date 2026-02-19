import React from "react";
import {
  Lightbulb,
  TrendingDown,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { Insight } from "../types";
import { formatCurrency } from "../utils";

interface InsightsPanelProps {
  insights: Insight[];
}

const InsightsPanel: React.FC<InsightsPanelProps> = ({ insights }) => {
  if (insights.length === 0) {
    return (
      <div className="text-center py-8 bg-slate-50 dark:bg-slate-800/30 rounded-lg">
        <Lightbulb
          size={40}
          className="mx-auto text-slate-300 dark:text-slate-600 mb-3"
        />
        <p className="text-slate-600 dark:text-slate-400">
          Keep adding data to get personalized insights!
        </p>
      </div>
    );
  }

  const getIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return (
          <AlertCircle
            size={20}
            className="text-danger-600 dark:text-danger-400"
          />
        );
      case "medium":
        return (
          <TrendingDown
            size={20}
            className="text-yellow-600 dark:text-yellow-400"
          />
        );
      default:
        return (
          <Lightbulb size={20} className="text-blue-600 dark:text-blue-400" />
        );
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-l-4 border-l-danger-500 bg-danger-50 dark:bg-danger-950/30";
      case "medium":
        return "border-l-4 border-l-yellow-500 bg-yellow-50 dark:bg-yellow-950/30";
      default:
        return "border-l-4 border-l-blue-500 bg-blue-50 dark:bg-blue-950/30";
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
        💡 Savings Suggestions
      </h3>

      {insights.map((insight, index) => (
        <div
          key={insight.id}
          className={`p-4 rounded-lg transition-all hover:shadow-card ${getPriorityColor(
            insight.priority,
          )}`}
        >
          <div className="flex items-start gap-3">
            {getIcon(insight.priority)}
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-1">
                {index + 1}. {insight.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                {insight.description}
              </p>
              <p className="text-sm font-bold text-success-600 dark:text-success-400">
                💰 Potential savings: {formatCurrency(insight.savings)}/month
              </p>
            </div>
            {insight.actionable && (
              <CheckCircle
                size={20}
                className="text-success-600 dark:text-success-400 flex-shrink-0 mt-1"
              />
            )}
          </div>
        </div>
      ))}

      {/* Summary */}
      {insights.length > 0 && (
        <div className="p-4 bg-blue-50 dark:bg-blue-950/30 border-l-4 border-l-blue-500 rounded-lg mt-4">
          <h5 className="font-semibold text-slate-900 dark:text-white mb-2">
            Total Savings Potential
          </h5>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {formatCurrency(insights.reduce((sum, i) => sum + i.savings, 0))}
            /month
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
            Implementing all suggestions could increase your discretionary
            income above
          </p>
        </div>
      )}
    </div>
  );
};

export default InsightsPanel;
