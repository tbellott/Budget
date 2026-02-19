import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import OverviewPage from "./pages/OverviewPage";
import TransactionsPage from "./pages/TransactionsPage";
import ExpensesPage from "./pages/ExpensesPage";
import BillsPage from "./pages/BillsPage";
import GoalsPage from "./pages/GoalsPage";
import SettingsPage from "./pages/SettingsPage";
import { useBudgetData } from "./hooks";
import { SEED_ALL_DATA } from "./seedData";
import "./index.css";

function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {
    incomes,
    expenses,
    goals,
    settings,
    addIncome,
    updateIncome,
    deleteIncome,
    addExpense,
    updateExpense,
    deleteExpense,
    addGoal,
    updateGoal,
    deleteGoal,
    setSettings,
    clearAllData,
    exportData,
    importData,
  } = useBudgetData();

  // Load seed data on first load if no data exists
  useEffect(() => {
    // Only load seed data on initial mount when localStorage is empty
    const hasExistingData = localStorage.getItem("budget_incomes");

    if (!hasExistingData) {
      try {
        SEED_ALL_DATA.incomes.forEach((income) => {
          const newIncome = {
            ...income,
            id: Date.now().toString() + Math.random(),
            createdAt: new Date().toISOString(),
          };
          // Add via localStorage directly to avoid race conditions
          const existing = JSON.parse(
            localStorage.getItem("budget_incomes") || "[]",
          );
          existing.push(newIncome);
          localStorage.setItem("budget_incomes", JSON.stringify(existing));
        });

        SEED_ALL_DATA.expenses.forEach((expense) => {
          const newExpense = {
            ...expense,
            id: Date.now().toString() + Math.random(),
            createdAt: new Date().toISOString(),
          };
          const existing = JSON.parse(
            localStorage.getItem("budget_expenses") || "[]",
          );
          existing.push(newExpense);
          localStorage.setItem("budget_expenses", JSON.stringify(existing));
        });

        SEED_ALL_DATA.goals.forEach((goal) => {
          const newGoal = {
            ...goal,
            id: Date.now().toString() + Math.random(),
            createdAt: new Date().toISOString(),
          };
          const existing = JSON.parse(
            localStorage.getItem("budget_goals") || "[]",
          );
          existing.push(newGoal);
          localStorage.setItem("budget_goals", JSON.stringify(existing));
        });

        // Reload the page to pick up new data
        window.location.reload();
      } catch (error) {
        console.error("Error loading seed data:", error);
      }
    }
  }, []);

  // Apply theme on mount
  useEffect(() => {
    if (settings.theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [settings.theme]);

  // Close sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [activeTab]);

  const renderPage = () => {
    switch (activeTab) {
      case "overview":
        return (
          <OverviewPage
            incomes={incomes}
            expenses={expenses}
            goals={goals}
            onAddIncome={addIncome}
            onAddExpense={addExpense}
            onAddGoal={addGoal}
          />
        );
      case "transactions":
        return (
          <TransactionsPage
            incomes={incomes}
            expenses={expenses}
            onAddIncome={addIncome}
            onEditIncome={updateIncome}
            onDeleteIncome={deleteIncome}
            onAddExpense={addExpense}
            onEditExpense={updateExpense}
            onDeleteExpense={deleteExpense}
          />
        );
      case "expenses":
        return <ExpensesPage expenses={expenses} />;
      case "bills":
        return <BillsPage expenses={expenses} />;
      case "goals":
        return (
          <GoalsPage
            goals={goals}
            onAddGoal={addGoal}
            onUpdateGoal={updateGoal}
            onDeleteGoal={deleteGoal}
          />
        );
      case "settings":
        return (
          <SettingsPage
            settings={settings}
            onSettingsChange={setSettings}
            onExport={exportData}
            onImport={importData}
            onClearData={clearAllData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header
          settings={settings}
          onSettingsChange={setSettings}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 py-6 md:px-6 lg:px-8">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
