// src/models/Sweet.js
class Sweet {
  constructor(name, price, quantity) {
    if (!name || typeof name !== 'string' || name.trim() === '') {
      throw new Error('Sweet name cannot be empty.');
    }
    if (typeof price !== 'number' || price <= 0) {
      throw new Error('Sweet price must be a positive number.');
    }
    if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 0) {
      throw new Error('Sweet quantity must be a non-negative integer.');
    }

    this.name = name.trim();
    this.price = price;
    this.quantity = quantity;
  }

  updateQuantity(newQuantity) {
    if (typeof newQuantity !== 'number' || !Number.isInteger(newQuantity) || newQuantity < 0) {
      throw new Error('Quantity must be a non-negative integer.');
    }
    this.quantity = newQuantity;
  }
}

module.exports = Sweet;