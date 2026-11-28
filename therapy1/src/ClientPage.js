import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ClientPage() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', regularity: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = () => {
    axios.get('http://localhost:5001/ClientPage/get')
      .then(response => setClients(response.data))
      .catch(error => console.error(error));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createClient = () => {
    console.log(form);
    axios.post('http://localhost:5001/ClientPage/create', form)
      .then(response => {
        console.log(response.data);
        setForm({ name: '', email: '', phone: '', regularity: '' });
        fetchClients();
      })
      .catch(error => console.error(error));
  };

  const editClient = (id) => {
    axios.get(`http://localhost:5001/ClientPage/get/${id}`)
      .then(response => {
        setForm(response.data);
        setEditingId(id);
      })
      .catch(error => console.error(error));
  };

  const updateClient = () => {
    axios.put(`http://localhost:5001/ClientPage/update/${editingId}`, form)
      .then(response => {
        console.log(response.data);
        setForm({ name: '', email: '', phone: '', regularity: '' });
        setEditingId(null);
        fetchClients();
      })
      .catch(error => console.error(error));
  };

  const deleteClient = (id) => {
    axios.delete(`http://localhost:5001/ClientPage/delete/${id}`)
      .then(response => {
        console.log(response.data);
        fetchClients();
      })
      .catch(error => console.error(error));
  };

  return (
    <div className="client-management">
      <h2>Client Management System</h2>

      {/* Form */}
      <div>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="regularity"
          placeholder="Regularity"
          value={form.regularity}
          onChange={handleChange}
          required
        />

        {editingId ? (
          <button onClick={updateClient}>Update</button>
        ) : (
          <button onClick={createClient}>Add</button>
        )}
      </div>

      {/* Client List */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Regularity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id}>
              <td>{client.id}</td>
              <td>{client.name}</td>
              <td>{client.email}</td>
              <td>{client.phone}</td>
              <td>{client.regularity}</td>
              <td>
                <button onClick={() => editClient(client.id)}>Edit</button>
                <button onClick={() => deleteClient(client.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ClientPage;