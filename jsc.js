
// Product Details
let products = [
    {id: 1, name: "Men T-Shirt", price: 499},
    {id: 2, name: "Women Dress", price: 899},
    {id: 3, name: "Shoes", price: 1299},
    {id: 4, name: "Jeans", price: 999}
];

let cart = [];
let wishlist = [];
let orders = [];

// Display Products
function displayProducts(items) {
    let view = document.getElementById("view");

    view.innerHTML = "<h2>Our Products</h2><div class='products'>";

    items.forEach(product => {
        view.innerHTML += `
            <div class="product-card">
                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
                <button onclick="addToWishlist(${product.id})">
                    Wishlist
                </button>
            </div>
        `;
    });

    view.innerHTML += "</div>";
}

// Search Products
document.getElementById("search").addEventListener("submit", function(e) {
    e.preventDefault();

    let search = document.getElementById("q").value.toLowerCase();

    let result = products.filter(p =>
        p.name.toLowerCase().includes(search)
    );

    displayProducts(result);
});

// Add to Cart
function addToCart(id) {
    let product = products.find(p => p.id === id);

    if (product) {
        cart.push(product);
        alert("Product added to cart!");
    }
}

// Add to Wishlist
function addToWishlist(id) {
    let product = products.find(p => p.id === id);

    if (product && !wishlist.some(p => p.id === id)) {
        wishlist.push(product);
        alert("Added to Wishlist!");
    }
}

// View Cart
function showCart() {
    let total = cart.reduce((sum, p) => sum + p.price, 0);

    document.getElementById("view").innerHTML = `
        <h2>Shopping Cart</h2>
        ${cart.map(p => `<p>${p.name} - ₹${p.price}</p>`).join("")}
        <h3>Total: ₹${total}</h3>
        <button onclick="placeOrder()">Place Order</button>
    `;
}

// View Wishlist
function showWishlist() {
    document.getElementById("view").innerHTML =
        "<h2>My Wishlist</h2>" +
        wishlist.map(p =>
            `<p>${p.name} - ₹${p.price}</p>`
        ).join("");
}

// Place Order
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    orders.push({
        items: [...cart],
        total: cart.reduce((sum, p) => sum + p.price, 0)
    });

    cart = [];

    alert("Order placed successfully!");
    showOrders();
}

// View Orders
function showOrders() {
    let view = document.getElementById("view");

    view.innerHTML = "<h2>My Orders</h2>";

    orders.forEach((order, index) => {
        view.innerHTML += `
            <h3>Order ${index + 1}</h3>
            <p>Total: ₹${order.total}</p>
        `;
    });
}

// Navigation
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        if (this.textContent.trim() === "Cart") showCart();
        if (this.textContent.trim() === "Wishlist") showWishlist();
        if (this.textContent.trim() === "Orders") showOrders();
    });
});

// Initial Display
displayProducts(products);
