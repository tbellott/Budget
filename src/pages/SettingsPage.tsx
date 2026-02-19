import React, { useState } from "react";
import { Download, Upload, Trash2, Copy, CheckCircle } from "lucide-react";
import DashboardCard from "../components/DashboardCard";
import { Settings, Income, Expense, BudgetGoal } from "../types";

interface SettingsPageProps {
  settings: Settings;
  onSettingsChange: (settings: Settings) => void;
  onExport: () => string;
  onImport: (data: string) => boolean;
  onClearData: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  onSettingsChange,
  onExport,
  onImport,
  onClearData,
}) => {
  const [copied, setCopied] = useState(false);
  const [importSuccess, setImportSuccess] = useState(false);

  const handleExport = () => {
    const data = onExport();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `budget-data-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyExport = () => {
    const data = onExport();
    navigator.clipboard.writeText(data);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleImport = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = (e: any) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event: any) => {
          const success = onImport(event.target.result);
          setImportSuccess(success);
          if (success) {
            setTimeout(() => setImportSuccess(false), 3000);
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleClearData = () => {
    if (
      window.confirm(
        "Are you sure? This will delete all your income, expenses, and goals. This action cannot be undone.",
      )
    ) {
      onClearData();
    }
  };

  return (
    <div className="space-y-6">
      {/* General Settings */}
      <DashboardCard title="General Settings">
        <div className="space-y-4">
          {/* Currency */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Currency
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={1}
                value={settings.currency}
                onChange={(e) =>
                  onSettingsChange({ ...settings, currency: e.target.value })
                }
                className="w-16 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                value={settings.currencySymbol}
                onChange={(e) =>
                  onSettingsChange({
                    ...settings,
                    currencySymbol: e.target.value,
                  })
                }
                className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., USD"
              />
            </div>
          </div>

          {/* Month Start Day */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Month Starts On Day
            </label>
            <input
              type="number"
              min="1"
              max="28"
              value={settings.monthStartDay}
              onChange={(e) =>
                onSettingsChange({
                  ...settings,
                  monthStartDay: Math.max(
                    1,
                    Math.min(28, parseInt(e.target.value)),
                  ),
                })
              }
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              (1-28, adjusted for months with fewer days)
            </p>
          </div>

          {/* Savings Threshold */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Savings Goal Threshold
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0"
                max="50"
                step="1"
                value={settings.savingsThreshold * 100}
                onChange={(e) =>
                  onSettingsChange({
                    ...settings,
                    savingsThreshold: parseFloat(e.target.value) / 100,
                  })
                }
                className="flex-1"
              />
              <span className="text-lg font-bold text-blue-600 dark:text-blue-400 w-16">
                {(settings.savingsThreshold * 100).toFixed(0)}%
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Target percentage of income to save
            </p>
          </div>
        </div>
      </DashboardCard>

      {/* Theme Settings */}
      <DashboardCard title="Appearance">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
            Theme
          </label>
          <div className="flex gap-3">
            {(["light", "dark"] as const).map((theme) => (
              <button
                key={theme}
                onClick={() => {
                  onSettingsChange({ ...settings, theme });
                  if (theme === "dark") {
                    document.documentElement.classList.add("dark");
                  } else {
                    document.documentElement.classList.remove("dark");
                  }
                }}
                className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${
                  settings.theme === theme
                    ? "bg-blue-500 text-white"
                    : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
                }`}
              >
                {theme === "light" ? "☀️ Light" : "🌙 Dark"}
              </button>
            ))}
          </div>
        </div>
      </DashboardCard>

      {/* Data Management */}
      <DashboardCard title="Data Management">
        <div className="space-y-4">
          {/* Export */}
          <div>
            <h4 className="font-medium text-slate-900 dark:text-white mb-2">
              Export Your Data
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
              Download a JSON backup of all your budget data
            </p>
            <div className="flex gap-2">
              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
              >
                <Download size={18} />
                Download JSON
              </button>
              <button
                onClick={handleCopyExport}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  copied
                    ? "bg-success-500 text-white"
                    : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
                }`}
              >
                {copied ? (
                  <>
                    <CheckCircle size={18} />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={18} />
                    Copy to Clipboard
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Import */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
            <h4 className="font-medium text-slate-900 dark:text-white mb-2">
              Import Data
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
              Restore your budget data from a previous backup
            </p>
            <button
              onClick={handleImport}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
            >
              <Upload size={18} />
              Import JSON File
            </button>
            {importSuccess && (
              <p className="text-sm text-success-600 dark:text-success-400 mt-2">
                ✓ Data imported successfully!
              </p>
            )}
          </div>
        </div>
      </DashboardCard>

      {/* Danger Zone */}
      <DashboardCard
        title="Danger Zone"
        className="border-l-4 border-l-red-500"
      >
        <div className="space-y-4">
          <h4 className="font-medium text-slate-900 dark:text-white">
            Delete All Data
          </h4>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Permanently delete all income, expenses, and goals. This action
            cannot be undone.
          </p>
          <button
            onClick={handleClearData}
            className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
          >
            <Trash2 size={18} />
            Clear All Data
          </button>
        </div>
      </DashboardCard>

      {/* About */}
      <DashboardCard title="About">
        <div className="space-y-2">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Version
            </p>
            <p className="font-medium text-slate-900 dark:text-white">1.0.0</p>
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Last Updated
            </p>
            <p className="font-medium text-slate-900 dark:text-white">
              {new Date().toLocaleDateString()}
            </p>
          </div>
          <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Budget Dashboard • Built with React & Tailwind CSS
            </p>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
};

export default SettingsPage;
