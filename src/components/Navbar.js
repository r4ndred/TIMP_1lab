// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span>Киберщит</span>
      </div>
      <ul className="nav-links">
        <li><Link to="/incidents">Инциденты</Link></li>
        <li><Link to="/profile">Мой профиль</Link></li>
        {user?.role === 'admin' && (
          <li><Link to="/users">Пользователи</Link></li>
        )}
        <li>
          <span className="nav-user">
            👤 {user?.username} ({user?.role === 'admin' ? 'Админ' : user?.role === 'worker' ? 'Работник' : 'Пользователь'})
          </span>
        </li>
        <li>
          <button onClick={handleLogout} className="btn-logout">
            Выход
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;