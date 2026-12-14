import React, { useEffect, useState } from 'react';

const roomNames = { normal: 'Normal', oxygen: 'Oxygen', icu: 'ICU' };

export default function App() {
  const [availability, setAvailability] = useState(null);
  const [roomType, setRoomType] = useState('');
  const [result, setResult] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/availability')
      .then(response => response.json())
      .then(setAvailability)
      .catch(() => setResult({ message: 'Could not load availability. Refresh to try again.' }));
  }, []);

  async function reserve(event) {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await fetch('/api/reserve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomType })
      });
      const data = await response.json();
      setAvailability(data.availability);
      setResult(data);
    } catch {
      setResult({ message: 'Could not confirm the reservation. Refresh to check availability.' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <main>
      <header>
        <span className="cross" aria-hidden="true" />
        <h1>Hospital Room Reservation</h1>
      </header>

      <section aria-live="polite">
        <h2>Room availability</h2>
        <div className="rooms">
          {Object.keys(roomNames).map(type => (
            <article key={type} className={type}>
              <h3>{roomNames[type]} Rooms</h3>
              <strong>{availability ? availability[type] || 'N/A' : '—'}</strong>
              <span>{availability?.[type] === 0 ? 'Unavailable' : 'Available'}</span>
              <img src={'/' + type + '.svg'} alt="" />
            </article>
          ))}
        </div>
      </section>

      <form onSubmit={reserve}>
        <h2>Reserve a room</h2>
        <p>Select the room type recommended by the healthcare worker.</p>
        <label htmlFor="room">Room type</label>
        <div className="controls">
          <select id="room" required value={roomType} disabled={saving}
            onChange={event => {
              setRoomType(event.target.value);
              setResult(null);
            }}>
            <option value="" disabled>Select room type</option>
            <option value="normal">Normal Room</option>
            <option value="oxygen">Oxygen Room</option>
            <option value="icu">ICU Room</option>
          </select>
          <button disabled={saving || !availability}>
            {saving ? 'Reserving…' : 'Reserve Room'}
          </button>
        </div>
        <div role="status">
          {result && (
            <div className={result.success ? 'success' : 'error'}>
              {result.patientId && <b>Patient ID {result.patientId}</b>}
              {result.message}
            </div>
          )}
        </div>
      </form>
    </main>
  );
}
