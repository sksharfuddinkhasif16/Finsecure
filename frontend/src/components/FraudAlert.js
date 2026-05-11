import React from 'react';

const FraudAlert = ({ fraudResult, show }) => {
  if (!show || !fraudResult) return null;

  const { fraudStatus, fraudScore, fraudReasons } = fraudResult;

  const alertConfig = {
    Fraud: { type: 'danger', icon: 'bi-exclamation-octagon-fill', title: '🚨 FRAUD DETECTED!' },
    Suspicious: { type: 'warning', icon: 'bi-exclamation-triangle-fill', title: '⚠️ Suspicious Activity' },
    Safe: { type: 'success', icon: 'bi-check-circle-fill', title: '✅ Transaction is Safe' },
  };

  const config = alertConfig[fraudStatus] || alertConfig['Safe'];

  return (
    <div className={`alert alert-${config.type} alert-dismissible fade show border-0 shadow-sm`} role="alert">
      <div className="d-flex align-items-start gap-2">
        <i className={`bi ${config.icon} fs-4 mt-1`}></i>
        <div className="flex-grow-1">
          <h6 className="alert-heading mb-1 fw-bold">{config.title}</h6>
          <div className="mb-1">
            <strong>Fraud Score: {fraudScore}/130</strong>
            <span className="ms-2 badge bg-white text-dark border">{fraudStatus}</span>
          </div>
          {fraudReasons && fraudReasons.length > 0 && (
            <ul className="mb-0 small ps-3">
              {fraudReasons.map((reason, idx) => (
                <li key={idx}>{reason}</li>
              ))}
            </ul>
          )}
          {fraudReasons && fraudReasons.length === 0 && (
            <p className="mb-0 small">No suspicious activities detected for this transaction.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FraudAlert;
