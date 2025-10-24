import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faSun, faMoon } from '@fortawesome/free-solid-svg-icons';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'light' : 'dark');
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.body.classList.add('dark-mode');
    }
  }, []);

  const navItems = [
    { path: '/', label: 'Sobre Mí', icon: 'fas fa-user' },
    { path: '/experiencia', label: 'Experiencia', icon: 'fas fa-briefcase' },
    { path: '/educacion', label: 'Educación', icon: 'fas fa-graduation-cap' },
    { path: '/habilidades', label: 'Habilidades', icon: 'fas fa-code' },
    { path: '/contacto', label: 'Contacto', icon: 'fas fa-envelope' },
    { path: '/admin', label: 'Admin', icon: 'fas fa-cog' }
  ];

  return (
    <header>
      <div className="logo">
        Andrés<span>Jaramillo</span>
      </div>
      <button className="nav-toggle" onClick={toggleMenu} aria-label="Abrir menú">
        <FontAwesomeIcon icon={faBars} />
      </button>
      <nav id="nav" className={isMenuOpen ? 'active' : ''}>
        <ul>
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={location.pathname === item.path ? 'active' : ''}
                onClick={() => setIsMenuOpen(false)}
              >
                <i className={item.icon}></i> {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="theme-toggle" onClick={toggleTheme}>
        <div className="theme-toggle-ball"></div>
      </div>
    </header>
  );
};

export default Header;
