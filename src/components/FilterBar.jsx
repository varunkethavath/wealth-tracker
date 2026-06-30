import { useApp } from '../context/AppContext';
import { Search, Filter } from 'lucide-react';

export default function FilterBar() {
  const { state, dispatch, actionTypes } = useApp();

  const updateFilter = (updates) => {
    dispatch({ type: actionTypes.SET_FILTER, payload: updates });
  };

  return (
    <div className="filter-bar" id="filter-bar">
      {/* Search */}
      <div className="filter-bar__search">
        <Search size={16} className="filter-bar__search-icon" />
        <input
          type="text"
          id="filter-search"
          className="filter-bar__search-input"
          placeholder="Search transactions..."
          value={state.filter.search}
          onChange={(e) => updateFilter({ search: e.target.value })}
        />
      </div>

      <div className="filter-bar__controls">
        {/* Type filter */}
        <div className="filter-bar__group">
          <Filter size={14} />
          <select
            id="filter-type"
            className="filter-bar__select"
            value={state.filter.type}
            onChange={(e) => updateFilter({ type: e.target.value })}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        {/* Date range */}
        <select
          id="filter-date-range"
          className="filter-bar__select"
          value={state.filter.dateRange}
          onChange={(e) => updateFilter({ dateRange: e.target.value })}
        >
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
          <option value="90d">Last 90 Days</option>
          <option value="1y">Last Year</option>
          <option value="all">All Time</option>
        </select>
      </div>
    </div>
  );
}
