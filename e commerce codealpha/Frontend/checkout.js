function placeOrder(){

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const address = document.getElementById("address").value;

    if(name === "" || email === "" || address === ""){
        alert("Please fill all fields");
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    const newOrder = {
        customerName: name,
        customerEmail: email,
        address: address,
        products: cart,
        date: new Date().toLocaleString()
    };

    orders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");

    alert("🎉 Order Placed Successfully!");

    window.location.href = "orders.html";
}