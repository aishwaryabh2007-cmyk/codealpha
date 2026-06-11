const products = [
{
    name: "Laptop",
    price: 50000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
},
{
    name: "Smart Phone",
    price: 20000,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
},
{
    name: "Headphones",
    price: 3000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
},
{
    name: "Smart Watch",
    price: 4000,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500"
},
{
    name: "Camera",
    price: 25000,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
},
{
    name: "Gaming Mouse",
    price: 1500,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
}
];

const productDiv = document.getElementById("products");

function displayProducts(productList){

    productDiv.innerHTML = "";

    productList.forEach(product => {

        productDiv.innerHTML += `
        <div class="card">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <button onclick="addToCart('${product.name}', ${product.price})">
                Add to Cart
            </button>

            <button onclick="addToWishlist('${product.name}', ${product.price})">
                ❤️ Wishlist
            </button>

        </div>
        `;
    });
}

function searchProducts(){

    const searchValue =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

    const filteredProducts =
    products.filter(product =>
        product.name
        .toLowerCase()
        .includes(searchValue)
    );

    displayProducts(filteredProducts);
}

function addToCart(name, price){

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name,
        price
    });

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert(name + " added to cart!");
}

function addToWishlist(name, price){

    let wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];

    wishlist.push({
        name,
        price
    });

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    alert(name + " added to wishlist ❤️");
}

displayProducts(products);