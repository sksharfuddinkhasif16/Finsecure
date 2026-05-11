import React from 'react';

const StatusBadge = ({ status }) => {
  const config = {
    Fraud: { bg: 'danger', icon: 'bi-x-octagon-fill' },
    Suspicious: { bg: 'warning', icon: 'bi-exclamation-triangle-fill', text: 'dark' },
    Safe: { bg: 'success', icon: 'bi-check-circle-fill' },
  };

  const c = config[status] || config['Safe'];

  return (
    <span className={`badge bg-${c.bg} ${c.text ? `text-${c.text}` : ''} d-inline-flex align-items-center gap-1`}>
      <i className={`bi ${c.icon}`}></i>
      {status}
    </span>
  );
};

export default StatusBadge;
