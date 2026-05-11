import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { getTransactions } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CreditScore = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTransactions()
      .then((d) => setTransactions(d.transactions))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const score = user?.creditScore || 750;

  const getScoreCategory = (s) => {
    if (s >= 750) return { label: 'Excellent', color: 'success', icon: 'bi-award-fill', desc: 'Outstanding creditworthiness. Eligible for the best loan rates.' };
    if (s >= 700) return { label: 'Good', color: 'info', icon: 'bi-hand-thumbs-up-fill', desc: 'Good credit standing. Eligible for most financial products.' };
    if (s >= 650) return { label: 'Fair', color: 'warning', icon: 'bi-exclamation-circle-fill', desc: 'Acceptable credit. Some lenders may require higher rates.' };
    return { label: 'Poor', color: 'danger', icon: 'bi-x-circle-fill', desc: 'Poor credit. Focus on reducing fraudulent transactions.' };
  };

  const cat = getScoreCategory(score);
  const progressPct = Math.round(((score - 300) / 600) * 100);

  const safeCount = transactions.filter((t) => t.fraudStatus === 'Safe').length;
  const suspiciousCount = transactions.filter((t) => t.fraudStatus === 'Suspicious').length;
  const fraudCount = transactions.filter((t) => t.fraudStatus === 'Fraud').length;

  return (
    <div className="d-flex flex-column" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Navbar />
      <div className="d-flex flex-grow-1">
        <Sidebar />
        <main className="flex-grow-1 p-4">
          <div className="mb-4">
            <h3 className="fw-bold mb-1">
              <i className="bi bi-graph-up-arrow me-2 text-primary"></i>Credit Score
            </h3>
            <p className="text-muted mb-0">Your credit risk assessment and financial health</p>
          </div>

          <div className="row g-4">
            {/* Main Score Card */}
            <div className="col-12 col-lg-5">
              <div className={`card border-0 shadow-sm rounded-4 border-top border-4 border-${cat.color}`}>
                <div className="card-body text-center py-5">
                  <i className={`bi ${cat.icon} fs-1 text-${cat.color} mb-3`}></i>
                  <h1 className={`display-2 fw-bold text-${cat.color}`}>{score}</h1>
                  <span className={`badge bg-${cat.color} fs-6 px-3 py-2 mb-3`}>{cat.label}</span>
                  <p className="text-muted">{cat.desc}</p>

                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className="d-flex justify-content-between small text-muted mb-1">
                      <span>300 (Poor)</span>
                      <span>900 (Excellent)</span>
                    </div>
                    <div className="progress" style={{ height: '14px', borderRadius: '7px' }}>
                      <div
                        className={`progress-bar bg-${cat.color}`}
                        style={{ width: `${progressPct}%`, borderRadius: '7px' }}
                      ></div>
                    </div>
                    <div className="mt-2 small text-muted">{progressPct}% of maximum score</div>
                  </div>
                </div>
              </div>

              {/* Score Ranges */}
              <div className="card border-0 shadow-sm rounded-4 mt-3">
                <div className="card-header bg-white border-0 py-3">
                  <h6 className="mb-0 fw-bold"><i className="bi bi-bar-chart me-2 text-primary"></i>Score Ranges</h6>
                </div>
                <div className="card-body">
                  {[
                    { label: 'Excellent', range: '750–900', color: 'success', pct: 100 },
                    { label: 'Good', range: '700–749', color: 'info', pct: 75 },
                    { label: 'Fair', range: '650–699', color: 'warning', pct: 50 },
                    { label: 'Poor', range: '300–649', color: 'danger', pct: 25 },
                  ].map((r) => (
                    <div key={r.label} className="mb-3">
                      <div className="d-flex justify-content-between mb-1">
                        <span className={`fw-semibold text-${r.color}`}>{r.label}</span>
                        <span className="text-muted small">{r.range}</span>
                      </div>
                      <div className="progress" style={{ height: '8px' }}>
                        <div className={`progress-bar bg-${r.color}`} style={{ width: `${r.pct}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="col-12 col-lg-7">
              {/* Transaction Impact */}
              <div className="card border-0 shadow-sm rounded-4 mb-3">
                <div className="card-header bg-white border-0 py-3">
                  <h6 className="mb-0 fw-bold"><i className="bi bi-pie-chart me-2 text-primary"></i>Transaction Impact on Score</h6>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-4 text-center">
                      <div className="rounded-3 p-3 bg-success bg-opacity-10">
                        <h3 className="fw-bold text-success mb-0">{safeCount}</h3>
                        <small className="text-success fw-semibold">Safe</small>
                        <div className="small text-muted">+5 each</div>
                      </div>
                    </div>
                    <div className="col-4 text-center">
                      <div className="rounded-3 p-3 bg-warning bg-opacity-10">
                        <h3 className="fw-bold text-warning mb-0">{suspiciousCount}</h3>
                        <small className="text-warning fw-semibold">Suspicious</small>
                        <div className="small text-muted">-10 each</div>
                      </div>
                    </div>
                    <div className="col-4 text-center">
                      <div className="rounded-3 p-3 bg-danger bg-opacity-10">
                        <h3 className="fw-bold text-danger mb-0">{fraudCount}</h3>
                        <small className="text-danger fw-semibold">Fraud</small>
                        <div className="small text-muted">-30 each</div>
                      </div>
                    </div>
                  </div>

                  <div className="alert alert-info mt-3 mb-0 small">
                    <i className="bi bi-lightbulb me-2"></i>
                    <strong>Tip:</strong> Each safe transaction increases your score by <strong>+5 points</strong>.
                    Fraud transactions reduce it by <strong>-30 points</strong>.
                  </div>
                </div>
              </div>

              {/* Credit Score History (Last 10 Transactions) */}
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-header bg-white border-0 py-3">
                  <h6 className="mb-0 fw-bold"><i className="bi bi-clock-history me-2 text-primary"></i>Recent Transaction Impact</h6>
                </div>
                <div className="card-body p-0">
                  {loading ? (
                    <div className="text-center py-4">
                      <div className="spinner-border text-primary spinner-border-sm"></div>
                    </div>
                  ) : transactions.length === 0 ? (
                    <div className="text-center py-4 text-muted">
                      <i className="bi bi-inbox me-2"></i>No transactions yet
                    </div>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-sm table-hover mb-0">
                        <thead className="table-light">
                          <tr>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Score Impact</th>
                            <th>Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {transactions.slice(0, 10).map((tx) => {
                            const impact = tx.fraudStatus === 'Safe' ? '+5' : tx.fraudStatus === 'Suspicious' ? '-10' : '-30';
                            const impactColor = tx.fraudStatus === 'Safe' ? 'text-success' : 'text-danger';
                            return (
                              <tr key={tx._id}>
                                <td>{tx.description}</td>
                                <td>
                                  <span className={`badge bg-${tx.fraudStatus === 'Safe' ? 'success' : tx.fraudStatus === 'Suspicious' ? 'warning text-dark' : 'danger'}`}>
                                    {tx.fraudStatus}
                                  </span>
                                </td>
                                <td className={`fw-bold ${impactColor}`}>{impact} pts</td>
                                <td className="small text-muted">
                                  {new Date(tx.transactionTime).toLocaleDateString('en-IN')}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CreditScore;
