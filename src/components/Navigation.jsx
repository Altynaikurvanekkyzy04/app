import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navigation">
      <div className="nav-brand">
        <span className="brand-icon">◆</span>
        <span className="brand-text">VIBEFY</span>
      </div>
      
      <div className="nav-links">
        <Link 
          to="/" 
          className={`nav-link ${isActive('/') ? 'active' : ''}`}
        >
          <span className="nav-icon">⌂</span>
          <span>Главная</span>
        </Link>
        
        <Link 
          to="/search" 
          className={`nav-link ${isActive('/search') ? 'active' : ''}`}
        >
          <span className="nav-icon">⌕</span>
          <span>Поиск</span>
        </Link>
        
        <Link 
          to="/favorites" 
          className={`nav-link ${isActive('/favorites') ? 'active' : ''}`}
        >
          <span className="nav-icon">♥</span>
          <span>Избранное</span>
        </Link>
        
        <Link 
          to="/recommendations" 
          className={`nav-link ${isActive('/recommendations') ? 'active' : ''}`}
        >
          <span className="nav-icon">✦</span>
          <span>Рекомендации</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navigation;