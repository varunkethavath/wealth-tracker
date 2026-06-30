import { useApp } from '../context/AppContext';
import { computeStats, getFilteredTransactions } from '../utils/helpers';
import { formatCurrency } from '../utils/helpers';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

export default function StatsCards() {
  const { state } = useApp();
  const filtered = getFilteredTransactions(state.transactions, { dateRange: state.filter.dateRange });
  const stats = computeStats(filtered);

  const cards = [
    {
      id: 'stat-income',
      title: 'Total Income',
      value: formatCurrency(stats.totalIncome, state.settings.currency),
      icon: TrendingUp,
      trend: ArrowUpRight,
      trendLabel: 'earned',
      className: 'stats-card--income',
    },
    {
      id: 'stat-expense',
      title: 'Total Expenses',
      value: formatCurrency(stats.totalExpense, state.settings.currency),
      icon: TrendingDown,
      trend: ArrowDownRight,
      trendLabel: 'spent',
      className: 'stats-card--expense',
    },
    {
      id: 'stat-balance',
      title: 'Net Balance',
      value: `${stats.netBalance >= 0 ? '+' : '-'}${formatCurrency(stats.netBalance, state.settings.currency)}`,
      icon: Wallet,
      trend: stats.netBalance >= 0 ? ArrowUpRight : ArrowDownRight,
      trendLabel: stats.netBalance >= 0 ? 'surplus' : 'deficit',
      className: stats.netBalance >= 0 ? 'stats-card--balance-pos' : 'stats-card--balance-neg',
    },
    {
      id: 'stat-savings',
      title: 'Savings Rate',
      value: `${stats.savingsRate}%`,
      icon: PiggyBank,
      trend: Number(stats.savingsRate) >= 20 ? ArrowUpRight : ArrowDownRight,
      trendLabel: Number(stats.savingsRate) >= 20 ? 'healthy' : 'low',
      className: Number(stats.savingsRate) >= 20 ? 'stats-card--savings-good' : 'stats-card--savings-low',
    },
  ];

  return (
    <div className="stats-grid">
      {cards.map((card) => (
        <div key={card.id} id={card.id} className={`stats-card ${card.className}`}>
          <div className="stats-card__header">
            <span className="stats-card__title">{card.title}</span>
            <div className="stats-card__icon">
              <card.icon size={20} />
            </div>
          </div>
          <div className="stats-card__value">{card.value}</div>
          <div className="stats-card__trend">
            <card.trend size={14} />
            <span>{card.trendLabel}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
