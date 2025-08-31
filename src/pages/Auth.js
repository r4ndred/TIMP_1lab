// src/pages/Auth.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!username || !password) {
      setError('Логин и пароль обязательны');
      setLoading(false);
      return;
    }

    try {
      if (isLogin) {
        const response = await fetch('http://localhost:5000/users');
        const users = await response.json();
        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
          localStorage.setItem('authToken', 'true');
          localStorage.setItem('user', JSON.stringify({ username: user.username, role: user.role, id: user.id }));
          navigate('/incidents');
        } else {
          setError('Неверный логин или пароль');
        }
      } else {
        const response = await fetch('http://localhost:5000/users');
        const users = await response.json();
        if (users.find(u => u.username === username)) {
          setError('Пользователь с таким логином уже существует');
          setLoading(false);
          return;
        }

        const newUser = {
          username,
          password,
          role: 'user',
          id: Date.now()
        };

        const res = await fetch('http://localhost:5000/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newUser)
        });

        if (res.ok) {
          alert('Регистрация успешна! Войдите в аккаунт.');
          setIsLogin(true);
        } else {
          setError('Ошибка при регистрации');
        }
      }
    } catch (err) {
      setError('Ошибка подключения к серверу');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>{isLogin ? 'Вход' : 'Регистрация'}</h2>

        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Логин"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={loading}
          />
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Обработка...' : isLogin ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </form>

        <p className="toggle-text">
          {isLogin ? (
            <span>
              Нет аккаунта?{' '}
              <span
                className="link-register"
                onClick={() => setIsLogin(false)}
              >
                Зарегистрироваться
              </span>
            </span>
          ) : (
            <span>
              Уже есть аккаунт?{' '}
              <span
                className="link-register"
                onClick={() => setIsLogin(true)}
              >
                Войти
              </span>
            </span>
          )}
        </p>
      </div>
    </div>
  );
};

export default Auth;