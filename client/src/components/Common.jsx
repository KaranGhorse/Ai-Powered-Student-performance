export const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-light-blue border-t-sky-blue rounded-full animate-spin"></div>
    </div>
  );
};

export const StatCard = ({ label, value, icon, color = 'sky-blue' }) => {
  return (
    <div className={`glass-card p-6`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium mb-2">{label}</p>
          <p className={`text-3xl font-bold text-${color}`}>{value}</p>
        </div>
        <div className="text-4xl opacity-20">{icon}</div>
      </div>
    </div>
  );
};

export const Button = ({ children, onClick, className = '', ...props }) => {
  return (
    <button
      onClick={onClick}
      className={`glass-button ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card = ({ children, className = '' }) => {
  return (
    <div className={`glass-card p-6 ${className}`}>
      {children}
    </div>
  );
};

export const ErrorAlert = ({ message }) => {
  return (
    <div className="glass-card border-l-4 border-danger bg-danger/10 p-4 mb-4">
      <p className="text-danger font-semibold">❌ {message}</p>
    </div>
  );
};

export const SuccessAlert = ({ message }) => {
  return (
    <div className="glass-card border-l-4 border-success bg-success/10 p-4 mb-4">
      <p className="text-success font-semibold">✅ {message}</p>
    </div>
  );
};
