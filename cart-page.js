const cartItems = document.getElementById("cart-items");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.forEach(product => {

    cartItems.innerHTML += `
        <div class="card mb-3">
            <div class="card-body">
                <h5>${product.name}</h5>
                <p>${product.price}</p>
                
            </div>
        </div>

    `;


});

let total = 0;

cart.forEach(product => {
    total += Number(product.price);
});

cartItems.innerHTML += `
    <h3 class="mt-4">
        Total:$${total}
    </h3>
`;

function clearcart (){
    alert("Are You Sure ??")
  cartItems.innerHTML=""

    localStorage.removeItem('cart')
  
}
if (cart.length===0) {
     cartItems.innerHTML = `
        <div class="alert alert-warning">
            Your cart is empty.
        </div>
    `;
    
}

