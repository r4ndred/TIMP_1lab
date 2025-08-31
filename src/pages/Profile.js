// src/pages/Profile.js
import React, { useState, useEffect } from 'react';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const storedUser = JSON.parse(localStorage.getItem('user'));

    if (!token || !storedUser) {
      window.location.href = '/';
      return;
    }

    // Загружаем актуальные данные пользователя из db.json
    fetch(`http://localhost:5000/users/${storedUser.id}`)
      .then(res => res.json())
      .then(data => {
        // Обновляем localStorage и состояние
        localStorage.setItem('user', JSON.stringify(data));
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        // Если ошибка — используем данные из localStorage
        setUser(storedUser);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Загрузка профиля...</div>;
  if (!user) return <div>Ошибка загрузки профиля</div>;

  return (
    <div className="profile-page">
      <h1>Личный кабинет</h1>
      <div className="profile-card">
        <p><strong>Никнейм:</strong> {user.username}</p>
        <p><strong>Номер пользователя:</strong> #{user.id}</p>
        <p><strong>Статус:</strong> <span className={`role ${user.role}`}>
          {user.role === 'admin' && 'Администратор'}
          {user.role === 'worker' && 'Работник'}
          {user.role === 'user' && 'Пользователь'}
        </span></p>
      </div>
      <button onClick={() => window.location.href = '/incidents'} className="btn-back">
        ← Назад к инцидентам
      </button>
    </div>
  );
};

export default Profile;