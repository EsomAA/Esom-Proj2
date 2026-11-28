import React, { useState, useEffect } from 'react';
import axios from 'axios';

function SessionPage() {
  const [sessions, setSessions] = useState([]);
  const [form, setForm] = useState({ therapistId: '', clientId: '', date: '', notes: '', length: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = () => {
    axios.get('http://localhost:5001/SessionPage/get')
      .then(response => setSessions(response.data))
      .catch(error => console.error(error));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createSession = () => {
    console.log(form);
    axios.post('http://localhost:5001/SessionPage/create', form)
      .then(response => {
        console.log(response.data);
        setForm({ therapistId: '', clientId: '', date: '', notes: '', length: '' });
        fetchSessions();
      })
      .catch(error => console.error(error));
  };

  const editSession = (id) => {
    axios.get(`http://localhost:5001/SessionPage/get/${id}`)
      .then(response => {
        setForm(response.data);
        setEditingId(id);
      })
      .catch(error => console.error(error));
  };

  const updateSession = () => {
    axios.put(`http://localhost:5001/SessionPage/update/${editingId}`, form)
      .then(response => {
        console.log(response.data);
        setForm({ therapistId: '', clientId: '', date: '', notes: '', length: '' });
        setEditingId(null);
        fetchSessions();
      })
      .catch(error => console.error(error));
  };

  const deleteSession = (id) => {
    axios.delete(`http://localhost:5001/SessionPage/delete/${id}`)
      .then(response => {
        console.log(response.data);
        fetchSessions();
      })
      .catch(error => console.error(error));
  };

  return (
    <div className="session-management">
      <h2>Session Management System</h2>

      {/* Form */}
      <div>
        <input
          type="text"
          name="therapistId"
          placeholder="Therapist ID"
          value={form.therapistId}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="clientId"
          placeholder="Client ID"
          value={form.clientId}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="date"
          placeholder="Date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="notes"
          placeholder="Notes"
          value={form.notes}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="length"
          placeholder="Length (minutes)"
          value={form.length}
          onChange={handleChange}
          required
        />

        {editingId ? (
          <button onClick={updateSession}>Update</button>
        ) : (
          <button onClick={createSession}>Add</button>
        )}
      </div>

      {/* Session List */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Therapist ID</th>
            <th>Client ID</th>
            <th>Date</th>
            <th>Notes</th>
            <th>Length</th>
            <th>Actions</th> 
          </tr>
        </thead>
        <tbody>
          {sessions.map((session) => (
            <tr key={session.id}>
              <td>{session.id}</td>
              <td>{session.therapistId}</td>
              <td>{session.clientId}</td>
              <td>{session.date}</td>
              <td>{session.notes}</td>
              <td>{session.length}</td>
              <td>
                <button onClick={() => editSession(session.id)}>Edit</button>
                <button onClick={() => deleteSession(session.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SessionPage;