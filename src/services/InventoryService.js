// src/services/InventoryService.js
const Sweet = require('../models/Sweet');

class InventoryService {
  constructor() {
    this.sweets = new Map(); // Using a Map for efficient lookup by sweet name
  }

  addSweet(name, price, quantity) {
    if (this.sweets.has(name)) {
      throw new Error(`Sweet with name ${name} already exists.`);
    }
    const sweet = new Sweet(name, price, quantity);
    this.sweets.set(name, sweet);
    return sweet;
  }

  getSweetByName(name) {
    return this.sweets.get(name) || null;
  }

  removeSweet(name) {
    if (!this.sweets.has(name)) {
      throw new Error(`Sweet with name ${name} not found.`);
    }
    this.sweets.delete(name);
  }

  updateSweet(name, updates) {
    const sweet = this.getSweetByName(name);
    if (!sweet) {
      throw new Error(`Sweet with name ${name} not found.`);
    }

    if (updates.price !== undefined) {
      if (typeof updates.price !== 'number' || updates.price <= 0) {
        throw new Error('Updated sweet price must be a positive number.');
      }
      sweet.price = updates.price;
    }
    if (updates.quantity !== undefined) {
      sweet.updateQuantity(updates.quantity); // Use the Sweet model's validation
    }
    // Could add more update fields as needed
  }

  decreaseStock(name, quantityToDecrease) {
    const sweet = this.getSweetByName(name);
    if (!sweet) {
      throw new Error(`Sweet with name ${name} not found.`);
    }
    if (quantityToDecrease <= 0 || !Number.isInteger(quantityToDecrease)) {
      throw new Error('Quantity to decrease must be a positive integer.');
    }
    if (sweet.quantity < quantityToDecrease) {
      throw new Error(`Not enough ${name} in stock. Current: ${sweet.quantity}, Requested: ${quantityToDecrease}`);
    }
    sweet.updateQuantity(sweet.quantity - quantityToDecrease);
  }

  increaseStock(name, quantityToIncrease) {
    const sweet = this.getSweetByName(name);
    if (!sweet) {
      throw new Error(`Sweet with name ${name} not found.`);
    }
    if (quantityToIncrease <= 0 || !Number.isInteger(quantityToIncrease)) {
      throw new Error('Quantity to increase must be a positive integer.');
    }
    sweet.updateQuantity(sweet.quantity + quantityToIncrease);
  }

  getSweetQuantity(name) {
    const sweet = this.getSweetByName(name);
    if (!sweet) {
      throw new Error(`Sweet with name ${name} not found.`);
    }
    return sweet.quantity;
  }

  listSweets() {
    return Array.from(this.sweets.values());
  }
}

module.exports = InventoryService;