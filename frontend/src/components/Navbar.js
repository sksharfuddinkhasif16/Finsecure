import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold fs-4" to="/dashboard">
          <i className="bi bi-shield-lock-fill me-2"></i>FinSecure
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard">
                <i className="bi bi-speedometer2 me-1"></i>Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/transactions">
                <i className="bi bi-credit-card me-1"></i>Transactions
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/add-transaction">
                <i className="bi bi-plus-circle me-1"></i>Add Transaction
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/credit-score">
                <i className="bi bi-graph-up-arrow me-1"></i>Credit Score
              </Link>
            </li>
          </ul>

          {user && (
            <div className="d-flex align-items-center gap-3">
              <div className="text-white-50 small d-none d-md-block">
                <i className="bi bi-person-circle me-1"></i>
                {user.name}
              </div>
              <div className="badge bg-warning text-dark fw-semibold">
                <i className="bi bi-star-fill me-1"></i>Score: {user.creditScore}
              </div>
              <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                <i className="bi bi-box-arrow-right me-1"></i>Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
