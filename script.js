
// Product Data

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "Fashion",
        price: 2499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Casual T-Shirt",
        category: "Fashion",
        price: 599,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 5,
        name: "Sunglasses",
        category: "Accessories",
        price: 799,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 6,
        name: "Backpack",
        category: "Accessories",
        price: 1299,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
];

// Cart Array

let cart = [];

// Display Products

function displayProducts(productList) {

    const container =
        document.getElementById("product-container");

    container.innerHTML = "";

    if (productList.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.forEach(product => {

        container.innerHTML += `
            <div class="product-card">

                <img src="${product.image}"
                    alt="${product.name}">

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}

// Add to Cart

function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingItem =
        cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

// Update Cart

function updateCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");

    const totalPrice =
        document.getElementById("total-price");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <span>${item.name}</span>

                <span>₹${item.price}</span>

                <button onclick="changeQuantity(${item.id}, -1)">
                    -
                </button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>

                <button onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>
        `;
    });

    cartCount.innerText = count;
    totalPrice.innerText = total;
}

// Change Quantity

function changeQuantity(id, change) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

// Remove Product

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
}

// Search Products

document.getElementById("search")
    .addEventListener("input", function() {

        const searchValue = this.value.toLowerCase();

        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchValue)
        );

        displayProducts(filteredProducts);
    });

// Category Filtering

document.querySelectorAll(".category-btn")
    .forEach(button => {

        button.addEventListener("click", function() {

            document.querySelectorAll(".category-btn")
                .forEach(btn => {
                    btn.classList.remove("active");
                });

            this.classList.add("active");

            const category = this.dataset.category;

            const filteredProducts = category === "All"
                ? products
                : products.filter(product =>
                    product.category === category
                );

            displayProducts(filteredProducts);
        });
    });

// Checkout

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

    } else {

        alert("Thank you for shopping with ShopEase!");

        cart = [];

        updateCart();
    }
}

// Load Products

displayProducts(products);
updateCart();
