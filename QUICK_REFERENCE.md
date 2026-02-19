# 📖 Budget Dashboard - Quick Reference Guide

## 🎨 UI Layout

```
┌─────────────────────────────────────────────────┐
│  📱 Menu    Welcome Text    Search    🌙 ⚙️ 👤 │
├──────────┬──────────────────────────────────────┤
│          │                                      │
│  SIDEBAR │     MAIN CONTENT AREA               │
│          │                                      │
│ • Overview
│ • Transactions
│ • Expenses
│ • Bills
│ • Goals
│ • Settings
│          │                                      │
│          │                                      │
│          │                                      │
└──────────┴──────────────────────────────────────┘
```

## 🔑 Key Features Cheat Sheet

### Overview Page

- **Total Income Card**: Shows monthly normalized income
- **Total Expenses Card**: Shows monthly normalized expenses
- **Discretionary Income**: Income minus expenses (available to save)
- **Income vs Expenses Chart**: Bar chart comparing trends
- **Category Breakdown**: Pie chart of where money goes
- **Savings Goals**: Progress bars for each goal
- **Smart Insights**: 5 personalized savings suggestions

### Transactions Page

- **Filter Options**: All / Income / Expenses
- **Sort Options**: By Date / By Amount
- **Search**: Find transactions by name
- **Actions**: Edit (pencil) or Delete (trash) for each item

### Expenses Page

- **Category Breakdown**: Money spent in each category
- **Fixed vs Variable**: Compare fixed costs vs flexible spending
- **Highest Spenders**: Top categories by amount
- **All Expenses List**: Complete transaction history

### Bills Page

- **Upcoming Bills**: Next 5 bills due (sorted by date)
- **Total Bills**: Monthly recurring bill amount
- **Urgent Alerts**: Red highlights for bills due within 7 days
- **Bills by Category**: Which categories have most bills

### Goals Page

- **Progress Bars**: Visual progress toward each goal
- **Goal Details**: Current amount / Target amount
- **Overall Progress**: % completion across all goals
- **Actions**: Edit goal amount or delete

### Settings Page

- **Currency**: Set symbol and code ($ USD, € EUR, etc.)
- **Month Start Day**: When your budget month begins (1-28)
- **Savings Threshold**: Target savings % (0-50%)
- **Theme**: Light or Dark mode
- **Export Data**: Download as JSON backup
- **Import Data**: Restore from JSON file
- **Clear All**: Delete all data (irreversible warning)

## 💰 Income Entry

```
Add Income Form Fields:
├── Name: "Primary Job Salary"
├── Amount: 5000
├── Frequency: Monthly ✓
└── Date: 2024-01-15
```

**Frequency Impact on Monthly Calculation:**

- Weekly: × 4.33 = $4,330/month (if $1,000/week)
- Biweekly: × 2.17 = $2,170/month (if $1,000/bi-weekly)
- Monthly: × 1 = $1,000/month
- Annual: ÷ 12 = $833/month (if $10,000/year)
- One-time: $0/month (not recurring)

## 💸 Expense Entry

```
Add Expense Form Fields:
├── Name: "Rent"
├── Category: Housing ✓
├── Amount: 1500
├── Frequency: Monthly ✓
├── Type: Fixed ✓
├── Date: 2024-01-01
└── Notes: "Monthly rent payment" (optional)
```

**Categories Available:**

- 🏠 Housing
- 💡 Utilities
- 🛒 Groceries (Food)
- 🚗 Transportation
- 🍽️ Dining Out
- 🎬 Entertainment
- 🛍️ Shopping
- 📱 Subscriptions
- ⚕️ Healthcare
- 📚 Education
- 🛡️ Insurance
- 💅 Personal Care
- 🔹 Other

**Type Distinction:**

- **Fixed**: Must be paid (rent, insurance)
- **Variable**: Can change (groceries, entertainment)

## 📊 Calculations Explained

### Monthly Income Normalization

```
Income Entry (Weekly, $500)
    ↓
× 4.33 per month (52 weeks ÷ 12 months)
    ↓
= $2,165/month
```

### Discretionary Income

```
Total Monthly Income         $5,000
- Total Monthly Expenses     -$3,200
= Discretionary Income       $1,800
```

This is money available to:

- Save
- Invest
- Use for non-essential spending

### Savings Rate

```
Discretionary Income / Total Income × 100
$1,800 / $5,000 × 100 = 36%
```

Target: 10-20% minimum, 20%+ ideal

## 💡 Smart Insights Algorithm

