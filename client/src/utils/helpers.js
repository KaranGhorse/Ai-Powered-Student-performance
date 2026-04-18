export const formatNumber = (num) => {
  return Number(num).toFixed(2);
};

export const getRiskColor = (risk) => {
  switch (risk) {
    case 'Low':
      return 'text-success';
    case 'Medium':
      return 'text-warning';
    case 'High':
      return 'text-danger';
    default:
      return 'text-gray-600';
  }
};

export const getRiskBgColor = (risk) => {
  switch (risk) {
    case 'Low':
      return 'bg-success/10 border-success/30';
    case 'Medium':
      return 'bg-warning/10 border-warning/30';
    case 'High':
      return 'bg-danger/10 border-danger/30';
    default:
      return 'bg-gray-100 border-gray-300';
  }
};

export const getTrend = (trend) => {
  if (trend > 0) return { text: 'Improving', emoji: '📈', color: 'text-success' };
  if (trend < 0) return { text: 'Declining', emoji: '📉', color: 'text-danger' };
  return { text: 'Stable', emoji: '➡️', color: 'text-warning' };
};
