class ReservationService {
  #patientNumber = 0;

  constructor(inventory, roomFactory) {
    this.inventory = inventory;
    this.roomFactory = roomFactory;
  }

  getAvailability() {
    const availability = {};
    for (const type of this.roomFactory.types) {
      const room = this.roomFactory.create(type);
      availability[type] = this.inventory.availableFor(room);
    }
    return availability;
  }

  reserveRoom(type) {
    const room = this.roomFactory.create(type);
    if (!room) {
      return { success: false, message: 'Invalid room type.', availability: this.getAvailability() };
    }

    if (!this.inventory.reserve(room)) {
      return {
        success: false,
        message: 'Sorry, no rooms could be reserved.',
        availability: this.getAvailability()
      };
    }

    this.#patientNumber++;
    return {
      success: true,
      patientId: 'P' + String(this.#patientNumber).padStart(3, '0'),
      message: room.confirmation(),
      availability: this.getAvailability()
    };
  }
}

module.exports = ReservationService;
