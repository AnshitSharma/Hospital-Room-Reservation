const Room = require('./Room');

const definitions = {
  normal: {
    name: 'Normal',
    requirements: { 'flat bed': 1, 'normal mask': 2 }
  },
  oxygen: {
    name: 'Oxygen',
    requirements: { 'oxygen cylinder': 2, 'recliner bed': 1, 'non-rebreather mask': 2 }
  },
  icu: {
    name: 'ICU',
    requirements: { ventilator: 1, 'oxygen cylinder': 1, 'recliner bed': 1 }
  }
};

class RoomFactory {
  static types = Object.keys(definitions);

  static create(type) {
    if (!this.types.includes(type)) return null;
    const { name, requirements } = definitions[type];
    return new Room(type, name, requirements);
  }
}

module.exports = RoomFactory;
