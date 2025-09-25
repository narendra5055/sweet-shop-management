// tests/models/Order.test.js
const Sweet = require('../../src/models/Sweet');
const Order = require('../../src/models/Order');

describe("Order Model", () => {
    let ladoo, jalebi;

    beforeEach(() => {
        ladoo = new Sweet("Ladoo", 10, 100);
        jalebi = new Sweet("Jalebi", 15, 50);
    });

    test("should add items to order", () => {
        const order = new Order();
        order.addItem(ladoo, 3);
        order.addItem(jalebi, 2);

        const items = order.listItems();
        expect(items.length).toBe(2);
        expect(items[0].total).toBe(30);
        expect(items[1].total).toBe(30);
    });

    test("should calculate total price", () => {
        const order = new Order();
        order.addItem(ladoo, 2); // 20
        order.addItem(jalebi, 1); // 15

        expect(order.calculateTotal()).toBe(35);
    });

    test("should generate a receipt", () => {
        const order = new Order();
        order.addItem(ladoo, 2);
        order.addItem(jalebi, 1);

        const receipt = order.generateReceipt();
        expect(receipt).toContain("Ladoo x 2 = ₹20");
        expect(receipt).toContain("Jalebi x 1 = ₹15");
        expect(receipt).toContain("Total: ₹35");
    });
});
