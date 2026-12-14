class Inventory {
  #rooms = { normal: 50, oxygen: 50, icu: 20 };
  #resources = {
    'flat bed': 80,
    'recliner bed': 100,
    ventilator: 16,
    'oxygen cylinder': 110,
    'normal mask': 200,
    'non-rebreather mask': 120
  };

  availableFor(room) {
    let count = this.#rooms[room.type] ?? 0;
    for (const [item, quantity] of Object.entries(room.requirements)) {
      const stock = this.#resources[item] ?? 0;
      // Only complete sets of equipment can support a reservation.
      count = Math.min(count, Math.floor(stock / quantity));
    }
    return count;
  }

  reserve(room) {
    if (this.availableFor(room) === 0) return false;

    this.#rooms[room.type]--;
    for (const [item, quantity] of Object.entries(room.requirements)) {
      this.#resources[item] -= quantity;
    }
    return true;
  }
}

module.exports = Inventory;
