// src/pages/IncidentDetail.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const IncidentDetail = () => {
  const { id } = useParams();
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!localStorage.getItem('authToken')) {
      window.location.href = '/';
      return;
    }

    fetch(`http://localhost:5000/incidents/${id}`)
      .then(res => res.json())
      .then(data => {
        setIncident(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        alert('Ошибка загрузки инцидента');
      });
  }, [id]);

  const handleClose = () => {
    if (!incident || incident.status === 'Closed') return;

    // Работник и админ могут закрывать ЛЮБЫЕ инциденты
    // Автор (user) может закрывать только свои
    const canClose =
      ['worker', 'admin'].includes(user?.role) ||
      (user?.role === 'user' && user.id === incident.userId);

    if (!canClose) {
      alert('Закрыть инцидент может только автор, работник или администратор');
      return;
    }

    if (window.confirm('Закрыть этот инцидент?')) {
      fetch(`http://localhost:5000/incidents/${incident.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...incident,
          status: 'Closed'
        })
      })
        .then(() => {
          setIncident({ ...incident, status: 'Closed' });
          alert('Инцидент закрыт');
        })
        .catch(() => alert('Ошибка при закрытии'));
    }
  };

  const handleDelete = () => {
    if (!['worker', 'admin'].includes(user?.role)) {
      alert('Только работники и администраторы могут удалять инциденты');
      return;
    }

    if (window.confirm('Удалить инцидент? Это нельзя отменить.')) {
      fetch(`http://localhost:5000/incidents/${incident.id}`, {
        method: 'DELETE'
      })
        .then(() => {
          alert('Инцидент удалён');
          window.location.href = '/incidents';
        })
        .catch(() => alert('Ошибка при удалении'));
    }
  };

  if (loading) return <div className="loading">Загрузка...</div>;
  if (!incident) return <div>Инцидент не найден</div>;

  return (
    <div className="incident-detail">
      <h1>Инцидент: {incident.title}</h1>
      <div className="detail-grid">
        <div><strong>ID:</strong> {incident.id}</div>
        <div><strong>Автор:</strong> {incident.author}</div>
        <div><strong>Тип:</strong> {incident.type}</div>
        <div><strong>Дата:</strong> {incident.date}</div>
        <div><strong>Время:</strong> {incident.time}</div>
        <div><strong>Статус:</strong> <span className={`status ${incident.status.toLowerCase()}`}>{incident.status}</span></div>
        <div><strong>Описание:</strong></div>
        <div className="description">{incident.description}</div>
      </div>

      <div className="detail-actions">
        {incident.status === 'Active' && (
          <button onClick={handleClose} className="btn-close">
            Закрыть инцидент
          </button>
        )}
        {['worker', 'admin'].includes(user?.role) && (
          <button onClick={handleDelete} className="btn-delete">
            Удалить инцидент
          </button>
        )}
      </div>

      <Link to="/incidents" className="btn-back">← Назад к списку</Link>
    </div>
  );
};

export default IncidentDetail;