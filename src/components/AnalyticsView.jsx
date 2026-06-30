import {
  IncomeExpenseChart,
  NetSavingsChart,
  ExpenseByCategoryChart,
  IncomeByCategoryChart,
} from '../components/Charts';
import FilterBar from '../components/FilterBar';
import StatsCards from '../components/StatsCards';

export default function AnalyticsView() {
  return (
    <div className="view" id="analytics-view">
      <div className="view__header">
        <div>
          <h2 className="view__title">Analytics</h2>
          <p className="view__subtitle">Deep dive into your financial patterns</p>
        </div>
      </div>

      <FilterBar />
      <StatsCards />

      <div className="analytics-grid">
        <IncomeExpenseChart />
        <NetSavingsChart />
        <ExpenseByCategoryChart />
        <IncomeByCategoryChart />
      </div>
    </div>
  );
}
