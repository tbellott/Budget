import React from "react";
import { ArrowUp, ArrowDown, TrendingUp, TrendingDown } from "lucide-react";

interface DashboardCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  onClick?: () => void;
  children?: React.ReactNode;
  variant?: "default" | "success" | "danger" | "warning";
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  className = "",
  onClick,
  children,
  variant = "default",
}) => {
  const baseClasses = `
    bg-white dark:bg-slate-800/50 
    border border-slate-200 dark:border-slate-700
    rounded-lg p-6 shadow-card hover:shadow-card-lg
    transition-all duration-300 ${onClick ? "cursor-pointer" : ""}
  `;

  const variantClasses = {
    default: "",
    success: "border-l-4 border-l-success-500",
    danger: "border-l-4 border-l-danger-500",
    warning: "border-l-4 border-l-yellow-500",
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
    >
      {/* Header with icon and title */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
            {title}
          </p>
          <h3 className="text-3xl font-bold text-slate-900 dark:text-white">
            {value}
          </h3>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>
        {icon && (
          <div className="p-3 bg-slate-100 dark:bg-slate-700/50 rounded-lg text-slate-600 dark:text-slate-300">
            {icon}
          </div>
        )}
      </div>

      {/* Trend indicator */}
      {trend && (
        <div className="flex items-center gap-2 text-sm">
          {trend.isPositive ? (
            <span className="flex items-center gap-1 text-success-600 dark:text-success-400 font-medium">
              <TrendingUp size={16} />+{trend.value.toFixed(1)}%
            </span>
          ) : (
            <span className="flex items-center gap-1 text-danger-600 dark:text-danger-400 font-medium">
              <TrendingDown size={16} />-{trend.value.toFixed(1)}%
            </span>
          )}
          <span className="text-slate-500 dark:text-slate-400">
            vs last month
          </span>
        </div>
      )}

      {/* Children content */}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
};

export default DashboardCard;
