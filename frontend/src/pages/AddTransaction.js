import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import FraudAlert from '../components/FraudAlert';
import { addTransaction } from '../services/api';
import { useAuth } from '../context/AuthContext';

const AddTransaction = () => {
  const { user, updateUser } = useAuth();
  const [validated, setValidated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fraudResult, setFraudResult] = useState(null);
  const [showAlert, setShowAlert] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState({
    amount: '',
    description: '',
    location: '',
    device: 'Desktop',
    transactionTime: new Date().toISOString().slice(0, 16),
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setShowAlert(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;

    if (!formEl.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    if (parseFloat(form.amount) <= 0) {
      setError('Amount must be a positive number greater than 0.');
      setValidated(true);
      return;
    }

    setValidated(true);
    setLoading(true);
    setError('');
    setSuccess('');
    setShowAlert(false);

    try {
      const data = await addTransaction({
        ...form,
        amount: parseFloat(form.amount),
      });

      if (data.success) {
        setFraudResult(data.fraudResult);
        setShowAlert(true);
        setSuccess('Transaction recorded successfully!');
        // Update credit score in context
        updateUser({ ...user, creditScore: data.creditScore });
        // Reset form
        setForm({
          amount: '',
          description: '',
          location: '',
          device: 'Desktop',
          transactionTime: new Date().toISOString().slice(0, 16),
        });
        setValidated(false);
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.msg ||
        'Failed to add transaction.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex flex-column" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Navbar />
      <div className="d-flex flex-grow-1">
        <Sidebar />
        <main className="flex-grow-1 p-4">
          <div className="mb-4">
            <h3 className="fw-bold mb-1">
              <i className="bi bi-plus-circle-fill me-2 text-primary"></i>Add Transaction
            </h3>
            <p className="text-muted mb-0">Submit a new transaction for fraud analysis</p>
          </div>

          <div className="row g-4">
            {/* Form */}
            <div className="col-12 col-lg-7">
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-header bg-white border-0 py-3">
                  <h6 className="mb-0 fw-bold">
                    <i className="bi bi-pencil-square me-2 text-primary"></i>Transaction Details
                  </h6>
                </div>
                <div className="card-body p-4">
                  {error && (
                    <div className="alert alert-danger d-flex align-items-center" role="alert">
                      <i className="bi bi-exclamation-triangle-fill me-2"></i>
                      {error}
                    </div>
                  )}
                  {success && (
                    <div className="alert alert-success d-flex align-items-center" role="alert">
                      <i className="bi bi-check-circle-fill me-2"></i>
                      {success}
                    </div>
                  )}

                  <form noValidate className={validated ? 'was-validated' : ''} onSubmit={handleSubmit}>
                    {/* Amount */}
                    <div className="mb-3">
                      <label htmlFor="tx-amount" className="form-label fw-semibold">
                        Amount (₹) <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <span className="input-group-text">₹</span>
                        <input
                          id="tx-amount"
                          type="number"
                          name="amount"
                          className="form-control"
                          placeholder="e.g. 5000"
                          value={form.amount}
                          onChange={handleChange}
                          required
                          min="1"
                          step="0.01"
                        />
                        <div className="invalid-feedback">Please enter a valid amount greater than 0.</div>
                      </div>
                      {parseFloat(form.amount) > 50000 && (
                        <div className="form-text text-warning fw-semibold">
                          <i className="bi bi-exclamation-triangle me-1"></i>
                          High-value transaction — will trigger fraud check
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    <div className="mb-3">
                      <label htmlFor="tx-desc" className="form-label fw-semibold">
                        Description <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <span className="input-group-text"><i className="bi bi-tag"></i></span>
                        <input
                          id="tx-desc"
                          type="text"
                          name="description"
                          className="form-control"
                          placeholder="e.g. Online Shopping"
                          value={form.description}
                          onChange={handleChange}
                          required
                          minLength={3}
                        />
                        <div className="invalid-feedback">Description must be at least 3 characters.</div>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="mb-3">
                      <label htmlFor="tx-location" className="form-label fw-semibold">
                        Transaction Location <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <span className="input-group-text"><i className="bi bi-geo-alt"></i></span>
                        <input
                          id="tx-location"
                          type="text"
                          name="location"
                          className="form-control"
                          placeholder="e.g. Delhi"
                          value={form.location}
                          onChange={handleChange}
                          required
                        />
                        <div className="invalid-feedback">Please enter transaction location.</div>
                      </div>
                      <div className="form-text text-muted">
                        Your home city: <strong>{user?.homeLocation}</strong>
                      </div>
                    </div>

                    {/* Device */}
                    <div className="mb-3">
                      <label htmlFor="tx-device" className="form-label fw-semibold">
                        Device Used <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <span className="input-group-text"><i className="bi bi-laptop"></i></span>
                        <select
                          id="tx-device"
                          name="device"
                          className="form-select"
                          value={form.device}
                          onChange={handleChange}
                          required
                        >
                          <option value="Desktop">Desktop</option>
                          <option value="Mobile">Mobile</option>
                          <option value="Tablet">Tablet</option>
                          <option value="Unknown">Unknown</option>
                        </select>
                        <div className="invalid-feedback">Please select a device.</div>
                      </div>
                      <div className="form-text text-muted">
                        Registered device: <strong>{user?.registeredDevice}</strong>
                      </div>
                    </div>

                    {/* Transaction Time */}
                    <div className="mb-4">
                      <label htmlFor="tx-time" className="form-label fw-semibold">
                        Transaction Date & Time <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <span className="input-group-text"><i className="bi bi-clock"></i></span>
                        <input
                          id="tx-time"
                          type="datetime-local"
                          name="transactionTime"
                          className="form-control"
                          value={form.transactionTime}
                          onChange={handleChange}
                          required
                        />
                        <div className="invalid-feedback">Please select a date and time.</div>
                      </div>
                    </div>

                    <button
                      id="tx-submit"
                      type="submit"
                      className="btn btn-primary w-100 py-2 fw-semibold"
                      disabled={loading}
                    >
                      {loading ? (
                        <><span className="spinner-border spinner-border-sm me-2" role="status"></span>Analyzing...</>
                      ) : (
                        <><i className="bi bi-shield-check me-2"></i>Submit & Analyze Transaction</>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Right Panel */}
            <div className="col-12 col-lg-5">
              {/* Fraud Alert */}
              <FraudAlert fraudResult={fraudResult} show={showAlert} />

              {/* Fraud Rules Info */}
              <div className="card border-0 shadow-sm rounded-4 mt-3">
                <div className="card-header bg-white border-0 py-3">
                  <h6 className="mb-0 fw-bold">
                    <i className="bi bi-info-circle me-2 text-info"></i>Fraud Detection Rules
                  </h6>
                </div>
                <div className="card-body">
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item d-flex justify-content-between px-0 py-2">
                      <span><i className="bi bi-cash-stack me-2 text-danger"></i>Amount &gt; ₹50,000</span>
                      <span className="badge bg-danger">+40 pts</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between px-0 py-2">
                      <span><i className="bi bi-geo me-2 text-warning"></i>Location mismatch</span>
                      <span className="badge bg-warning text-dark">+20 pts</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between px-0 py-2">
                      <span><i className="bi bi-moon me-2 text-secondary"></i>Night time (12AM–5AM)</span>
                      <span className="badge bg-warning text-dark">+20 pts</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between px-0 py-2">
                      <span><i className="bi bi-lightning me-2 text-danger"></i>≥3 txns in 1 minute</span>
                      <span className="badge bg-danger">+30 pts</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between px-0 py-2">
                      <span><i className="bi bi-phone me-2 text-warning"></i>Device mismatch</span>
                      <span className="badge bg-warning text-dark">+20 pts</span>
                    </li>
                  </ul>
                  <div className="mt-3 p-2 bg-light rounded">
                    <div className="d-flex justify-content-between small mb-1">
                      <span className="text-danger fw-semibold"><i className="bi bi-x-octagon me-1"></i>Fraud</span>
                      <span className="text-danger">Score ≥ 70</span>
                    </div>
                    <div className="d-flex justify-content-between small mb-1">
                      <span className="text-warning fw-semibold"><i className="bi bi-exclamation-triangle me-1"></i>Suspicious</span>
                      <span className="text-warning">Score 40–69</span>
                    </div>
                    <div className="d-flex justify-content-between small">
                      <span className="text-success fw-semibold"><i className="bi bi-check-circle me-1"></i>Safe</span>
                      <span className="text-success">Score &lt; 40</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Credit Score Card */}
              <div className="card border-0 shadow-sm rounded-4 mt-3">
                <div className="card-body text-center py-4">
                  <small className="text-muted text-uppercase fw-semibold">Your Current Credit Score</small>
                  <h1 className="display-4 fw-bold text-primary my-2">{user?.creditScore}</h1>
                  <div className="progress" style={{ height: '10px' }}>
                    <div
                      className={`progress-bar bg-${user?.creditScore >= 750 ? 'success' : user?.creditScore >= 650 ? 'warning' : 'danger'}`}
                      style={{ width: `${((user?.creditScore - 300) / 600) * 100}%` }}
                    ></div>
                  </div>
                  <div className="d-flex justify-content-between mt-1">
                    <small className="text-muted">300 (Poor)</small>
                    <small className="text-muted">900 (Excellent)</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddTransaction;
