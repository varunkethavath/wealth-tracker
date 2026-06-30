import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { useApp } from '../context/AppContext';
import { groupByMonth, groupByCategory, getFilteredTransactions } from '../utils/helpers';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

const CHART_COLORS = {
  income: { main: '#10b981', bg: 'rgba(16, 185, 129, 0.15)', border: 'rgba(16, 185, 129, 0.6)' },
  expense: { main: '#f43f5e', bg: 'rgba(244, 63, 94, 0.15)', border: 'rgba(244, 63, 94, 0.6)' },
  net: { main: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.15)', border: 'rgba(139, 92, 246, 0.6)' },
  doughnut: [
    '#8b5cf6', '#06b6d4', '#f59e0b', '#10b981', '#f43f5e',
    '#ec4899', '#6366f1', '#14b8a6', '#f97316', '#84cc16',
    '#a855f7', '#22d3ee',
  ],
};

const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'top',
      labels: {
        color: '#94a3b8',
        font: { family: 'Inter', size: 12, weight: '500' },
        usePointStyle: true,
        pointStyleWidth: 8,
        padding: 16,
      },
    },
    tooltip: {
      backgroundColor: 'rgba(15, 23, 42, 0.95)',
      titleColor: '#e2e8f0',
      bodyColor: '#cbd5e1',
      borderColor: 'rgba(148, 163, 184, 0.2)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 10,
      titleFont: { family: 'Inter', size: 13, weight: '600' },
      bodyFont: { family: 'Inter', size: 12 },
      callbacks: {
        label: (ctx) => ` ₹${ctx.parsed.y?.toLocaleString('en-IN') ?? ctx.parsed?.toLocaleString('en-IN')}`,
      },
    },
  },
  scales: {
    x: {
      grid: { color: 'rgba(148, 163, 184, 0.06)' },
      ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } },
    },
    y: {
      grid: { color: 'rgba(148, 163, 184, 0.06)' },
      ticks: {
        color: '#64748b',
        font: { family: 'Inter', size: 11 },
        callback: (v) => `₹${(v / 1000).toFixed(0)}k`,
      },
    },
  },
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '68%',
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#94a3b8',
        font: { family: 'Inter', size: 11, weight: '500' },
        usePointStyle: true,
        pointStyleWidth: 8,
        padding: 12,
      },
    },
    tooltip: {
      backgroundColor: 'rgba(15, 23, 42, 0.95)',
      titleColor: '#e2e8f0',
      bodyColor: '#cbd5e1',
      borderColor: 'rgba(148, 163, 184, 0.2)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 10,
      callbacks: {
        label: (ctx) => ` ₹${ctx.parsed.toLocaleString('en-IN')}`,
      },
    },
  },
};

export function IncomeExpenseChart() {
  const { state } = useApp();
  const filtered = getFilteredTransactions(state.transactions, { dateRange: state.filter.dateRange });
  const monthly = groupByMonth(filtered);

  const data = {
    labels: monthly.map((m) => m.label),
    datasets: [
      {
        label: 'Income',
        data: monthly.map((m) => m.income),
        borderColor: CHART_COLORS.income.main,
        backgroundColor: CHART_COLORS.income.bg,
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: CHART_COLORS.income.main,
        borderWidth: 2.5,
      },
      {
        label: 'Expenses',
        data: monthly.map((m) => m.expense),
        borderColor: CHART_COLORS.expense.main,
        backgroundColor: CHART_COLORS.expense.bg,
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: CHART_COLORS.expense.main,
        borderWidth: 2.5,
      },
    ],
  };

  return (
    <div className="chart-card" id="chart-income-expense">
      <h3 className="chart-card__title">Income vs Expenses</h3>
      <p className="chart-card__subtitle">Monthly comparison over time</p>
      <div className="chart-card__canvas">
        <Line data={data} options={commonOptions} />
      </div>
    </div>
  );
}

export function NetSavingsChart() {
  const { state } = useApp();
  const filtered = getFilteredTransactions(state.transactions, { dateRange: state.filter.dateRange });
  const monthly = groupByMonth(filtered);

  const data = {
    labels: monthly.map((m) => m.label),
    datasets: [
      {
        label: 'Net Savings',
        data: monthly.map((m) => m.net),
        backgroundColor: monthly.map((m) =>
          m.net >= 0 ? CHART_COLORS.income.border : CHART_COLORS.expense.border
        ),
        borderRadius: 8,
        borderSkipped: false,
        barThickness: 40,
      },
    ],
  };

  return (
    <div className="chart-card" id="chart-net-savings">
      <h3 className="chart-card__title">Net Savings</h3>
      <p className="chart-card__subtitle">Monthly net income after expenses</p>
      <div className="chart-card__canvas">
        <Bar data={data} options={commonOptions} />
      </div>
    </div>
  );
}

export function ExpenseByCategoryChart() {
  const { state } = useApp();
  const filtered = getFilteredTransactions(state.transactions, state.filter);
  const categories = groupByCategory(filtered, 'expense');

  const data = {
    labels: categories.map((c) => c.category),
    datasets: [
      {
        data: categories.map((c) => c.amount),
        backgroundColor: CHART_COLORS.doughnut.slice(0, categories.length),
        borderWidth: 0,
        hoverOffset: 8,
      },
    ],
  };

  return (
    <div className="chart-card" id="chart-expense-category">
      <h3 className="chart-card__title">Expenses by Category</h3>
      <p className="chart-card__subtitle">Where your money goes</p>
      <div className="chart-card__canvas chart-card__canvas--doughnut">
        <Doughnut data={data} options={doughnutOptions} />
      </div>
    </div>
  );
}

export function IncomeByCategoryChart() {
  const { state } = useApp();
  const filtered = getFilteredTransactions(state.transactions, state.filter);
  const categories = groupByCategory(filtered, 'income');

  const data = {
    labels: categories.map((c) => c.category),
    datasets: [
      {
        data: categories.map((c) => c.amount),
        backgroundColor: CHART_COLORS.doughnut.slice(0, categories.length),
        borderWidth: 0,
        hoverOffset: 8,
      },
    ],
  };

  return (
    <div className="chart-card" id="chart-income-category">
      <h3 className="chart-card__title">Income by Source</h3>
      <p className="chart-card__subtitle">Where your money comes from</p>
      <div className="chart-card__canvas chart-card__canvas--doughnut">
        <Doughnut data={data} options={doughnutOptions} />
      </div>
    </div>
  );
}