The app generates 5 suggestions based on:

1. **High Spending Categories**
   - Identifies if category > 30% of budget
   - Suggests 10-20% reduction

2. **Small Repeated Purchases**
   - Finds items < $50 that repeat weekly/biweekly
   - Suggests consolidating or batch shopping

3. **Subscription Audit**
   - Lists all subscription expenses
   - Suggests canceling unused services

4. **Savings Goal Gap**
   - Calculates target discretionary income (20% of income)
   - Shows gap between current and target

5. **Variable Spending Control**
   - If variable > 40% of budget
   - Suggests setting weekly budget limits

## 🎯 Goal Tracking

```
Goal: Emergency Fund
Target: $15,000
Current: $5,230
Progress: 35%

Status Bar: [████████░░░░░░░░░░░]

Monthly Need: ($15,000 - $5,230) ÷ 12 = $816/month
```

## 📱 Mobile Navigation

- **Menu Button** (☰): Toggle sidebar on mobile
- **Sidebar**: Taps close automatically on page change
- **Responsive**: Cards stack vertically on small screens
- **Full Touch**: All buttons sized for touch targets

## 🌓 Dark Mode

- **Auto Theme**: Remembers your choice
- **Button Location**: Moon icon in header
- **Colors**: Adjusted for eye comfort at night
- **Persistence**: Saved to settings

## 💾 Data Backup

### Export Process

```
Settings → Data Management → Download JSON
    ↓
Saves: budget-data-2024-01-15.json
Contains: All income, expenses, goals, settings
```

### Import Process

```
Settings → Data Management → Import JSON File
    ↓
Select file from computer
    ↓
Data restored (replaces current data)
```

## 🔍 Search & Filter

### Transaction Search

- Type name in search box
- Real-time filtering as you type
- Searches across all transaction names

### Filter Options

- **All**: Shows income and expenses
- **Income**: Only income entries
- **Expenses**: Only expense entries

### Sort Options

- **By Date**: Newest first
- **By Amount**: Largest amount first

## ⚙️ Settings Details

### Currency Settings

- **Symbol**: Single character ($, €, £, ¥, etc.)
- **Code**: 3-letter code (USD, EUR, GBP, JPY, etc.)
- Used for formatting amounts throughout app

### Savings Threshold (%)

- Slider from 0-50%
- Used in suggestions to calculate goals
- 20% = trying to save 1 of every 5 dollars

### Month Start Day

- Range: 1-28 (adjusted for shorter months)
- Default: 1st of month
- Affects budget period calculations

## 🎨 Color Coding in Charts

**Income/Expense Chart:**

- 🟢 Green: Income
- 🔴 Red: Expenses
- 🔵 Blue: Discretionary

**Category Pie Chart:**

- Each category has unique color
- Percentage labels show breakdown

**Progress Bars:**

- 🔵 Blue gradient: Regular progress
- 🟢 Green: Completed goals
- Gray background: Remaining target

## 🚨 Important Notes

1. **No Cloud Sync**: Data stored locally only
2. **Browser Dependent**: Different browsers = different data
3. **Cache Clearing**: Clears browser data = might clear app data
4. **Backup Often**: Export JSON regularly
5. **No Passwords**: App isn't password protected (use browser privacy)
6. **Delete Irreversible**: Deleted data can't be recovered (restore from backup)

## 🎯 Tips for Best Results

1. **Be Consistent**: Log transactions regularly
2. **Categorize Well**: Use correct categories for accurate insights
3. **Mark Fixed/Variable**: Helps with budget planning
4. **Set Goals**: Gives targets to work toward
5. **Review Monthly**: Check insights for patterns
6. **Export Quarterly**: Keep backups of data

## 🔗 Quick Navigation

**Most Used Features:**

- Add income/expense: Buttons at top of Overview
- View insights: Overview page, scroll down
- Check goals: Goals page
- Export data: Settings → Data Management
- Change theme: Moon icon in header

## 📋 Typical Monthly Workflow

```
Week 1: Add any new income sources
Week 2: Log all expenses from previous week
Week 3: Review category spending, check insights
Week 4: Evaluate goals, plan next month
End of Month: Export data as backup
```

---

**Pro Tips:**

- ✨ Use the search to find specific transactions quickly
- 📊 Check the charts regularly to spot trends
- 🎯 Set multiple small goals (easier to achieve)
- 💼 Keep notes on expense entries for context
- 📱 Use on mobile to log expenses on-the-go
- 🔄 Export regularly for peace of mind
