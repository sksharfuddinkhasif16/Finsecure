// Fraud Detection Engine
// Multi-factor rule-based fraud detection logic

const detectFraud = async (transaction, user, recentTransactions) => {
  let fraudScore = 0;
  const reasons = [];

  // Rule 1: Amount > 50,000 → +40
  if (transaction.amount > 50000) {
    fraudScore += 40;
    reasons.push('High transaction amount (> ₹50,000)');
  }

  // Rule 2: Location different from user's home → +20
  if (
    transaction.location.toLowerCase().trim() !==
    user.homeLocation.toLowerCase().trim()
  ) {
    fraudScore += 20;
    reasons.push(`Location mismatch (Transaction: ${transaction.location}, Home: ${user.homeLocation})`);
  }

  // Rule 3: Time between 12AM–5AM → +20
  const txTime = new Date(transaction.transactionTime);
  const hour = txTime.getHours();
  if (hour >= 0 && hour < 5) {
    fraudScore += 20;
    reasons.push('Unusual transaction time (12AM–5AM)');
  }

  // Rule 4: ≥3 transactions in 1 minute → +30
  const oneMinuteAgo = new Date(txTime.getTime() - 60 * 1000);
  const recentCount = recentTransactions.filter(
    (t) => new Date(t.transactionTime) >= oneMinuteAgo
  ).length;
  if (recentCount >= 3) {
    fraudScore += 30;
    reasons.push(`Rapid transactions (${recentCount} transactions in the last 1 minute)`);
  }

  // Rule 5: Device mismatch → +20
  if (
    transaction.device.toLowerCase() !== user.registeredDevice.toLowerCase()
  ) {
    fraudScore += 20;
    reasons.push(`Device mismatch (Transaction: ${transaction.device}, Registered: ${user.registeredDevice})`);
  }

  // Determine status
  let fraudStatus;
  if (fraudScore >= 70) {
    fraudStatus = 'Fraud';
  } else if (fraudScore >= 40) {
    fraudStatus = 'Suspicious';
  } else {
    fraudStatus = 'Safe';
  }

  return { fraudScore, fraudStatus, fraudReasons: reasons };
};

// Credit score adjustment
const adjustCreditScore = (currentScore, fraudStatus) => {
  if (fraudStatus === 'Safe') {
    return Math.min(900, currentScore + 5);
  } else if (fraudStatus === 'Suspicious') {
    return Math.max(300, currentScore - 10);
  } else if (fraudStatus === 'Fraud') {
    return Math.max(300, currentScore - 30);
  }
  return currentScore;
};

module.exports = { detectFraud, adjustCreditScore };
