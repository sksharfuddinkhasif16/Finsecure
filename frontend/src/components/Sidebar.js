import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
    { path: '/add-transaction', icon: 'bi-plus-circle-fill', label: 'Add Transaction' },
    { path: '/transactions', icon: 'bi-table', label: 'Transaction History' },
    { path: '/credit-score', icon: 'bi-graph-up-arrow', label: 'Credit Score' },
  ];

  return (
    <div
      className="d-flex flex-column bg-white shadow-sm"
      style={{ width: '240px', minHeight: 'calc(100vh - 56px)', borderRight: '1px solid #e0e0e0' }}
    >
      <div className="p-3 border-bottom">
        <small className="text-muted text-uppercase fw-semibold" style={{ letterSpacing: '0.08em' }}>
          Navigation
        </small>
      </div>

      <ul className="nav flex-column p-2">
        {navItems.map((item) => (
          <li className="nav-item mb-1" key={item.path}>
            <Link
              to={item.path}
              className={`nav-link rounded d-flex align-items-center gap-2 py-2 px-3 ${
                location.pathname === item.path
                  ? 'active bg-primary text-white fw-semibold'
                  : 'text-secondary'
              }`}
            >
              <i className={`bi ${item.icon} fs-5`}></i>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-auto p-3 border-top">
        <div className="small text-muted text-center">
          <i className="bi bi-shield-check text-success me-1"></i>
          Secured by FinSecure
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
