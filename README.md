# 💰 Budget Dashboard - Smart Financial Management App

A modern, responsive web budgeting application with a fintech-inspired design. Manage income and expenses, visualize spending patterns, get smart savings suggestions, and track financial goals.

## 🎯 Features

### Core Features

- ✅ **Income Management** - Add multiple income streams with different frequencies (weekly, biweekly, monthly, annual)
- ✅ **Expense Tracking** - Categorize expenses (13 categories), mark as fixed/variable
- ✅ **Automatic Calculations** - Monthly normalized totals, discretionary income, savings rate
- ✅ **Goal Tracking** - Set and monitor savings goals with progress visualization
- ✅ **Smart Insights** - AI-driven suggestions for reducing spending and increasing savings
- ✅ **Data Visualization** - Multiple charts: income vs expenses, category breakdown, trends
- ✅ **Transaction Management** - Filter, search, sort, edit, and delete transactions
- ✅ **Local Storage** - Data persists automatically in browser
- ✅ **Import/Export** - Backup and restore data as JSON
- ✅ **Dark Mode** - Toggle between light and dark themes
- ✅ **Fully Responsive** - Works on desktop, tablet, and mobile devices

### Dashboard Pages

1. **Overview** - Total balance, goals progress, income/expense trends, insights
2. **Transactions** - All income and expenses with filtering and search
3. **Expenses** - Category breakdown, fixed vs variable analysis
4. **Bills** - Track upcoming recurring expenses
5. **Goals** - Create and monitor savings goals
6. **Settings** - Currency, theme, data management

## 🚀 Quick Start

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation & Setup

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Start Development Server**

   ```bash
   npm run dev
   ```

   The app will open automatically at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   npm run preview
   ```

## 📋 Project Structure

```
budget-dashboard/
├── src/
│   ├── components/          # React components
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   ├── DashboardCard.tsx
│   │   ├── Charts.tsx
│   │   ├── TransactionForm.tsx
│   │   ├── TransactionList.tsx
│   │   └── InsightsPanel.tsx
│   ├── pages/              # Page components
│   │   ├── OverviewPage.tsx
│   │   ├── TransactionsPage.tsx
│   │   ├── ExpensesPage.tsx
│   │   ├── BillsPage.tsx
│   │   ├── GoalsPage.tsx
│   │   └── SettingsPage.tsx
│   ├── hooks.ts            # Custom React hooks (useLocalStorage, useBudgetData)
│   ├── types.ts            # TypeScript type definitions
│   ├── utils.ts            # Utility functions (calculations, insights)
│   ├── seedData.ts         # Sample data for demo
│   ├── index.css           # Global styles
│   ├── App.tsx             # Main app component
│   └── main.tsx            # React entry point
├── index.html              # HTML template
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts

```

## 🔧 Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS 3
- **Charts**: Recharts
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Data Storage**: Browser localStorage
- **State Management**: React Hooks (Custom hooks)

## 💡 How to Use

### Adding Income

1. Click "Add Income" button on Overview or Transactions page
2. Fill in details:
   - Name (e.g., "Salary")
   - Amount
   - Frequency (weekly, biweekly, monthly, annual)
   - Date
3. Click Save

### Adding Expenses

1. Click "Add Expense" button
2. Fill in details:
   - Name
   - Category (13 options: Housing, Utilities, Food, etc.)
   - Amount
   - Frequency
   - Type: Fixed or Variable
   - Optional notes
3. Click Save

### Creating Goals

1. Go to Goals page
2. Click "Add New Goal"
3. Set savings goal name and target amount
4. Track progress automatically

### Viewing Insights

- Insights update automatically on Overview page
- Suggestions include:
  - Top spending categories
  - Opportunities to consolidate small purchases
  - Subscription audit recommendations
  - Savings gap analysis
  - Variable spending control

### Managing Data

- **Export**: Settings → Export as JSON backup
- **Import**: Settings → Import from JSON file
- **Clear**: Settings → Clear All Data (warning: irreversible)

## 📊 Key Calculations

### Monthly Normalization

Frequencies are converted to monthly equivalents:

- Weekly: × 4.33 per month
- Biweekly: × 2.17 per month
- Monthly: × 1
- Annual: ÷ 12

### Savings Rate

```
Savings Rate % = (Discretionary Income / Total Income) × 100
```

Where:

- **Discretionary Income** = Total Monthly Income - Total Monthly Expenses
- Shows what percentage of income is available to save

### Insights Algorithm

Generates 5 key suggestions based on:

1. High-spending categories (>30% of budget)
2. Small recurring purchases that accumulate
3. Subscription services audit
4. Gap to reach savings goal
5. Variable vs fixed spending ratio

## 🎨 UI/UX Features

- **Modern Design**: Clean, contemporary banking dashboard aesthetic
- **Responsive Layout**: Sidebar collapses on mobile, adapts grid layouts
- **Dark Mode**: Eye-friendly dark theme with proper contrast
- **Smooth Animations**: Fade-in effects, transitions on interactions
- **Visual Hierarchy**: Clear card-based layout with emphasis on important metrics
- **Color Coding**:
  - Green for income
  - Red for expenses
  - Blue for discretionary
  - Category-specific colors in charts

## 🔒 Data Privacy

- **All data stored locally** in browser's localStorage
- **No cloud sync** - data never leaves your device
- **Export option** - backup data as JSON anytime
- **Clear delete** - can wipe all data with one click

## 🐛 Troubleshooting

### Data not saving?

- Check if browser allows localStorage
- Clear browser cache and reload

### Charts not displaying?

- Ensure you have some data entered
- Try adding sample income and expenses

### Theme not changing?

- Refresh page after changing theme
- Check browser console for errors

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Performance Tips

- Data calculations happen in real-time
- UI updates are optimized with React.useMemo
- localStorage updates are debounced
- Charts use Recharts for efficient rendering

## 🎓 Learning Resources

This project demonstrates:

- React Hooks (useState, useCallback, useMemo, useEffect)
- TypeScript for type safety
- Component composition and prop drilling
- Custom hooks for data management
- Tailwind CSS for responsive styling
- Data visualization with Recharts
- Browser APIs (localStorage)
- Form handling and validation

## 📈 Future Enhancements

Potential features for future versions:

- Backend API integration
- Multi-currency support
- Budget planning tools
- Recurring transaction templates
- Mobile app (React Native)
- CSV import/export
- Advanced analytics
- Bill reminders/notifications
- Collaborative budgeting
- Investment tracking

## 📝 License

Created for personal use. Feel free to modify and extend!

## 🤝 Support

If you encounter any issues:

1. Check the browser console for error messages
2. Try clearing localStorage and restarting
3. Export data before major changes
4. Test with sample data first

---

**Happy budgeting! 💰**

Start taking control of your finances with smart insights and beautiful visualizations.
