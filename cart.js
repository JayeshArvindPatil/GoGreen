<<<<<<< HEAD
 function Addcart(){
     alert("Item Added to Cart");
 }

//cart view code//////////////////////////////////////////////////////////////////////
let cart = [];  // The shopping cart array

// Add an item to the cart
function addToCart(product, price) {
    // Create a new item object
    alert("Item Added to Cart");
        const item = { product, price };
        cart.push(item);
        updateCartUI();
    // setTimeout(() => {
    //     window.location.href = 'cart.html';
    // },1000);
}

// Remove an item from the cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Update the UI to reflect the cart's current state
function updateCartUI() {
    // Get the cart items list element and total price element
    const cartItemsContainer = document.getElementById('cartItems');
    const totalPriceElement = document.getElementById('totalPrice');
    
    // Clear the current cart items
    cartItemsContainer.innerHTML = '';
    
    // Recalculate the total price
    let total = 0;
    
    // Loop through the cart and create a list item for each product
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.classList.add('cart-item');
        
        // Add the item description and a remove button
        li.innerHTML = `${item.product} - ₹${item.price} 
                        <button onclick="removeFromCart(${index})">Remove</button>`;
        cartItemsContainer.appendChild(li);
        
        // Add to the total price
        total += item.price;
    });

    // Update the total price displayed
    totalPriceElement.textContent = total;
=======
 function Addcart(){
     alert("Item Added to Cart");
 }

//cart view code//////////////////////////////////////////////////////////////////////
let cart = [];  // The shopping cart array

// Add an item to the cart
function addToCart(product, price) {
    // Create a new item object
    alert("Item Added to Cart");
        const item = { product, price };
        cart.push(item);
        updateCartUI();
    // setTimeout(() => {
    //     window.location.href = 'cart.html';
    // },1000);
}

// Remove an item from the cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Update the UI to reflect the cart's current state
function updateCartUI() {
    // Get the cart items list element and total price element
    const cartItemsContainer = document.getElementById('cartItems');
    const totalPriceElement = document.getElementById('totalPrice');
    
    // Clear the current cart items
    cartItemsContainer.innerHTML = '';
    
    // Recalculate the total price
    let total = 0;
    
    // Loop through the cart and create a list item for each product
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.classList.add('cart-item');
        
        // Add the item description and a remove button
        li.innerHTML = `${item.product} - $${item.price} 
                        <button onclick="removeFromCart(${index})">Remove</button>`;
        cartItemsContainer.appendChild(li);
        
        // Add to the total price
        total += item.price;
    });

    // Update the total price displayed
    totalPriceElement.textContent = total;
>>>>>>> 23b7d8fad2a4b68f98467752e78600d13b4c29c1
}