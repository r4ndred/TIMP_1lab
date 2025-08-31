// src/pages/IncidentsList.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const IncidentsList = () => {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!localStorage.getItem('authToken')) {
      window.location.href = '/';
      return;
    }

    fetch('http://localhost:5000/incidents')
      .then(res => res.json())
      .then(data => {
        setIncidents(data);
        setLoading(false);
      })
      .catch(() => {
        alert('Ошибка загрузки данных');
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    if (!['worker', 'admin'].includes(user?.role)) {
      alert('Только работники и администраторы могут удалять инциденты');
      return;
    }
    if (window.confirm('Удалить инцидент?')) {
      fetch(`http://localhost:5000/incidents/${id}`, {
        method: 'DELETE'
      })
        .then(() => {
          setIncidents(prev => prev.filter(i => i.id !== id));
          alert('Инцидент удалён');
        })
        .catch(() => alert('Ошибка при удалении'));
    }
  };

  if (loading) return <div className="loading">Загрузка инцидентов...</div>;

  return (
    <div className="incidents-list">
      <h1>Инциденты безопасности</h1>

      {/* Показываем кнопку "Добавить" только для user и admin */}
      {(user?.role === 'user' || user?.role === 'admin') && (
        <Link to="/incident/new" className="btn-add">
          ➕ Добавить инцидент
        </Link>
      )}

      {incidents.length === 0 ? (
        <p>Нет зарегистрированных инцидентов</p>
      ) : (
        <div className="incidents-grid">
          {incidents.map(inc => (
            <div key={inc.id} className="incident-card">
              <h3>{inc.title}</h3>
              <p><strong>Тип:</strong> {inc.type}</p>
              <p><strong>Дата:</strong> {inc.date} в {inc.time}</p>
              <p><strong>Автор:</strong> {inc.author}</p>
              <p><strong>Статус:</strong> <span className={`status ${inc.status.toLowerCase()}`}>{inc.status}</span></p>
              <div className="card-actions">
                <Link to={`/incident/${inc.id}`} className="btn-view">Просмотр</Link>
                {['worker', 'admin'].includes(user?.role) && (
                  <button onClick={() => handleDelete(inc.id)} className="btn-delete">Удалить</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default IncidentsList;