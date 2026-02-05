// =======================
// Newsletter Subscribe
// =======================
const subscribeBtn = document.getElementById('subscribe-btn');

subscribeBtn.addEventListener('click', function () {
  alert("Thank you for subscribing.");
});

// =======================
// Cart Logic
// =======================
let cart = [];

const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
const viewCartBtn = document.getElementById('viewcartBtn');
const clearCartButton = document.getElementById('clear-cart-btn');

// Add to Cart
addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    const product = button.dataset.product;
    const price = parseFloat(button.dataset.price);

    cart.push({ product, price });

    alert(`${product} added to the cart.`);
  });
});

// View Cart
viewCartBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  let message = "🛒 Your Cart:\n\n";
  let total = 0;

  cart.forEach((item, index) => {
    message += `${index + 1}. ${item.product} - $${item.price.toFixed(2)}\n`;
    total += item.price;
  });

  message += `\nTotal: $${total.toFixed(2)}`;

  alert(message);
});

// Clear Cart
clearCartButton.addEventListener('click', () => {
  cart = [];
  alert("Cart cleared.");
});

// =======================
// Process Order
// =======================
const processOrderBtn = document.querySelector('#process-order-btn');

processOrderBtn.addEventListener('click', function () {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  alert("Thank you for your order!");
  cart = [];
});

// =======================
// Contact Form
// =======================
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault(); // Prevents the form from actually submitting
  alert("Thank you for your message!");
  contactForm.reset(); // Optional: clears the form after submission
});

document.addEventListener("DOMContentLoaded", function() {
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get input values
    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const message = contactForm.querySelector('textarea').value.trim();

    // Create an object to store
    const feedback = {
      name: name,
      email: email,
      message: message,
      date: new Date().toLocaleString()
    };

    // Get existing feedback from localStorage
    let feedbackList = JSON.parse(localStorage.getItem("feedbackList")) || [];

    // Add new feedback
    feedbackList.push(feedback);

    // Save back to localStorage
    localStorage.setItem("feedbackList", JSON.stringify(feedbackList));

    // Alert personalized message
    alert(`Thank you for your message, ${name}!`);

    // Clear form
    contactForm.reset();
  });
});

document.addEventListener("DOMContentLoaded", function() {
  const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
  const viewCartButton = document.getElementById('viewcartBtn');
  const clearCartButton = document.getElementById('clear-cart-btn');

  // Initialize cart if empty
  if(!sessionStorage.getItem("cart")) {
    sessionStorage.setItem("cart", JSON.stringify([]));
  }

  // Add items to cart
  addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
      const product = button.dataset.product;
      const price = parseFloat(button.dataset.price);

      let cart = JSON.parse(sessionStorage.getItem("cart"));
      cart.push({ product, price });
      sessionStorage.setItem("cart", JSON.stringify(cart));

      alert(`${product} added to cart!`);
    });
  });

  // View current cart items
  viewCartButton.addEventListener('click', () => {
    let cart = JSON.parse(sessionStorage.getItem("cart"));
    if(cart.length === 0){
      alert("Your cart is empty.");
      return;
    }

    let output = "Current Cart Items:\n\n";
    let total = 0;
    cart.forEach((item, index) => {
      output += `${index + 1}. ${item.product} - $${item.price.toFixed(2)}\n`;
      total += item.price;
    });
    output += `\nTotal: $${total.toFixed(2)}`;
    alert(output);
  });

  // Clear cart
  clearCartButton.addEventListener('click', () => {
    sessionStorage.setItem("cart", JSON.stringify([]));
    alert("Cart cleared.");
  });
});



