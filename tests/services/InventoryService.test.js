// tests/services/InventoryService.test.js
const InventoryService = require('../../src/services/InventoryService');
const Sweet = require('../../src/models/Sweet');

describe('InventoryService', () => {
  let inventory;

  beforeEach(() => {
    inventory = new InventoryService();
  });

  test('should add a new sweet to the inventory', () => {
    inventory.addSweet('Ladoo', 10, 100);
    const sweet = inventory.getSweetByName('Ladoo');
    expect(sweet).toBeInstanceOf(Sweet);
    expect(sweet.name).toBe('Ladoo');
    expect(sweet.price).toBe(10);
    expect(sweet.quantity).toBe(100);
  });

  test('should throw error if adding a sweet with existing name', () => {
    inventory.addSweet('Jalebi', 15, 50);
    expect(() => inventory.addSweet('Jalebi', 20, 30)).toThrow('Sweet with name Jalebi already exists.');
  });

  test('should get a sweet by name', () => {
    inventory.addSweet('Gulab Jamun', 20, 75);
    const sweet = inventory.getSweetByName('Gulab Jamun');
    expect(sweet.name).toBe('Gulab Jamun');
  });

  test('should return null if sweet is not found by name', () => {
    const sweet = inventory.getSweetByName('NonExistentSweet');
    expect(sweet).toBeNull();
  });

  test('should remove a sweet from the inventory', () => {
    inventory.addSweet('Peda', 12, 60);
    expect(inventory.getSweetByName('Peda')).not.toBeNull();
    inventory.removeSweet('Peda');
    expect(inventory.getSweetByName('Peda')).toBeNull();
  });

  test('should throw error if removing a non-existent sweet', () => {
    expect(() => inventory.removeSweet('NonExistentSweet')).toThrow('Sweet with name NonExistentSweet not found.');
  });

  test('should update an existing sweet\'s price and quantity', () => {
    inventory.addSweet('Barfi', 25, 40);
    inventory.updateSweet('Barfi', { price: 30, quantity: 50 });
    const sweet = inventory.getSweetByName('Barfi');
    expect(sweet.price).toBe(30);
    expect(sweet.quantity).toBe(50);
  });

  test('should only update specified properties of a sweet', () => {
    inventory.addSweet('Kaju Katli', 50, 20);
    inventory.updateSweet('Kaju Katli', { quantity: 25 }); // Only update quantity
    const sweet = inventory.getSweetByName('Kaju Katli');
    expect(sweet.price).toBe(50); // Price should remain the same
    expect(sweet.quantity).toBe(25);
  });

  test('should throw error if updating a non-existent sweet', () => {
    expect(() => inventory.updateSweet('NonExistentSweet', { price: 10 })).toThrow('Sweet with name NonExistentSweet not found.');
  });

  test('should list all sweets in the inventory', () => {
    inventory.addSweet('Rasgulla', 18, 90);
    inventory.addSweet('Sandesh', 22, 30);
    const allSweets = inventory.listSweets();
    expect(allSweets.length).toBe(2);
    expect(allSweets[0].name).toBe('Rasgulla');
    expect(allSweets[1].name).toBe('Sandesh');
  });

  test('should list an empty array if no sweets are in inventory', () => {
    const allSweets = inventory.listSweets();
    expect(allSweets).toEqual([]);
  });

  test('should decrease sweet quantity on successful stock removal', () => {
    inventory.addSweet('Chocolate Bar', 50, 10);
    inventory.decreaseStock('Chocolate Bar', 3);
    const sweet = inventory.getSweetByName('Chocolate Bar');
    expect(sweet.quantity).toBe(7);
  });

  test('should increase sweet quantity on successful stock addition', () => {
    inventory.addSweet('Peanut Brittle', 30, 5);
    inventory.increaseStock('Peanut Brittle', 10);
    const sweet = inventory.getSweetByName('Peanut Brittle');
    expect(sweet.quantity).toBe(15);
  });

  test('should throw error if decreasing stock below zero', () => {
    inventory.addSweet('Candy Cane', 5, 2);
    expect(() => inventory.decreaseStock('Candy Cane', 5)).toThrow('Not enough Candy Cane in stock. Current: 2, Requested: 5');
  });

  test('should throw error if decreasing stock for non-existent sweet', () => {
    expect(() => inventory.decreaseStock('NonExistentCandy', 1)).toThrow('Sweet with name NonExistentCandy not found.');
  });

  test('should throw error if increasing stock for non-existent sweet', () => {
    expect(() => inventory.increaseStock('NonExistentCandy', 1)).toThrow('Sweet with name NonExistentCandy not found.');
  });

  test('should get sweet quantity by name', () => {
    inventory.addSweet('Coconut Barfi', 20, 80);
    expect(inventory.getSweetQuantity('Coconut Barfi')).toBe(80);
  });

  test('should throw error when getting quantity of non-existent sweet', () => {
    expect(() => inventory.getSweetQuantity('Mystery Sweet')).toThrow('Sweet with name Mystery Sweet not found.');
  });
});