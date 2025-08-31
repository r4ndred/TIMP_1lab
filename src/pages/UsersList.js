// src/pages/UsersList.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      window.location.href = '/incidents';
      return;
    }

    fetch('http://localhost:5000/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data.filter(u => u.username !== 'admin'));
        setLoading(false);
      })
      .catch(() => {
        alert('Ошибка загрузки пользователей');
        setLoading(false);
      });
  }, [user]);

  const handleRoleChange = (id, newRole) => {
    fetch(`http://localhost:5000/users/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: newRole })
    })
      .then(() => {
        setUsers(prev => prev.map(u => u.id === id ? { ...u, role: newRole } : u));
        alert('Роль обновлена');
      })
      .catch(() => alert('Ошибка при обновлении роли'));
  };

  if (loading) return <div className="loading">Загрузка пользователей...</div>;

  return (
    <div className="users-list">
      <h1>Управление пользователями</h1>
      <Link to="/incidents" className="btn-back">← Назад к инцидентам</Link>

      {users.length === 0 ? (
        <p>Нет пользователей для отображения</p>
      ) : (
        <table className="users-table">
          <thead>
            <tr>
              <th>Пользователь</th>
              <th>Текущая роль</th>
              <th>Изменить роль</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.username}</td>
                <td>
                  <span className={`role-badge ${u.role}`}>
                    {u.role === 'admin' && 'Администратор'}
                    {u.role === 'worker' && 'Работник'}
                    {u.role === 'user' && 'Пользователь'}
                  </span>
                </td>
                <td>
                  <select
                    value={u.role}
                    onChange={(e) => handleRoleChange(u.id, e.target.value)}
                    className="role-select"
                  >
                    <option value="user">Пользователь</option>
                    <option value="worker">Работник</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UsersList;