const express = require('express');
const path = require('node:path');
const Inventory = require('./Inventory');
const RoomFactory = require('./RoomFactory');
const ReservationService = require('./ReservationService');

const app = express();
const reservations = new ReservationService(new Inventory(), RoomFactory);
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/dist')));

app.get('/api/availability', (req, res) => {
  res.json(reservations.getAvailability());
});

app.post('/api/reserve', (req, res) => {
  const type = req.body?.roomType;
  const result = reservations.reserveRoom(typeof type === 'string' ? type.toLowerCase() : '');
  res.status(result.success ? 200 : 400).json(result);
});

app.listen(3000, () => console.log('Hospital reservations at http://localhost:3000'));
