import { useState } from 'react';
import { Link } from 'react-router-dom';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="glass bg-white/40 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-3xl">🎓</span>
            <span className="gradient-text text-2xl font-bold">StudPerf</span>
          </Link>
          
          <div className="hidden md:flex gap-8">
            <Link to="/" className="hover:text-sky-blue transition">Dashboard</Link>
            <Link to="/students" className="hover:text-sky-blue transition">Students</Link>
            <Link to="/profile" className="hover:text-sky-blue transition">Profile</Link>
          </div>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden glass-button px-4 py-2"
          >
            ☰
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-4">
            <Link to="/" className="block px-4 py-2 rounded-lg hover:bg-light-blue">Dashboard</Link>
            <Link to="/students" className="block px-4 py-2 rounded-lg hover:bg-light-blue">Students</Link>
            <Link to="/profile" className="block px-4 py-2 rounded-lg hover:bg-light-blue">Profile</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export const Sidebar = ({ children }) => {
  return (
    <div className="flex gap-6">
      <div className="hidden lg:block w-64 glass-card p-6 h-fit sticky top-20">
        <h3 className="text-xl font-bold gradient-text mb-4">Menu</h3>
        <div className="flex flex-col gap-2">
          <Link to="/" className="px-4 py-2 rounded-lg hover:bg-light-blue transition">📊 Dashboard</Link>
          <Link to="/students" className="px-4 py-2 rounded-lg hover:bg-light-blue transition">👥 Students</Link>
          <Link to="/profile" className="px-4 py-2 rounded-lg hover:bg-light-blue transition">📈 Predictions</Link>
        </div>
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
};
