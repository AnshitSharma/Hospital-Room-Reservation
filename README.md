# Hospital Room Reservation

A React and Node.js application for reserving Normal, Oxygen and ICU rooms based on available equipment.

## Run locally

Use Node.js 22.12 or newer. From the extracted project folder, run

```sh
cd frontend
npm ci
npm run build
cd ../backend
npm ci
npm test
npm start
```

Open http://localhost:3000. Express serves the React build and both API routes. Restarting the server resets the in-memory inventory and patient IDs.

## Reservation logic

RoomFactory creates a Room with the supplies required for one patient. Inventory checks the physical rooms and the number of complete equipment sets before deducting anything. ReservationService receives the factory and inventory through its constructor, assigns a patient ID after a successful booking and returns the updated counts.

The hospital starts with 20 ICU rooms and 16 ventilators, so only 16 ICUs are available. Oxygen rooms and ICUs share cylinders and recliner beds. After 16 ICU bookings, 94 cylinders remain, enough for 47 Oxygen rooms.
