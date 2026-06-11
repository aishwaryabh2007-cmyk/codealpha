const wishlistDiv =
document.getElementById("wishlistItems");

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

if(wishlist.length === 0){

    wishlistDiv.innerHTML =
    "<h2>No items in wishlist ❤️</h2>";

}else{

    wishlist.forEach(item=>{

        wishlistDiv.innerHTML += `
        <div class="card"
        style="padding:20px;margin-bottom:20px;">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
        </div>
        `;
    });
}