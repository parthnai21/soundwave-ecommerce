let cardcount=0;

function addtocart(){
    cardcount++
 document.getElementById('cart-card').innerText=cardcount;
}


const buttons = document.querySelectorAll(".add-cart-btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const product = {
            name: button.dataset.name,
            price: button.dataset.price
        };

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Product added to cart!");
    });
});