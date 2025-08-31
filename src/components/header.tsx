import { Link, useLocation } from 'react-router-dom'
import { ThemeToggle } from './theme-toggle';

interface HeaderProps {
  onGetStarted?: () => void;
}

export function Header({ onGetStarted }: HeaderProps) {
  const location = useLocation()
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup'

  return (
    <header className="navbar bg-base-100 shadow-sm px-4 lg:px-8">
      <div className="navbar-start">
        {/* Mobile menu */}
        <div className="dropdown lg:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
            <li><a className="hover:text-primary transition-colors">Features</a></li>
            <li><a className="hover:text-primary transition-colors">Sports</a></li>
            <li><a className="hover:text-primary transition-colors">How It Works</a></li>
            <li><a className="hover:text-primary transition-colors">Pricing</a></li>
            <li className="pt-2">
              <ThemeToggle />
            </li>
          </ul>
        </div>
        
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-content font-bold text-lg">S</span>
          </div>
          <span className="text-xl font-bold text-base-content">SnapBid</span>
        </Link>
      </div>
      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 space-x-2">
          <li><a className="hover:text-primary transition-colors">Features</a></li>
          <li><a className="hover:text-primary transition-colors">Sports</a></li>
          <li><a className="hover:text-primary transition-colors">How It Works</a></li>
          <li><a className="hover:text-primary transition-colors">Pricing</a></li>
        </ul>
      </div>
      
      <div className="navbar-end space-x-2">
        <div className="hidden lg:block">
          <ThemeToggle />
        </div>
        {isAuthPage ? (
          <Link to="/" className="btn btn-ghost">
            ← Home
          </Link>
        ) : (
          <>
            <Link to="/login" className="btn btn-ghost hidden sm:inline-flex">
              Sign In
            </Link>
            <Link to="/signup" className="btn btn-primary">
              Get Started
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
