


// Select HTML Element SELECT HTML ELEMENTS


const productNameInput = document.getElementById('product-name');

const productPriceInput = document.getElementById('product-price');
 const addProductButton = document.getElementById('add-product');

const cart = document.getElementById('cart');

const totalPriceSpan = document.getElementById('total-price');


// Shopping Cart Totals 

let totalPrice = 0;

// ------------------------------
// Function to update the total price 
// -------------------------------


function updateTotalPrice(amount) {
    totalPrice += amount;
    totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// ---------------------------------------
// Function to update product quantity 
// ----------------------------------------

function updateQuantity(event) {

    const item = event.target.closest('li');

    const price = parseFloat(item.dataset.price);

    const oldQuantity = parseInt(item.dataset.quantity);

    let newQuantity = parseInt(event.target.value);

    // Make sure quantity is a valid positive integer
    if (!Number.isInteger(newQuantity) || newQuantity < 1) {
        newQuantity = 1;
        event.target.value = 1;
    }

    // Calculate the quantity difference
    const quantityDifference = newQuantity - oldQuantity;

    // Calculate the price difference
    const priceDifference = quantityDifference * price;

    // Store the new quantity
    item.dataset.quantity = newQuantity;

    // Update the cart total
    updateTotalPrice(priceDifference);

    // Update the product subtotal
    const subtotalDisplay = item.querySelector('.subtotal');

    subtotalDisplay.textContent =
        `Subtotal: $${(price * newQuantity).toFixed(2)}`;
}

// -----------------------------------------
// Function to remove an Item 
// -----------------------------------------

function removeItem(event) {

    const item = event.target.closest('li');

    const price = parseFloat(item.dataset.price);

    const quantity = parseInt(item.dataset.quantity);

    const subtotal = price * quantity;

    updateTotalPrice(-subtotal);

    item.remove();
}

// --------------------------------------
// Add product functionality: ADD PRODUCT FUNCTIONALITY
// --------------------------------------

addProductButton.addEventListener('click', function() {

    // Get product name and price
    const productName = productNameInput.value.trim();

    const productPrice = parseFloat(productPriceInput.value);

    // Validate product name
    if (productName === "") {
        alert("Please enter a product name.");
        return;
    }

    // Validate product price
    if (!Number.isFinite(productPrice) || productPrice <= 0) {
        alert("Please enter a valid price greater than zero.");
        return;
    }

    // Create a new list item
    const cartItem = document.createElement('li');

    cartItem.className = 'cart-item';

    // Store the product price and initial quantity
    cartItem.dataset.price = productPrice;

    cartItem.dataset.quantity = 1;

    // Create product details
    const productDetails = document.createElement('span');

    productDetails.textContent =
        `${productName} - $${productPrice.toFixed(2)}`;

    // Create quantity input
    const quantityInput = document.createElement('input');

    quantityInput.type = 'number';

    quantityInput.min = 1;

    quantityInput.step = 1;

    quantityInput.value = 1;

    quantityInput.className = 'quantity-input';

    quantityInput.addEventListener('change', updateQuantity);

    // Create subtotal display
    const subtotalDisplay = document.createElement('span');

    subtotalDisplay.className = 'subtotal';

    subtotalDisplay.textContent =
        `Subtotal: $${productPrice.toFixed(2)}`;

    // Create Remove button
    const removeButton = document.createElement('button');

    removeButton.textContent = 'Remove';

    removeButton.type = 'button';

    removeButton.addEventListener('click', removeItem);

    // Add elements to the product list item
    cartItem.appendChild(productDetails);

    cartItem.appendChild(quantityInput);

    cartItem.appendChild(subtotalDisplay);

    cartItem.appendChild(removeButton);


    // Add product to shopping cart
    cart.appendChild(cartItem);


    // Update total price
    updateTotalPrice(productPrice);


    // Clear input fields
    productNameInput.value = "";


    productPriceInput.value = "";


    productNameInput.focus();

});

