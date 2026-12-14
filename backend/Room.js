class Room {
  constructor(type, name, requirements) {
    this.type = type;
    this.name = name;
    this.requirements = requirements;
  }

  confirmation() {
    const items = Object.entries(this.requirements).map(([item, quantity]) => {
      const plural = quantity === 1 ? '' : 's';
      return `${quantity} ${item}${plural}`;
    });
    return `01 ${this.name} room (with ${items.join(' + ')}) reserved.`;
  }
}

module.exports = Room;
