// tests/models/Sweet.test.js
const Sweet = require('../../src/models/Sweet');

describe('Sweet', () => {
  test('should create a sweet with name, price, and quantity', () => {
    const sweet = new Sweet('Ladoo', 10, 100);
    expect(sweet.name).toBe('Ladoo');
    expect(sweet.price).toBe(10);
    expect(sweet.quantity).toBe(100);
  });

  // NEW TESTS START HERE
  test('should throw error if name is missing', () => {
    expect(() => new Sweet(null, 10, 100)).toThrow('Sweet name cannot be empty.');
    expect(() => new Sweet('', 10, 100)).toThrow('Sweet name cannot be empty.');
  });

  test('should throw error if price is not a positive number', () => {
    expect(() => new Sweet('Ladoo', -10, 100)).toThrow('Sweet price must be a positive number.');
    expect(() => new Sweet('Ladoo', 0, 100)).toThrow('Sweet price must be a positive number.');
    expect(() => new Sweet('Ladoo', 'abc', 100)).toThrow('Sweet price must be a positive number.');
  });

  test('should throw error if quantity is not a non-negative integer', () => {
    expect(() => new Sweet('Ladoo', 10, -5)).toThrow('Sweet quantity must be a non-negative integer.');
    expect(() => new Sweet('Ladoo', 10, 5.5)).toThrow('Sweet quantity must be a non-negative integer.');
    expect(() => new Sweet('Ladoo', 10, 'abc')).toThrow('Sweet quantity must be a non-negative integer.');
  });

  test('should update quantity correctly', () => {
    const sweet = new Sweet('Jalebi', 15, 50);
    sweet.updateQuantity(20);
    expect(sweet.quantity).toBe(20);
  });

  test('should throw error if updated quantity is negative', () => {
    const sweet = new Sweet('Jalebi', 15, 50);
    expect(() => sweet.updateQuantity(-10)).toThrow('Quantity must be a non-negative integer.');
  });
  // NEW TESTS END HERE
});