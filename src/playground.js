const { MenuItem, Entree, Dessert, Beverage, printDescriptions } = require('./restaurant-system');
const { Payment, CreditCardPayment, PayPalPayment, processPayments } = require('./payment-system');

// ------------------------------------
// --------- Restaurant System --------
// ------------------------------------

const {
  MenuItem,
  Entree,
  Dessert,
  Beverage,
  printDescriptions
} = require('./restaurant-system');

// ------------------------------------
// ---------- Payment System ----------
// ------------------------------------

const {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments
} = require('./payment-system');

// Restaurant test
const testRestaurant = () => {
  const menu = [
    new Entree('Grilled Salmon', 24, 'fish'),
    new Dessert('Chocolate Cake', 8, false),
    new MenuItem('House Salad', 12),
  ];
  printDescriptions(menu);
};

// Beverage Test
const beverage = new Beverage("Fresh Lemonade", 5, "16oz");
console.log(beverage.name);
console.log(beverage.price);
console.log(beverage.size);
console.log(beverage.getDescription());

testRestaurant();

// Payment test
const testPayment = () => {
  const payments = [
    new CreditCardPayment(250, 'Tech Store', '1234-5678-9012-3456'),
    new PayPalPayment(75, 'Online Course', 'user@email.com'),
    new Payment(100, 'Acme Corp'),
  ];

  const total = processPayments(payments);
  console.log(`Total amount processed: $${total}`);
};

testPayment();