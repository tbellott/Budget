import React, { useMemo } from "react";
import { Calendar, AlertCircle } from "lucide-react";
import DashboardCard from "../components/DashboardCard";
import { Expense } from "../types";
import {
  getCategoryLabel,
  formatCurrency,
  normalizeToMonth,
  formatDate,
} from "../utils";

interface BillsPageProps {
  expenses: Expense[];
}

const BillsPage: React.FC<BillsPageProps> = ({ expenses }) => {
  const bills = useMemo(
    () =>
      expenses
        .filter((e) => e.type === "fixed" || e.frequency === "monthly")
        .sort((a, b) => {
          const aDay = parseInt(a.date.split("-")[2]);
          const bDay = parseInt(b.date.split("-")[2]);
          return aDay - bDay;
        }),
    [expenses],
  );

  const upcomingBills = useMemo(() => {
    const today = new Date();
    const nextMonth = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      0,
    ).getDate();

    return bills.slice(0, 5);
  }, [bills]);

  const totalBillsAmount = useMemo(
    () =>
      bills.reduce((sum, bill) => {
        return sum + normalizeToMonth(bill.amount, bill.frequency);
      }, 0),
    [bills],
  );

  const billsByCategory = useMemo(() => {
    const grouped: Record<string, { count: number; total: number }> = {};

    bills.forEach((bill) => {
      const category = getCategoryLabel(bill.category);
      if (!grouped[category]) {
        grouped[category] = { count: 0, total: 0 };
      }
      grouped[category].count += 1;
      grouped[category].total += normalizeToMonth(bill.amount, bill.frequency);
    });

    return Object.entries(grouped)
      .map(([category, { count, total }]) => ({
        category,
        count,
        total,
      }))
      .sort((a, b) => b.total - a.total);
  }, [bills]);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <DashboardCard
          title="Total Monthly Bills"
          value={formatCurrency(totalBillsAmount)}
          subtitle={`${bills.length} bills`}
        />
        <DashboardCard
          title="Fixed Expenses"
          value={bills.filter((b) => b.type === "fixed").length.toString()}
          subtitle="Recurring bills"
        />
        <DashboardCard
          title="Next Bill Due"
          value={upcomingBills[0]?.name || "N/A"}
          subtitle={upcomingBills[0] ? formatDate(upcomingBills[0].date) : ""}
        />
      </div>

      {/* Upcoming Bills */}
      <DashboardCard title="Upcoming Bills">
        {upcomingBills.length === 0 ? (
          <p className="text-center text-slate-500 dark:text-slate-400 py-8">
            No upcoming bills
          </p>
        ) : (
          <div className="space-y-3">
            {upcomingBills.map((bill) => {
              const monthlyAmount = normalizeToMonth(
                bill.amount,
                bill.frequency,
              );
              const daysUntil = () => {
                const billDate = new Date(bill.date);
                const today = new Date();
                const diff = billDate.getTime() - today.getTime();
                return Math.ceil(diff / (1000 * 3600 * 24));
              };

              const days = daysUntil();
              const isUrgent = days <= 7 && days > 0;

              return (
                <div
                  key={bill.id}
                  className={`flex items-center justify-between p-4 rounded-lg border-l-4 ${
                    isUrgent
                      ? "bg-red-50 dark:bg-red-950/30 border-l-red-500"
                      : "bg-slate-50 dark:bg-slate-700/30 border-l-blue-500"
                  }`}
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-slate-900 dark:text-white">
                      {bill.name}
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {getCategoryLabel(bill.category)} • {bill.frequency}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-bold text-slate-900 dark:text-white">
                        {formatCurrency(monthlyAmount)}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {formatDate(bill.date)}
                      </p>
                    </div>

                    {isUrgent && (
                      <div className="flex items-center gap-1 px-3 py-1 bg-red-100 dark:bg-red-900/50 rounded-full">
                        <AlertCircle
                          size={16}
                          className="text-red-600 dark:text-red-400"
                        />
                        <span className="text-xs font-medium text-red-600 dark:text-red-400">
                          {days}d
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </DashboardCard>

      {/* Bills by Category */}
      <DashboardCard title="Bills by Category">
        <div className="space-y-4">
          {billsByCategory.map((item) => (
            <div key={item.category}>
              <div className="flex justify-between mb-2">
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {item.category}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.count} bill{item.count !== 1 ? "s" : ""}
                  </p>
                </div>
                <p className="font-bold text-slate-900 dark:text-white">
                  {formatCurrency(item.total)}
                </p>
              </div>
              <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                  style={{
                    width: `${(item.total / totalBillsAmount) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>

      {/* All Bills */}
      <DashboardCard title="All Bills">
        {bills.length === 0 ? (
          <p className="text-center text-slate-500 dark:text-slate-400 py-8">
            No fixed bills found
          </p>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {bills.map((bill) => {
              const monthlyAmount = normalizeToMonth(
                bill.amount,
                bill.frequency,
              );
              return (
                <div
                  key={bill.id}
                  className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {bill.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {getCategoryLabel(bill.category)} • {bill.frequency} •
                      Due: {formatDate(bill.date)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-900 dark:text-white">
                      {formatCurrency(monthlyAmount)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </DashboardCard>
    </div>
  );
};

export default BillsPage;
