# FinTrack – Personal Expense Tracker & Financial Intelligence

FinTrack is a modern, responsive Personal Expense Tracker web application built using **React JS**, **Vite**, **Tailwind CSS**, and **Recharts**. It features a dark navy and purple gradient aesthetic with glassmorphism cards, animations, and real-time client-side analytics.

---

## Key Highlights

- **Aesthetic**: Dark Navy (`#070a13`, `#0b0f19`) & Electric Purple gradient palette with glassmorphism cards, glowing borders, and backdrop-filter blur.
- **Dynamic Visualizations**: Monthly Income vs. Expense bar and area charts, Donut category breakdown with center totals, and cash flow trends powered by **Recharts**.
- **CRUD Operations**: Add, Edit, and Delete transactions with instant reactivity across all dashboard cards and analytics.
- **Confirmation & Feedback**: Custom modal confirmation before deleting transactions and floating toast notifications for every action.
- **Multi-Filter & Search Engine**: Real-time search by description/title, filter by transaction type (Income/Expense), category dropdown, and monthly timeline filter.
- **Category Spending Limits & Budgets**: Set and adjust monthly spending thresholds per category with warning badges (>80%, >100% over-budget alerts).
- **Persistent LocalStorage**: Automatically synchronizes all transactions, selected currency, and budget limits in the browser's LocalStorage.
- **Preloaded Demo Data**: Includes realistic sample transactions spanning recent months for demonstration in final-year college projects and technical interviews.
- **Data Portability**: One-click **Export to CSV** and **JSON Backup Download**.
- **Multi-Currency Support**: Switch on the fly between USD ($), EUR (€), GBP (£), INR (₹), CAD (CA$), AUD (AU$), and JPY (¥).

---

## Project Structure

```
fintrack-project/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx                     # Application root mount
│   ├── App.jsx                      # Active view switcher & layout provider
│   ├── index.css                    # Tailwind directives & glassmorphic styles
│   ├── context/
│   │   ├── FinanceContext.jsx       # Global financial state & LocalStorage engine
│   │   └── ToastContext.jsx         # Floating toast alert manager
│   ├── data/
│   │   ├── categories.js            # Category definitions, icons, colors, & default budgets
│   │   └── initialData.js           # Pre-seeded sample transactions for demo
│   ├── utils/
│   │   ├── calculations.js          # Financial metrics, savings rates, & chart aggregations
│   │   ├── formatters.js            # Currency & date formatting helpers
│   │   └── exportUtils.js           # CSV & JSON export utilities
│   └── components/
│       ├── common/
│       │   ├── Badge.jsx            # Category & transaction type badges
│       │   ├── CategoryIcon.jsx     # Lucide icon mapper
│       │   ├── ConfirmModal.jsx     # Deletion confirmation dialog
│       │   ├── EmptyState.jsx       # Fallback UI for empty filter states
│       │   ├── GlassCard.jsx        # Glassmorphic card container
│       │   └── StatCard.jsx         # KPI summary card with neon glowing borders
│       ├── layout/
│       │   ├── Layout.jsx           # Responsive shell with mobile overlay
│       │   ├── Navbar.jsx           # Top header with currency & month selector
│       │   └── Sidebar.jsx          # Left navigation bar with quick balance preview
│       ├── dashboard/
│       │   ├── DashboardView.jsx    # Unified dashboard overview
│       │   ├── QuickOverview.jsx    # Balance, Income, Expense, & Savings Rate cards
│       │   ├── IncomeExpenseChart.jsx # Recharts bar & area comparison chart
│       │   ├── CategoryBreakdown.jsx  # Recharts donut chart with progress bars
│       │   ├── RecentTransactions.jsx # Recent activity feed
│       │   └── FinancialInsightCard.jsx # AI-style health metrics & 50/30/20 rule tips
│       ├── transactions/
│       │   ├── TransactionList.jsx  # Full transaction table with pagination & sorting
│       │   ├── TransactionItem.jsx  # Transaction row with edit & delete actions
│       │   ├── TransactionFilter.jsx# Multi-facet search and filter bar
│       │   └── TransactionModal.jsx # Add/Edit transaction modal with validation
│       ├── analytics/
│       │   └── AnalyticsView.jsx    # Deep dive cash flow & category concentration
│       ├── budgets/
│       │   └── BudgetManager.jsx    # Category budget limits editor & progress tracker
│       └── settings/
│           └── SettingsView.jsx     # Currency picker, CSV export, & sample data reset
```

---

## Getting Started

### 1. Prerequisites
Ensure **Node.js (v18+)** and **npm** are installed on your machine.

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### 4. Build for Production
```bash
npm run build
```
The optimized production bundle will be generated in the `dist/` directory.

---

## Technologies Used

- **React 18** (Functional components, custom hooks, Context API)
- **Vite 6** (Blazing fast build tool and HMR)
- **Tailwind CSS 3** (Custom utilities, dark theme configuration, glassmorphism)
- **Recharts 2.15** (Responsive SVGs, BarChart, AreaChart, PieChart, Tooltips)
- **Lucide React** (Clean, modern iconography)
- **Canvas-Confetti** (Celebratory milestone animations)
- **HTML5 LocalStorage** (Zero-backend client-side persistence)

