const test = require('node:test');
const assert = require('node:assert/strict');
const Inventory = require('./Inventory');
const RoomFactory = require('./RoomFactory');
const ReservationService = require('./ReservationService');

test('PDF examples and shared resource limits in one hospital session', () => {
  const service = new ReservationService(new Inventory(), RoomFactory);
  assert.deepEqual(service.getAvailability(), { normal: 50, oxygen: 50, icu: 16 });
  assert.equal(service.reserveRoom('invalid').success, false);

  const first = service.reserveRoom('icu');
  assert.equal(first.patientId, 'P001');
  assert.deepEqual(first.availability, { normal: 50, oxygen: 50, icu: 15 });
  assert.deepEqual(service.reserveRoom('oxygen').availability, { normal: 50, oxygen: 49, icu: 15 });

  service.reserveRoom('icu');
  for (let i = 0; i < 5; i++) service.reserveRoom('normal');
  for (let i = 0; i < 49; i++) service.reserveRoom('oxygen');
  assert.deepEqual(service.reserveRoom('oxygen'), {
    success: false,
    message: 'Sorry, no rooms could be reserved.',
    availability: { normal: 45, oxygen: 0, icu: 8 }
  });

  assert.equal(service.reserveRoom('icu').patientId, 'P058');
  for (let i = 0; i < 7; i++) service.reserveRoom('icu');
  assert.equal(service.reserveRoom('icu').success, false);
  for (let i = 0; i < 45; i++) service.reserveRoom('normal');
  assert.equal(service.reserveRoom('normal').success, false);
  assert.deepEqual(service.getAvailability(), { normal: 0, oxygen: 0, icu: 0 });
});

test('ICU bookings reduce Oxygen capacity and stop at 16 ventilators', () => {
  const service = new ReservationService(new Inventory(), RoomFactory);
  for (let i = 0; i < 15; i++) service.reserveRoom('icu');
  assert.deepEqual(service.getAvailability(), { normal: 50, oxygen: 47, icu: 1 });

  assert.equal(service.reserveRoom('icu').success, true);
  assert.equal(service.reserveRoom('icu').success, false);
  assert.deepEqual(service.getAvailability(), { normal: 50, oxygen: 47, icu: 0 });
  assert.equal(service.reserveRoom('normal').patientId, 'P017');
});

test('each confirmation lists the equipment for that room', () => {
  const service = new ReservationService(new Inventory(), RoomFactory);
  assert.equal(service.reserveRoom('normal').message,
    '01 Normal room (with 1 flat bed + 2 normal masks) reserved.');
  assert.equal(service.reserveRoom('oxygen').message,
    '01 Oxygen room (with 2 oxygen cylinders + 1 recliner bed + 2 non-rebreather masks) reserved.');
  assert.equal(service.reserveRoom('icu').message,
    '01 ICU room (with 1 ventilator + 1 oxygen cylinder + 1 recliner bed) reserved.');
});
