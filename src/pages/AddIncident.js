// src/pages/AddIncident.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AddIncident = () => {
  const [form, setForm] = useState({
    title: '',
    type: '',
    date: '',
    time: '',
    description: '',
    status: 'Active'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || (user.role !== 'user' && user.role !== 'admin')) {
      alert('Только пользователи и администраторы могут добавлять инциденты');
      navigate('/incidents');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.title || !form.type || !form.date || !form.time) {
      setError('Все обязательные поля должны быть заполнены');
      return;
    }

    setLoading(true);

    try {
      const incidentData = {
        ...form,
        userId: user.id,
        author: user.username
      };

      const response = await fetch('http://localhost:5000/incidents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(incidentData)
      });

      if (response.ok) {
        alert('Инцидент добавлен');
        navigate('/incidents');
      } else {
        throw new Error('Ошибка сервера');
      }
    } catch (err) {
      setError('Не удалось добавить инцидент');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <h1>➕ Добавить инцидент</h1>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Название инцидента"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          name="type"
          placeholder="Тип (например: Phishing)"
          value={form.type}
          onChange={handleChange}
          required
        />
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <input
          name="time"
          type="time"
          value={form.time}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Описание инцидента"
          value={form.description}
          onChange={handleChange}
          rows="4"
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Сохранение...' : 'Добавить инцидент'}
        </button>
      </form>
      <button onClick={() => navigate(-1)} className="btn-back">← Назад</button>
    </div>
  );
};

export default AddIncident;