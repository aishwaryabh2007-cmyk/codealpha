const cartItemsDiv = document.getElementById("cartItems");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart(){

    cartItemsDiv.innerHTML = "";

    if(cart.length === 0){

        cartItemsDiv.innerHTML = "<h2>Your cart is empty 😔</h2>";
        return;
    }

    let total = 0;

    cart.forEach((item,index)=>{

        total += Number(item.price);

        cartItemsDiv.innerHTML += `
        <div class="card" style="padding:20px;margin-bottom:20px;">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>

            <button onclick="removeItem(${index})">
                Remove
            </button>
        </div>
        `;
    });

    cartItemsDiv.innerHTML += `
    <h2>Total Amount: ₹${total}</h2>
    `;
}

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    displayCart();
}

displayCart();