import TransactionList from '../components/TransactionList';
import FilterBar from '../components/FilterBar';
import { useApp } from '../context/AppContext';
import { Plus } from 'lucide-react';

export default function TransactionsView() {
  const { dispatch, actionTypes } = useApp();

  return (
    <div className="view" id="transactions-view">
      <div className="view__header">
        <div>
          <h2 className="view__title">Transactions</h2>
          <p className="view__subtitle">Manage all your income and expenses</p>
        </div>
        <button
          className="btn btn--primary"
          id="add-transaction-txn-view"
          onClick={() => dispatch({ type: actionTypes.TOGGLE_MODAL, payload: true })}
        >
          <Plus size={18} />
          <span>Add Transaction</span>
        </button>
      </div>

      <FilterBar />
      <TransactionList />
    </div>
  );
}
