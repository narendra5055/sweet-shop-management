// src/models/OrderItem.js
class OrderItem {
    constructor(sweet, quantity) {
        if (!sweet) throw new Error("Sweet is required");
        if (quantity <= 0) throw new Error("Quantity must be positive");

        this.sweet = sweet;
        this.quantity = quantity;
    }

    getTotalPrice() {
        return this.sweet.price * this.quantity;
    }
}

module.exports = OrderItem;
