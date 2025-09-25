// src/models/Order.js
const OrderItem = require('./OrderItem');

class Order {
    constructor() {
        this.items = [];
    }

    addItem(sweet, quantity) {
        const item = new OrderItem(sweet, quantity);
        this.items.push(item);
    }

    listItems() {
        return this.items.map(item => ({
            name: item.sweet.name,
            price: item.sweet.price,
            quantity: item.quantity,
            total: item.getTotalPrice()
        }));
    }

    calculateTotal() {
        return this.items.reduce((sum, item) => sum + item.getTotalPrice(), 0);
    }

    generateReceipt() {
        let receipt = "===== Sweet Shop Receipt =====\n";
        this.items.forEach(item => {
            receipt += `${item.sweet.name} x ${item.quantity} = ₹${item.getTotalPrice()}\n`;
        });
        receipt += "-----------------------------\n";
        receipt += `Total: ₹${this.calculateTotal()}\n`;
        receipt += "=============================\n";
        return receipt;
    }
}

module.exports = Order;
