import React, { useState, useEffect } from 'react';
import axios from 'axios';

function TherapistPage() {
  const [therapists, setTherapists] = useState([]);
  const [form, setForm] = useState({ title: '', name: '', email: '', location: '', years_of_practice: '', availability: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTherapists();
  }, []);

  const fetchTherapists = () => {
    axios.get('http://localhost:5001/TherapistPage/get')
      .then(response => setTherapists(response.data))
      .catch(error => console.error(error));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createTherapist = () => {
    axios.post('http://localhost:5001/TherapistPage/create', form)
      .then(response => {
        setForm({ title: '', name: '', email: '', location: '', years_of_practice: '', availability: '' });
        fetchTherapists();
      })
      .catch(error => console.error(error));
  };

  const editTherapist = (id) => {
    axios.get(`http://localhost:5001/TherapistPage/get/${id}`)
      .then(response => {
        setForm(response.data);
        setEditingId(id);
      })
      .catch(error => console.error(error));
  };

  const updateTherapist = () => {
    axios.put(`http://localhost:5001/TherapistPage/update/${editingId}`, form)
      .then(response => {
        setForm({ title: '', name: '', email: '', location: '', years_of_practice: '', availability: '' });
        setEditingId(null);
        fetchTherapists();
      })
      .catch(error => console.error(error));
  };

  const deleteTherapist = (id) => {
    axios.delete(`http://localhost:5001/TherapistPage/delete/${id}`)
      .then(response => {
        fetchTherapists();
      })
      .catch(error => console.error(error));
  };

  return (
    <div className="therapist-management">
      <h2>Therapist Management</h2>
      <div>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />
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
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="years_of_practice"
          placeholder="Years of Practice"
          value={form.years_of_practice}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="availability"
          placeholder="Availability"
          value={form.availability}
          onChange={handleChange}
          required
        />
        {editingId ? (
          <button onClick={updateTherapist}>Update</button>
        ) : (
          <button onClick={createTherapist}>Add</button>
        )}
      </div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Name</th>
            <th>Email</th>
            <th>Location</th>
            <th>Years of Practice</th>
            <th>Availability</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {therapists.map((therapist) => (
            <tr key={therapist.id}>
              <td>{therapist.id}</td>
              <td>{therapist.title}</td>
              <td>{therapist.name}</td>
              <td>{therapist.email}</td>
              <td>{therapist.location}</td>
              <td>{therapist.years_of_practice}</td>
              <td>{therapist.availability}</td>
              <td>
                <button onClick={() => editTherapist(therapist.id)}>Edit</button>
                <button onClick={() => deleteTherapist(therapist.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TherapistPage;