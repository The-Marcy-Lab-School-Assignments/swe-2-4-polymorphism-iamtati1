/* eslint-disable max-classes-per-file */
class Payment {

  constructor(amount, recipient) {
    this.amount = amount;
    this.recipient = recipient;
    this.status = "pending"; // default status
  }

  process() {
    this.status = "completed";
    return `Payment of $${this.amount} to ${this.recipient} completed`;
  }

  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`;
  }
}

const payment = new Payment(100, "Acme Corp");
console.log(payment.amount); // 100
console.log(payment.recipient); // Acme Corp
console.log(payment.status); // pending
console.log(payment.getDetails()); // $100 to Acme Corp - Status: pending
console.log(payment.process()); // Payment of $100 to Acme Corp completed
console.log(payment.status); // completed



class CreditCardPayment extends Payment {
  constructor(amount, recipient, cardNumber) {
    super(amount, recipient);
    this.cardNumber = cardNumber;
  }

  process() {
    const baseMessage = super.process();
    const last4 = this.cardNumber.slice(-4);
    return `${baseMessage} via Credit Card ****${last4}`;
  }

  getDetails() {
    const baseDetails = super.getDetails();
    const last4 = this.cardNumber.slice(-4);
    return `${baseDetails} (Card: ****${last4})`;
  }
}

const ccPayment = new CreditCardPayment(250, "Tech Store", "1234-5678-9012-3456");
console.log(ccPayment.cardNumber); // 1234-5678-9012-3456
console.log(ccPayment.process()); // Payment of $250 to Tech Store completed via Credit Card ****3456
console.log(ccPayment.getDetails()); // $250 to Tech Store - Status: completed (Card: ****3456)


class PayPalPayment extends Payment {
  constructor(amount, recipient, email) {
    super(amount, recipient);
    this.email = email;
  }

  process() {
    const base = super.process();
    return `${base} via PayPal (${this.email})`;
  }

  getDetails() {
    const base = super.getDetails();
    return `${base} (PayPal: ${this.email})`;
  }
}
const paypal = new PayPalPayment(75, "Online Course", "user@email.com");
console.log(paypal.email); // user@email.com
console.log(paypal.process()); // Payment of $75 to Online Course completed via PayPal (user@email.com)
console.log(paypal.getDetails()); // $75 to Online Course - Status: completed (PayPal: user@email.com)

function processPayments(payments) {
  let total = 0;

  for (const payment of payments) {
    console.log(payment.getDetails());
    console.log(payment.process());
    total += payment.amount;
  }

  return total;
}
const testPayment = () => {
  const payments = [
    new CreditCardPayment(250, 'Tech Store', '1234-5678-9012-3456'),
    new PayPalPayment(75, 'Online Course', 'user@email.com'),
    new Payment(100, 'Acme Corp'),
  ];

  const total = processPayments(payments);
  console.log(total);
};

testPayment();

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
