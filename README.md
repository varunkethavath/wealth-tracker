# 💰 WealthPulse — Personal Wealth Analytics Dashboard & Expense Tracker

A stunning, fully client-side personal finance dashboard built with **React + Vite**. Track income, expenses, and savings with beautiful charts and smart analytics — all data stays in your browser via **LocalStorage**.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)
![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?logo=chartdotjs)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

- **📊 Interactive Dashboard** — At-a-glance stats: total income, expenses, net balance, and savings rate
- **📈 Rich Charts** — Line, Bar, and Doughnut charts powered by Chart.js for income vs. expense trends, category breakdowns, and net savings over time
- **💳 Transaction Management** — Add, edit, delete transactions with category tagging and date selection
- **🔍 Smart Filtering** — Search by description, filter by type (income/expense), and date range (7d, 30d, 90d, 1y)
- **📱 Fully Responsive** — Mobile-first design with collapsible sidebar navigation
- **💾 Offline Persistence** — All data stored in browser LocalStorage, zero backend required
- **🎨 Premium Dark UI** — Sleek dark theme with gradients, micro-animations, and glassmorphism effects
- **🚀 Sample Data** — Pre-loaded with 3 months of realistic sample transactions to explore instantly

---

## 📁 Project Structure

```
personal-wealth-tracker/
├── index.html                  # Entry HTML with Inter font & meta tags
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite configuration
├── public/
│   └── vite.svg                # Favicon
└── src/
    ├── main.jsx                # React DOM entry point
    ├── App.jsx                 # Root component with view routing
    ├── index.css               # Global styles, design system & responsive
    ├── context/
    │   └── AppContext.jsx       # Global state (useReducer + Context API)
    ├── components/
    │   ├── Sidebar.jsx          # Navigation sidebar with mobile menu
    │   ├── StatsCards.jsx       # Summary metric cards
    │   ├── Charts.jsx           # 4 chart components (Line, Bar, 2x Doughnut)
    │   ├── TransactionList.jsx  # Grouped transaction list with actions
    │   ├── TransactionModal.jsx # Add/Edit transaction form modal
    │   ├── FilterBar.jsx        # Search, type, & date range filters
    │   ├── DashboardView.jsx    # Dashboard page layout
    │   ├── TransactionsView.jsx # All transactions page
    │   └── AnalyticsView.jsx    # Full analytics page
    └── utils/
        ├── storage.js           # LocalStorage read/write + sample data
        └── helpers.js           # Formatting, stats, grouping, filtering
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ and **npm** v9+ installed

### Installation

```bash
# 1. Navigate to the project directory
cd personal-wealth-tracker

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be running at **http://localhost:5173** (or the next available port).

### Production Build

```bash
npm run build
```

Output will be in the `dist/` folder, ready for static hosting.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI component framework |
| **Vite 8** | Build tool & dev server |
| **Chart.js + react-chartjs-2** | Data visualization (Line, Bar, Doughnut) |
| **Lucide React** | Premium SVG icon library |
| **LocalStorage API** | Client-side data persistence |
| **Vanilla CSS** | Custom design system with CSS variables |

---

## 📝 Usage

1. **Dashboard** — Overview of your finances with key stats and charts
2. **Transactions** — Full list of all transactions with search and filters
3. **Analytics** — Deep dive with income vs. expense trends, category breakdowns, and net savings
4. Click **"Add Transaction"** to log new income or expenses
5. Hover over any transaction to **edit** or **delete** it
6. Use the **filter bar** to narrow down by type, search term, or date range

> All data is stored locally in your browser. Clearing browser data will reset the app.

---

## 📄 License

MIT License — free for personal and commercial use.
