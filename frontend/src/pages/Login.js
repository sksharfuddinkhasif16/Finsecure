import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [validated, setValidated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;

    if (!formEl.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);
    setLoading(true);

    try {
      const data = await loginUser(form);
      if (data.success) {
        login(data.token, data.user);
        navigate('/dashboard');
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Login failed. Please check your credentials.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-8 col-md-6 col-lg-5">

            <div className="text-center mb-4">
              <i className="bi bi-shield-lock-fill text-primary" style={{ fontSize: '3rem' }}></i>
              <h2 className="fw-bold text-primary mt-2">FinSecure</h2>
              <p className="text-muted">Credit Risk & Fraud Detection System</p>
            </div>

            <div className="card shadow border-0 rounded-4">
              <div className="card-body p-4 p-md-5">
                <h4 className="card-title fw-bold mb-4">
                  <i className="bi bi-box-arrow-in-right me-2 text-primary"></i>Login
                </h4>

                {error && (
                  <div className="alert alert-danger d-flex align-items-center" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {error}
                  </div>
                )}

                <form noValidate className={validated ? 'was-validated' : ''} onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="login-email" className="form-label fw-semibold">Email Address</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-envelope"></i></span>
                      <input
                        id="login-email"
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                      <div className="invalid-feedback">Please enter a valid email.</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="login-password" className="form-label fw-semibold">Password</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-lock"></i></span>
                      <input
                        id="login-password"
                        type="password"
                        name="password"
                        className="form-control"
                        placeholder="Enter password"
                        value={form.password}
                        onChange={handleChange}
                        required
                      />
                      <div className="invalid-feedback">Password is required.</div>
                    </div>
                  </div>

                  <button
                    id="login-submit"
                    type="submit"
                    className="btn btn-primary w-100 py-2 fw-semibold"
                    disabled={loading}
                  >
                    {loading ? (
                      <><span className="spinner-border spinner-border-sm me-2" role="status"></span>Logging in...</>
                    ) : (
                      <><i className="bi bi-box-arrow-in-right me-2"></i>Login</>
                    )}
                  </button>
                </form>

                <hr className="my-4" />
                <p className="text-center text-muted mb-0">
                  Don't have an account?{' '}
                  <Link to="/register" className="text-primary fw-semibold text-decoration-none">Register here</Link>
                </p>
              </div>
            </div>

            <div className="text-center mt-3">
              <small className="text-muted">
                <i className="bi bi-shield-check text-success me-1"></i>
                Secured with JWT Authentication
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
