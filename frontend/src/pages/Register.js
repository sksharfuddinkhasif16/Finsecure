import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [validated, setValidated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    homeLocation: '',
    registeredDevice: 'Desktop',
  });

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

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      setValidated(true);
      return;
    }

    setValidated(true);
    setLoading(true);
    setError('');

    try {
      const data = await registerUser({
        name: form.name,
        email: form.email,
        password: form.password,
        homeLocation: form.homeLocation,
        registeredDevice: form.registeredDevice,
      });

      if (data.success) {
        login(data.token, data.user);
        navigate('/dashboard');
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Registration failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">

            {/* Header */}
            <div className="text-center mb-4">
              <div className="mb-3">
                <i className="bi bi-shield-lock-fill text-primary" style={{ fontSize: '3rem' }}></i>
              </div>
              <h2 className="fw-bold text-primary">FinSecure</h2>
              <p className="text-muted">Create your account to get started</p>
            </div>

            <div className="card shadow border-0 rounded-4">
              <div className="card-body p-4 p-md-5">
                <h4 className="card-title fw-bold mb-4">
                  <i className="bi bi-person-plus me-2 text-primary"></i>Register
                </h4>

                {error && (
                  <div className="alert alert-danger d-flex align-items-center" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {error}
                  </div>
                )}

                <form noValidate className={validated ? 'was-validated' : ''} onSubmit={handleSubmit}>
                  {/* Name */}
                  <div className="mb-3">
                    <label htmlFor="reg-name" className="form-label fw-semibold">Full Name</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-person"></i></span>
                      <input
                        id="reg-name"
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={handleChange}
                        required
                        minLength={2}
                      />
                      <div className="invalid-feedback">Please enter your full name (min 2 chars).</div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="mb-3">
                    <label htmlFor="reg-email" className="form-label fw-semibold">Email Address</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-envelope"></i></span>
                      <input
                        id="reg-email"
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                      <div className="invalid-feedback">Please enter a valid email address.</div>
                    </div>
                  </div>

                  {/* Password */}
                  <div className="mb-3">
                    <label htmlFor="reg-password" className="form-label fw-semibold">Password</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-lock"></i></span>
                      <input
                        id="reg-password"
                        type="password"
                        name="password"
                        className="form-control"
                        placeholder="Min 6 characters"
                        value={form.password}
                        onChange={handleChange}
                        required
                        minLength={6}
                      />
                      <div className="invalid-feedback">Password must be at least 6 characters.</div>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div className="mb-3">
                    <label htmlFor="reg-confirm" className="form-label fw-semibold">Confirm Password</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-lock-fill"></i></span>
                      <input
                        id="reg-confirm"
                        type="password"
                        name="confirmPassword"
                        className="form-control"
                        placeholder="Repeat password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                      />
                      <div className="invalid-feedback">Please confirm your password.</div>
                    </div>
                  </div>

                  {/* Home Location */}
                  <div className="mb-3">
                    <label htmlFor="reg-location" className="form-label fw-semibold">Home Location / City</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-geo-alt"></i></span>
                      <input
                        id="reg-location"
                        type="text"
                        name="homeLocation"
                        className="form-control"
                        placeholder="e.g. Mumbai"
                        value={form.homeLocation}
                        onChange={handleChange}
                        required
                      />
                      <div className="invalid-feedback">Please enter your home city.</div>
                    </div>
                  </div>

                  {/* Device */}
                  <div className="mb-4">
                    <label htmlFor="reg-device" className="form-label fw-semibold">Primary Device</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-laptop"></i></span>
                      <select
                        id="reg-device"
                        name="registeredDevice"
                        className="form-select"
                        value={form.registeredDevice}
                        onChange={handleChange}
                        required
                      >
                        <option value="Desktop">Desktop</option>
                        <option value="Mobile">Mobile</option>
                        <option value="Tablet">Tablet</option>
                      </select>
                      <div className="invalid-feedback">Please select a device.</div>
                    </div>
                  </div>

                  <button
                    id="reg-submit"
                    type="submit"
                    className="btn btn-primary w-100 py-2 fw-semibold"
                    disabled={loading}
                  >
                    {loading ? (
                      <><span className="spinner-border spinner-border-sm me-2" role="status"></span>Creating Account...</>
                    ) : (
                      <><i className="bi bi-person-check me-2"></i>Create Account</>
                    )}
                  </button>
                </form>

                <hr className="my-4" />
                <p className="text-center text-muted mb-0">
                  Already have an account?{' '}
                  <Link to="/login" className="text-primary fw-semibold text-decoration-none">Login here</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
