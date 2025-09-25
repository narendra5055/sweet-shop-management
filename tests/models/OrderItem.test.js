// tests/models/OrderItem.test.js
const Sweet = require('../../src/models/Sweet');
const OrderItem = require('../../src/models/OrderItem');

describe("OrderItem Model", () => {
    test("should create an OrderItem with sweet and quantity", () => {
        const sweet = new Sweet("Ladoo", 10, 100);
        const orderItem = new OrderItem(sweet, 5);

        expect(orderItem.sweet.name).toBe("Ladoo");
        expect(orderItem.quantity).toBe(5);
        expect(orderItem.getTotalPrice()).toBe(50);
    });

    test("should throw error if quantity is invalid", () => {
        const sweet = new Sweet("Jalebi", 15, 50);
        expect(() => new OrderItem(sweet, 0)).toThrow("Quantity must be positive");
    });
});
