const ordersContainer =
document.getElementById("ordersContainer");

const orders =
JSON.parse(localStorage.getItem("orders")) || [];

if(orders.length === 0){

    ordersContainer.innerHTML =
    "<h2 style='text-align:center;margin-top:30px;'>No Orders Yet 📦</h2>";

}else{

    orders.forEach((order,index)=>{

        let productList = "";

        order.products.forEach(product=>{

            productList += `
                <li>
                    ${product.name} - ₹${product.price}
                </li>
            `;
        });

        ordersContainer.innerHTML += `
        <div class="card"
        style="padding:20px;margin:20px;">

            <h2>Order #${index+1}</h2>

            <p>
                <strong>Name:</strong>
                ${order.customerName}
            </p>

            <p>
                <strong>Email:</strong>
                ${order.customerEmail}
            </p>

            <p>
                <strong>Date:</strong>
                ${order.date}
            </p>

            <h3>Products:</h3>

            <ul>
                ${productList}
            </ul>

        </div>
        `;
    });
}