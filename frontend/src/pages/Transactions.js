import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import StatusBadge from '../components/StatusBadge';
import { getTransactions } from '../services/api';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    getTransactions()
      .then((data) => {
        setTransactions(data.transactions);
        setFiltered(data.transactions);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = transactions;
    if (filterStatus !== 'All') {
      result = result.filter((t) => t.fraudStatus === filterStatus);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.location.toLowerCase().includes(q) ||
          t.device.toLowerCase().includes(q)
      );
    }
    setFiltered(result);
  }, [search, filterStatus, transactions]);

  const toggleExpand = (id) => setExpanded(expanded === id ? null : id);

  return (
    <div className="d-flex flex-column" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Navbar />
      <div className="d-flex flex-grow-1">
        <Sidebar />
        <main className="flex-grow-1 p-4">
          <div className="mb-4">
            <h3 className="fw-bold mb-1">
              <i className="bi bi-table me-2 text-primary"></i>Transaction History
            </h3>
            <p className="text-muted mb-0">View and analyze all your transactions</p>
          </div>

          {/* Filters */}
          <div className="card border-0 shadow-sm mb-4 rounded-3">
            <div className="card-body">
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <div className="input-group">
                    <span className="input-group-text"><i className="bi bi-search"></i></span>
                    <input
                      id="tx-search"
                      type="text"
                      className="form-control"
                      placeholder="Search by description, location, or device..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="input-group">
                    <span className="input-group-text"><i className="bi bi-funnel"></i></span>
                    <select
                      id="tx-filter"
                      className="form-select"
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                    >
                      <option value="All">All Statuses</option>
                      <option value="Safe">Safe</option>
                      <option value="Suspicious">Suspicious</option>
                      <option value="Fraud">Fraud</option>
                    </select>
                  </div>
                </div>
                <div className="col-12 col-md-2">
                  <span className="btn btn-outline-secondary w-100 disabled">
                    {filtered.length} results
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="card border-0 shadow-sm rounded-3">
            <div className="card-body p-0">
              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status"></div>
                  <p className="mt-2 text-muted">Loading transactions...</p>
                </div>
              ) : filtered.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-inbox fs-1 text-muted"></i>
                  <p className="text-muted mt-2">No transactions found</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-dark">
                      <tr>
                        <th>#</th>
                        <th>Description</th>
                        <th>Amount</th>
                        <th>Location</th>
                        <th>Device</th>
                        <th>Date & Time</th>
                        <th>Score</th>
                        <th>Status</th>
                        <th>Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((tx, idx) => (
                        <React.Fragment key={tx._id}>
                          <tr>
                            <td className="text-muted small">{idx + 1}</td>
                            <td className="fw-semibold">{tx.description}</td>
                            <td className="fw-bold text-primary">₹{tx.amount.toLocaleString()}</td>
                            <td><i className="bi bi-geo-alt me-1 text-muted"></i>{tx.location}</td>
                            <td><i className="bi bi-laptop me-1 text-muted"></i>{tx.device}</td>
                            <td className="small text-muted">
                              {new Date(tx.transactionTime).toLocaleString('en-IN', {
                                dateStyle: 'medium',
                                timeStyle: 'short',
                              })}
                            </td>
                            <td>
                              <span className={`badge bg-${tx.fraudScore >= 70 ? 'danger' : tx.fraudScore >= 40 ? 'warning text-dark' : 'success'}`}>
                                {tx.fraudScore}
                              </span>
                            </td>
                            <td><StatusBadge status={tx.fraudStatus} /></td>
                            <td>
                              <button
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => toggleExpand(tx._id)}
                                title="View fraud reasons"
                              >
                                <i className={`bi bi-chevron-${expanded === tx._id ? 'up' : 'down'}`}></i>
                              </button>
                            </td>
                          </tr>
                          {expanded === tx._id && (
                            <tr>
                              <td colSpan="9" className="bg-light">
                                <div className="p-2">
                                  <strong className="small">Fraud Analysis Reasons:</strong>
                                  {tx.fraudReasons && tx.fraudReasons.length > 0 ? (
                                    <ul className="mb-0 mt-1 small">
                                      {tx.fraudReasons.map((r, i) => (
                                        <li key={i} className="text-danger">{r}</li>
                                      ))}
                                    </ul>
                                  ) : (
                                    <p className="mb-0 mt-1 small text-success">
                                      <i className="bi bi-check-circle me-1"></i>No suspicious activity detected.
                                    </p>
                                  )}
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Transactions;
