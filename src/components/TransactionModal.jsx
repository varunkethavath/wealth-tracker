import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X } from 'lucide-react';

export default function TransactionModal() {
  const { state, dispatch, actionTypes } = useApp();
  const isEditing = !!state.editTarget;

  const [form, setForm] = useState({
    type: 'expense',
    description: '',
    category: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (state.editTarget) {
      setForm({
        type: state.editTarget.type,
        description: state.editTarget.description,
        category: state.editTarget.category,
        amount: String(state.editTarget.amount),
        date: state.editTarget.date,
      });
    } else {
      setForm({
        type: 'expense',
        description: '',
        category: '',
        amount: '',
        date: new Date().toISOString().split('T')[0],
      });
    }
    setErrors({});
  }, [state.editTarget, state.modalOpen]);

  if (!state.modalOpen) return null;

  const categories = state.categories[form.type] || [];

  const validate = () => {
    const errs = {};
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.category) errs.category = 'Select a category';
    if (!form.amount || Number(form.amount) <= 0) errs.amount = 'Enter a valid amount';
    if (!form.date) errs.date = 'Select a date';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      type: form.type,
      description: form.description.trim(),
      category: form.category,
      amount: Math.round(Number(form.amount)),
      date: form.date,
    };

    if (isEditing) {
      dispatch({
        type: actionTypes.EDIT_TRANSACTION,
        payload: { ...payload, id: state.editTarget.id },
      });
    } else {
      dispatch({ type: actionTypes.ADD_TRANSACTION, payload });
    }

    dispatch({ type: actionTypes.TOGGLE_MODAL, payload: false });
  };

  const handleClose = () => {
    dispatch({ type: actionTypes.TOGGLE_MODAL, payload: false });
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} id="transaction-modal">
        <div className="modal__header">
          <h2 className="modal__title">
            {isEditing ? 'Edit Transaction' : 'New Transaction'}
          </h2>
          <button className="modal__close" onClick={handleClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <form className="modal__form" onSubmit={handleSubmit}>
          {/* Type Toggle */}
          <div className="form-group">
            <label className="form-label">Type</label>
            <div className="type-toggle">
              <button
                type="button"
                className={`type-toggle__btn ${form.type === 'income' ? 'type-toggle__btn--active-income' : ''}`}
                onClick={() => setForm({ ...form, type: 'income', category: '' })}
              >
                Income
              </button>
              <button
                type="button"
                className={`type-toggle__btn ${form.type === 'expense' ? 'type-toggle__btn--active-expense' : ''}`}
                onClick={() => setForm({ ...form, type: 'expense', category: '' })}
              >
                Expense
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label" htmlFor="txn-description">Description</label>
            <input
              type="text"
              id="txn-description"
              className={`form-input ${errors.description ? 'form-input--error' : ''}`}
              placeholder="e.g., Grocery shopping"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          {/* Category */}
          <div className="form-group">
            <label className="form-label" htmlFor="txn-category">Category</label>
            <select
              id="txn-category"
              className={`form-input form-select ${errors.category ? 'form-input--error' : ''}`}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {errors.category && <span className="form-error">{errors.category}</span>}
          </div>

          {/* Amount & Date row */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="txn-amount">Amount (₹)</label>
              <input
                type="number"
                id="txn-amount"
                className={`form-input ${errors.amount ? 'form-input--error' : ''}`}
                placeholder="0"
                min="1"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
              />
              {errors.amount && <span className="form-error">{errors.amount}</span>}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="txn-date">Date</label>
              <input
                type="date"
                id="txn-date"
                className={`form-input ${errors.date ? 'form-input--error' : ''}`}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
              {errors.date && <span className="form-error">{errors.date}</span>}
            </div>
          </div>

          <button type="submit" className="form-submit" id="txn-submit">
            {isEditing ? 'Save Changes' : 'Add Transaction'}
          </button>
        </form>
      </div>
    </div>
  );
}
