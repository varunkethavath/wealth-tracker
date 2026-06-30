import { useApp } from '../context/AppContext';
import { getFilteredTransactions, formatCurrency, formatDate, getRelativeTime } from '../utils/helpers';
import { Trash2, Edit3, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function TransactionList({ limit }) {
  const { state, dispatch, actionTypes } = useApp();
  const filtered = getFilteredTransactions(state.transactions, state.filter);
  const display = limit ? filtered.slice(0, limit) : filtered;

  const handleDelete = (id) => {
    dispatch({ type: actionTypes.DELETE_TRANSACTION, payload: id });
  };

  const handleEdit = (transaction) => {
    dispatch({ type: actionTypes.SET_EDIT_TARGET, payload: transaction });
  };

  if (display.length === 0) {
    return (
      <div className="transactions-empty">
        <p>No transactions found</p>
        <span>Add your first transaction to get started!</span>
      </div>
    );
  }

  // Group by date
  const grouped = {};
  display.forEach((t) => {
    const key = t.date;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(t);
  });

  return (
    <div className="transaction-list" id="transaction-list">
      {Object.entries(grouped).map(([date, items]) => (
        <div key={date} className="transaction-group">
          <div className="transaction-group__header">
            <span className="transaction-group__date">{formatDate(date)}</span>
            <span className="transaction-group__relative">{getRelativeTime(date)}</span>
          </div>
          {items.map((t) => (
            <div
              key={t.id}
              className={`transaction-item transaction-item--${t.type}`}
              id={`txn-${t.id}`}
            >
              <div className="transaction-item__icon">
                {t.type === 'income' ? (
                  <ArrowUpRight size={18} />
                ) : (
                  <ArrowDownRight size={18} />
                )}
              </div>
              <div className="transaction-item__details">
                <span className="transaction-item__desc">{t.description}</span>
                <span className="transaction-item__category">{t.category}</span>
              </div>
              <div className="transaction-item__right">
                <span className={`transaction-item__amount transaction-item__amount--${t.type}`}>
                  {t.type === 'income' ? '+' : '-'}
                  {formatCurrency(t.amount, state.settings.currency)}
                </span>
                <div className="transaction-item__actions">
                  <button
                    className="transaction-item__action"
                    onClick={() => handleEdit(t)}
                    aria-label="Edit transaction"
                  >
                    <Edit3 size={14} />
                  </button>
                  <button
                    className="transaction-item__action transaction-item__action--delete"
                    onClick={() => handleDelete(t.id)}
                    aria-label="Delete transaction"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
