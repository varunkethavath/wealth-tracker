import { createContext, useContext, useReducer, useEffect } from 'react';
import { loadData, saveData } from '../utils/storage';

const AppContext = createContext(null);

const actionTypes = {
  ADD_TRANSACTION: 'ADD_TRANSACTION',
  DELETE_TRANSACTION: 'DELETE_TRANSACTION',
  EDIT_TRANSACTION: 'EDIT_TRANSACTION',
  SET_FILTER: 'SET_FILTER',
  SET_VIEW: 'SET_VIEW',
  TOGGLE_MODAL: 'TOGGLE_MODAL',
  SET_EDIT_TARGET: 'SET_EDIT_TARGET',
};

function reducer(state, action) {
  switch (action.type) {
    case actionTypes.ADD_TRANSACTION: {
      const newTransaction = {
        ...action.payload,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      return {
        ...state,
        transactions: [newTransaction, ...state.transactions],
      };
    }
    case actionTypes.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case actionTypes.EDIT_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };
    case actionTypes.SET_FILTER:
      return { ...state, filter: { ...state.filter, ...action.payload } };
    case actionTypes.SET_VIEW:
      return { ...state, activeView: action.payload };
    case actionTypes.TOGGLE_MODAL:
      return { ...state, modalOpen: action.payload ?? !state.modalOpen, editTarget: action.payload ? state.editTarget : null };
    case actionTypes.SET_EDIT_TARGET:
      return { ...state, editTarget: action.payload, modalOpen: true };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const stored = loadData();

  const initialState = {
    transactions: stored.transactions || [],
    categories: stored.categories,
    settings: stored.settings,
    filter: { type: 'all', category: '', search: '', dateRange: 'all' },
    activeView: 'dashboard',
    modalOpen: false,
    editTarget: null,
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  // Persist to localStorage whenever transactions change
  useEffect(() => {
    saveData({
      transactions: state.transactions,
      categories: state.categories,
      settings: state.settings,
    });
  }, [state.transactions, state.categories, state.settings]);

  return (
    <AppContext.Provider value={{ state, dispatch, actionTypes }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
