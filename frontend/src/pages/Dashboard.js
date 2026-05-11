import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { getStats, getTransactions } from '../services/api';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentTx, setRecentTx] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, txData] = await Promise.all([getStats(), getTransactions()]);
        setStats(statsData.stats);
        setRecentTx(txData.transactions.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getCreditScoreColor = (score) => {
    if (score >= 750) return 'success';
    if (score >= 650) return 'warning';
    return 'danger';
  };

  const getCreditScoreLabel = (score) => {
    if (score >= 750) return 'Excellent';
    if (score >= 700) return 'Good';
    if (score >= 650) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="d-flex flex-column" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Navbar />
      <div className="d-flex flex-grow-1">
        <Sidebar />
        <main className="flex-grow-1 p-4">
          {/* Welcome */}
          <div className="mb-4">
            <h3 className="fw-bold mb-1">
              <i className="bi bi-speedometer2 me-2 text-primary"></i>
              Welcome back, {user?.name?.split(' ')[0]}! 👋
            </h3>
            <p className="text-muted mb-0">Here's your financial security overview</p>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
              <p className="mt-2 text-muted">Loading dashboard...</p>
            </div>
          ) : (
            <>
              {/* Summary Cards */}
              <div className="row g-3 mb-4">
                {/* Credit Score */}
                <div className="col-12 col-sm-6 col-xl-3">
                  <div className={`card border-0 shadow-sm h-100 border-start border-4 border-${getCreditScoreColor(user?.creditScore)}`}>
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <small className="text-muted text-uppercase fw-semibold">Credit Score</small>
                          <h2 className={`fw-bold text-${getCreditScoreColor(user?.creditScore)} mb-0`}>
                            {user?.creditScore}
                          </h2>
                          <span className={`badge bg-${getCreditScoreColor(user?.creditScore)} mt-1`}>
                            {getCreditScoreLabel(user?.creditScore)}
                          </span>
                        </div>
                        <div className={`rounded-3 p-2 bg-${getCreditScoreColor(user?.creditScore)} bg-opacity-10`}>
                          <i className={`bi bi-graph-up-arrow fs-3 text-${getCreditScoreColor(user?.creditScore)}`}></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Total Transactions */}
                <div className="col-12 col-sm-6 col-xl-3">
                  <div className="card border-0 shadow-sm h-100 border-start border-4 border-primary">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <small className="text-muted text-uppercase fw-semibold">Total Transactions</small>
                          <h2 className="fw-bold text-primary mb-0">{stats?.total || 0}</h2>
                          <small className="text-muted">All time</small>
                        </div>
                        <div className="rounded-3 p-2 bg-primary bg-opacity-10">
                          <i className="bi bi-credit-card fs-3 text-primary"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Fraud */}
                <div className="col-12 col-sm-6 col-xl-3">
                  <div className="card border-0 shadow-sm h-100 border-start border-4 border-danger">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <small className="text-muted text-uppercase fw-semibold">Fraud Detected</small>
                          <h2 className="fw-bold text-danger mb-0">{stats?.fraudCount || 0}</h2>
                          <small className="text-muted">Blocked transactions</small>
                        </div>
                        <div className="rounded-3 p-2 bg-danger bg-opacity-10">
                          <i className="bi bi-shield-x fs-3 text-danger"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Safe */}
                <div className="col-12 col-sm-6 col-xl-3">
                  <div className="card border-0 shadow-sm h-100 border-start border-4 border-success">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <small className="text-muted text-uppercase fw-semibold">Safe Transactions</small>
                          <h2 className="fw-bold text-success mb-0">{stats?.safeCount || 0}</h2>
                          <small className="text-muted">Verified & secure</small>
                        </div>
                        <div className="rounded-3 p-2 bg-success bg-opacity-10">
                          <i className="bi bi-shield-check fs-3 text-success"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Transactions + User Info */}
              <div className="row g-3">
                {/* Recent Transactions */}
                <div className="col-12 col-lg-8">
                  <div className="card border-0 shadow-sm">
                    <div className="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
                      <h6 className="mb-0 fw-bold">
                        <i className="bi bi-clock-history me-2 text-primary"></i>Recent Transactions
                      </h6>
                      <Link to="/transactions" className="btn btn-sm btn-outline-primary">
                        View All
                      </Link>
                    </div>
                    <div className="card-body p-0">
                      {recentTx.length === 0 ? (
                        <div className="text-center py-5">
                          <i className="bi bi-inbox fs-1 text-muted"></i>
                          <p className="text-muted mt-2">No transactions yet</p>
                          <Link to="/add-transaction" className="btn btn-primary btn-sm">
                            <i className="bi bi-plus-circle me-1"></i>Add First Transaction
                          </Link>
                        </div>
                      ) : (
                        <div className="table-responsive">
                          <table className="table table-hover mb-0">
                            <thead className="table-light">
                              <tr>
                                <th>Description</th>
                                <th>Amount</th>
                                <th>Location</th>
                                <th>Status</th>
                                <th>Date</th>
                              </tr>
                            </thead>
                            <tbody>
                              {recentTx.map((tx) => (
                                <tr key={tx._id}>
                                  <td className="fw-semibold">{tx.description}</td>
                                  <td>₹{tx.amount.toLocaleString()}</td>
                                  <td><i className="bi bi-geo-alt me-1 text-muted"></i>{tx.location}</td>
                                  <td><StatusBadge status={tx.fraudStatus} /></td>
                                  <td className="text-muted small">
                                    {new Date(tx.transactionTime).toLocaleDateString('en-IN')}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* User Info Card */}
                <div className="col-12 col-lg-4">
                  <div className="card border-0 shadow-sm h-100">
                    <div className="card-header bg-primary text-white border-0 py-3">
                      <h6 className="mb-0 fw-bold">
                        <i className="bi bi-person-circle me-2"></i>Account Info
                      </h6>
                    </div>
                    <div className="card-body">
                      <ul className="list-group list-group-flush">
                        <li className="list-group-item d-flex justify-content-between px-0">
                          <span className="text-muted"><i className="bi bi-person me-2"></i>Name</span>
                          <strong>{user?.name}</strong>
                        </li>
                        <li className="list-group-item d-flex justify-content-between px-0">
                          <span className="text-muted"><i className="bi bi-envelope me-2"></i>Email</span>
                          <strong className="small">{user?.email}</strong>
                        </li>
                        <li className="list-group-item d-flex justify-content-between px-0">
                          <span className="text-muted"><i className="bi bi-geo-alt me-2"></i>Home City</span>
                          <strong>{user?.homeLocation}</strong>
                        </li>
                        <li className="list-group-item d-flex justify-content-between px-0">
                          <span className="text-muted"><i className="bi bi-laptop me-2"></i>Device</span>
                          <strong>{user?.registeredDevice}</strong>
                        </li>
                        <li className="list-group-item d-flex justify-content-between px-0">
                          <span className="text-muted"><i className="bi bi-cash me-2"></i>Total Spent</span>
                          <strong>₹{(stats?.totalAmount || 0).toLocaleString()}</strong>
                        </li>
                      </ul>

                      <div className="mt-3">
                        <Link to="/add-transaction" className="btn btn-primary w-100">
                          <i className="bi bi-plus-circle me-2"></i>New Transaction
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
