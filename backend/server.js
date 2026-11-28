require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 5001;

app.use(express.json());
app.use(cors());

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
}).promise();
console.log('SQL Connected');

// Therapist Routes
app.get('/TherapistPage/get', (request, response) => {
  db.execute('SELECT * FROM Therapists')
    .then(([rows]) => response.json(rows))
    .catch(error => response.status(500).send(error.message));
});

app.post('/TherapistPage/create', (request, response) => {
  const { title, name, email, location, years_of_practice, availability } = request.body;
  if (!title || !name || !email || !location || !years_of_practice || !availability) {
    return response.status(400).send('All fields are required');
  }
  db.execute('INSERT INTO Therapists (title, name, email, location, years_of_practice, availability) VALUES (?, ?, ?, ?, ?, ?)', 
    [title, name, email, location, years_of_practice, availability])
    .then(() => response.send('Therapist added!'))
    .catch(error => response.status(500).send(error.message));
});

app.get('/TherapistPage/get/:id', (request, response) => {
  db.execute('SELECT * FROM Therapists WHERE id = ?', [request.params.id])
    .then(([rows]) => response.json(rows[0]))
    .catch(error => response.status(500).send(error.message));
});

app.put('/TherapistPage/update/:id', (request, response) => {
  const { title, name, email, location, years_of_practice, availability } = request.body;
  db.execute(
    'UPDATE Therapists SET title = ?, name = ?, email = ?, location = ?, years_of_practice = ?, availability = ? WHERE id = ?', 
    [title, name, email, location, years_of_practice, availability, request.params.id]
  )
    .then(() => response.send(`Therapist updated!`))
    .catch(error => response.status(500).send(error.message));
});

app.delete('/TherapistPage/delete/:id', (request, response) => {
  db.execute('DELETE FROM Therapists WHERE id = ?', [request.params.id])
    .then(() => response.send(`Therapist deleted!`))
    .catch(error => response.status(500).send(error.message));
});

// Client Routes
app.get('/ClientPage/get', (request, response) => {
  db.execute('SELECT * FROM Clients')
    .then(([rows]) => response.json(rows))
    .catch(error => response.status(500).send(error.message));
});

app.post('/ClientPage/create', (request, response) => {
  const { name, email, phone, regularity } = request.body;
  db.execute('INSERT INTO Clients (name, email, phone, regularity) VALUES (?, ?, ?, ?)', 
    [name, email, phone, regularity])
    .then(() => response.send(`Client added!`))
    .catch(error => response.status(500).send(error.message));
});

app.get('/ClientPage/get/:id', (request, response) => {
  db.execute('SELECT * FROM Clients WHERE id = ?', [request.params.id])
    .then(([rows]) => response.json(rows[0]))
    .catch(error => response.status(500).send(error.message));
});

app.put('/ClientPage/update/:id', (request, response) => {
  const { name, email, phone, regularity } = request.body;
  db.execute(
    'UPDATE Clients SET name = ?, email = ?, phone = ?, regularity = ? WHERE id = ?', 
    [name, email, phone, regularity, request.params.id]
  )
    .then(() => response.send(`Client updated!`))
    .catch(error => response.status(500).send(error.message));
});

app.delete('/ClientPage/delete/:id', (request, response) => {
  db.execute('DELETE FROM Clients WHERE id = ?', [request.params.id])
    .then(() => response.send(`Client deleted!`))
    .catch(error => response.status(500).send(error.message));
});

// Session Routes
app.get('/SessionPage/get', (request, response) => {
  db.execute('SELECT * FROM Sessions')
    .then(([rows]) => response.json(rows))
    .catch(error => response.status(500).send(error.message));
});

app.post('/SessionPage/create', (request, response) => {
  const { therapistId, clientId, date, notes, length } = request.body;
  db.execute('INSERT INTO Sessions (therapistId, clientId, date, notes, length) VALUES (?, ?, ?, ?, ?)', 
    [therapistId, clientId, date, notes, length])
    .then(() => response.send(`Session added!`))
    .catch(error => response.status(500).send(error.message));
});

app.get('/SessionPage/get/:id', (request, response) => {
  db.execute('SELECT * FROM Sessions WHERE id = ?', [request.params.id])
    .then(([rows]) => response.json(rows[0]))
    .catch(error => response.status(500).send(error.message));
});

app.put('/SessionPage/update/:id', (request, response) => {
  const { therapistId, clientId, date, notes, length } = request.body;
  db.execute(
    'UPDATE Sessions SET therapistId = ?, clientId = ?, date = ?, notes = ?, length = ? WHERE id = ?', 
    [therapistId, clientId, date, notes, length, request.params.id]
  )
    .then(() => response.send(`Session updated!`))
    .catch(error => response.status(500).send(error.message));
});

app.delete('/SessionPage/delete/:id', (request, response) => {
  db.execute('DELETE FROM Sessions WHERE id = ?', [request.params.id])
    .then(() => response.send(`Session deleted!`))
    .catch(error => response.status(500).send(error.message));
});

app.use((request, response) => response.status(404).send('Path Not Found'));
// Error Handling Middleware
app.use((error, request, response, next) => {
  console.error('Error:', error.message);
  response.status(500).send('Internal Server Error');
});

app.listen(port, () => console.log(`Server running on port ${port}`));