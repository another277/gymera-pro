import { Link } from 'react-router-dom';

export default function Header({ title }) {
  return (
    <header className="bg-gradient-to-r from-gray-900 to-gray-800 p-4 shadow-lg border-b border-gray-700">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <img src="https://gymeratech.com/static/logo.png" alt="GYMERA Logo" className="h-10 w-auto" />
          <span className="text-xl font-bold bg-gradient-to-r from-teal-400 to-teal-200 text-transparent bg-clip-text">GYMERA Pro</span>
        </div>
        <nav className="space-x-8 text-sm md:text-base">
          <Link to="/" className="hover:text-teal-400 transition-colors duration-200 relative group">
            首页
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-400 transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link to="/plan" className="hover:text-teal-400 transition-colors duration-200 relative group">
            计划
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-400 transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link to="/training" className="hover:text-teal-400 transition-colors duration-200 relative group">
            训练
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-400 transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link to="/record" className="hover:text-teal-400 transition-colors duration-200 relative group">
            记录
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-400 transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link to="/login" className="hover:text-teal-400 transition-colors duration-200 relative group">
            登录/用户
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-400 transition-all duration-200 group-hover:w-full"></span>
          </Link>
        </nav>
      </div>
    </header>
  );
} 