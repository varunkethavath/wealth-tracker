import StatsCards from '../components/StatsCards';
import { IncomeExpenseChart, ExpenseByCategoryChart } from '../components/Charts';
import TransactionList from '../components/TransactionList';
import FilterBar from '../components/FilterBar';
import { useApp } from '../context/AppContext';
import { Plus } from 'lucide-react';

export default function DashboardView() {
  const { dispatch, actionTypes } = useApp();

  return (
    <div className="view" id="dashboard-view">
      <div className="view__header">
        <div>
          <h2 className="view__title">Dashboard</h2>
          <p className="view__subtitle">Your financial overview at a glance</p>
        </div>
        <button
          className="btn btn--primary"
          id="add-transaction-header"
          onClick={() => dispatch({ type: actionTypes.TOGGLE_MODAL, payload: true })}
        >
          <Plus size={18} />
          <span>Add Transaction</span>
        </button>
      </div>

      <FilterBar />
      <StatsCards />

      <div className="dashboard-charts">
        <IncomeExpenseChart />
        <ExpenseByCategoryChart />
      </div>

      <div className="dashboard-recent">
        <div className="section-header">
          <h3 className="section-title">Recent Transactions</h3>
          <button
            className="section-link"
            onClick={() => dispatch({ type: actionTypes.SET_VIEW, payload: 'transactions' })}
          >
            View All →
          </button>
        </div>
        <TransactionList limit={8} />
      </div>
    </div>
  );
}
