// app.js
const InventoryService = require('./src/services/InventoryService');
const Sweet = require('./src/models/Sweet');
const Order = require('./src/models/Order');

const inventory = new InventoryService();

// --- Step 1: Add sweets to inventory ---
console.log("=== Inventory Setup ===");
inventory.addSweet('Ladoo', 10, 100);
inventory.addSweet('Jalebi', 15, 50);
inventory.addSweet('Gulab Jamun', 20, 75);
console.log("Current Inventory:", inventory.listSweets());

// --- Step 2: Create an order ---
console.log("\n=== Creating an Order ===");
const ladoo = inventory.getSweetByName('Ladoo');
const jalebi = inventory.getSweetByName('Jalebi');

const order = new Order();
order.addItem(ladoo, 5);   // Buy 5 ladoos
order.addItem(jalebi, 3);  // Buy 3 jalebis

// --- Step 3: Show order items ---
console.log("Order Items:");
console.log(order.listItems());

// --- Step 4: Show order total ---
console.log("Order Total: ₹" + order.calculateTotal());

// --- Step 5: Generate and print receipt ---
console.log("\nReceipt:\n");
console.log(order.generateReceipt());
