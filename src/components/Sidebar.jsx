import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  ArrowUpDown,
  PieChart,
  Plus,
  Menu,
  X,
  Wallet,
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowUpDown },
  { id: 'analytics', label: 'Analytics', icon: PieChart },
];

export default function Sidebar() {
  const { state, dispatch, actionTypes } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (viewId) => {
    dispatch({ type: actionTypes.SET_VIEW, payload: viewId });
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="sidebar-mobile-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        id="sidebar-toggle"
        aria-label="Toggle navigation"
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__brand">
          <div className="sidebar__logo">
            <Wallet size={24} />
          </div>
          <div className="sidebar__brand-text">
            <h1 className="sidebar__title">WealthPulse</h1>
            <span className="sidebar__subtitle">Finance Tracker</span>
          </div>
        </div>

        <nav className="sidebar__nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              className={`sidebar__nav-item ${
                state.activeView === item.id ? 'sidebar__nav-item--active' : ''
              }`}
              onClick={() => handleNav(item.id)}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar__footer">
          <button
            className="sidebar__add-btn"
            id="add-transaction-sidebar"
            onClick={() => dispatch({ type: actionTypes.TOGGLE_MODAL, payload: true })}
          >
            <Plus size={20} />
            <span>Add Transaction</span>
          </button>
        </div>
      </aside>
    </>
  );
}
