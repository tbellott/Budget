# 🚀 Budget Dashboard - Complete Setup Guide

## Step 1: Prerequisites

Make sure you have the following installed on your machine:

### Node.js & npm

- **Required**: Node.js 16 or higher
- **Download**: https://nodejs.org/
- **Verify installation**:
  ```bash
  node --version    # Should show v16.0.0 or higher
  npm --version     # Should show 7.0.0 or higher
  ```

## Step 2: Navigate to Project Directory

Open terminal/command prompt and navigate to the Budget Dashboard folder:

```bash
# On Windows
cd "C:\Users\Tristan\OneDrive - Utah Valley University\Desktop\Coding Projects\Budget"

# On macOS/Linux
cd "path/to/Budget"
```

## Step 3: Install Dependencies

Run one of the setup scripts or use npm directly:

### Option A: Automated Setup (Recommended)

**On Windows:**

```bash
setup.bat
```

**On macOS/Linux:**

```bash
bash setup.sh
```

### Option B: Manual Setup

```bash
npm install
```

This will install all required packages:

- React 18
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React
- Vite

**Expected output**: Should see `added XXX packages` with no errors

## Step 4: Start Development Server

```bash
npm run dev
```

**Expected output**:

```
VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:3000/
➜  Press q to quit
```

The app will automatically open in your default browser at `http://localhost:3000`

## Step 5: Access the App

Once running, you'll see:

- 💰 Budget Dashboard header
- Left sidebar with navigation
- Sample data pre-loaded (you can clear and add your own)

## 🎯 First Steps in the App

### 1. Explore Dashboard

- Go to **Overview** tab to see summary cards and charts
- See pre-loaded sample data demonstrating all features

### 2. Add Your Own Data

- Click **Add Income** to enter your income sources
- Click **Add Expense** to track your spending
- Click **Add Goal** to set savings targets

### 3. View Different Sections

- **Transactions**: See all income/expense entries with filtering
- **Expenses**: Detailed category breakdown
- **Bills**: Track recurring fixed expenses
- **Goals**: Monitor savings progress
- **Settings**: Customize currency, theme, export/import data

### 4. Play with Features

- Toggle dark mode (moon icon in header)
- Search transactions
- Filter by All/Income/Expenses
- View charts and insights
- Check smart suggestions

## 🔄 Building for Production

When you're ready to deploy:

```bash
npm run build
```

This creates an optimized build in the `dist/` folder that you can:

- Deploy to Netlify, Vercel, GitHub Pages
- Host on any static hosting service
- Run with `npm run preview` to test locally

## 🐛 Common Issues & Solutions

### Issue: "command not found: npm"

**Solution**: Node.js/npm not installed or not in PATH

- Reinstall Node.js from https://nodejs.org/
- Restart terminal after installation
- Verify with `npm --version`

### Issue: "Port 3000 already in use"

**Solution**: Another app is using the port

```bash
# Change the port in vite.config.ts or use:
npm run dev -- --port 3001
```

### Issue: "Dependencies installation fails"

**Solution**: Clear npm cache and retry

```bash
npm cache clean --force
npm install
```

### Issue: "Dark mode doesn't persist"

**Solution**: This is expected - it resets on page refresh (can be added to localStorage)

### Issue: Styles are broken/not loading

**Solution**: Clear browser cache

- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Or clear browser cache entirely

## 📁 Project File Structure

```
Budget/
├── src/
│   ├── components/       # Reusable React components
│   ├── pages/           # Page components (Overview, Transactions, etc.)
│   ├── hooks.ts         # Custom React hooks
│   ├── types.ts         # TypeScript definitions
│   ├── utils.ts         # Calculation and helper functions
│   ├── seedData.ts      # Sample data
│   ├── index.css        # Global styles
│   ├── App.tsx          # Main app component
│   └── main.tsx         # React entry point
├── index.html           # HTML template
├── package.json         # Dependencies & scripts
├── tsconfig.json        # TypeScript config
├── tailwind.config.js   # Tailwind CSS config
├── vite.config.ts       # Vite config
├── README.md            # Feature documentation
└── SETUP_GUIDE.md       # This file
```

## 💾 Data Management

### Where is my data stored?

- **Local Storage**: Browser stores data at `budget_incomes`, `budget_expenses`, `budget_goals`, `budget_settings`
- **Persists**: Data stays even after closing the browser
- **Private**: Data never leaves your computer

### Backing up data

```bash
Settings → Data Management → Download JSON
```

### Restoring data

```bash
Settings → Data Management → Import JSON File
```

## 🧪 Testing the App

### Quick Testing Checklist

- [ ] Sample data loads on first launch
- [ ] Can add new income entry
- [ ] Can add new expense entry
- [ ] Charts display correctly
- [ ] Dark mode toggle works
- [ ] Sidebar navigation works on mobile
- [ ] Can filter transactions
- [ ] Can delete an entry
- [ ] Settings save properly
- [ ] Data exports as JSON

## 🚀 Deployment Options

### Netlify (Easiest)

1. Build the project: `npm run build`
2. Connect GitHub repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Vercel

1. Push to GitHub
2. Import project in Vercel
3. It auto-detects Vite configuration

### GitHub Pages

```bash
npm run build
# Contents of dist/ folder go to your gh-pages branch
```

## 📞 Support / Help

If you encounter issues:

1. **Check terminal output** for error messages
2. **Clear cache** (Ctrl+Shift+Delete in browser)
3. **Try different browser** to isolate issues
4. **Check Node.js version** (`node --version`)
5. **Reinstall dependencies** (`npm install`)

## ✨ Tips & Tricks

- **Keyboard shortcuts**: Tab to navigate, Enter to submit forms
- **Mobile friendly**: Try responsiveness by resizing browser
- **Seed data**: Can edit `src/seedData.ts` to customize sample data
- **Customize colors**: Edit `tailwind.config.js` for your color scheme
- **Add more categories**: Modify `types.ts` to add expense categories

## 🎉 You're All Set!

Your Budget Dashboard is now ready to use. Start tracking your finances and getting smarter about your money!

**Happy budgeting!** 💰

---

**Next Steps:**

1. Explore the dashboard
2. Delete sample data if you prefer
3. Enter your actual income and expenses
4. Set savings goals
5. Check insights and suggestions
6. Review categories and spending patterns
7. Export your data for backup

**Questions?** Check the README.md for feature documentation.
