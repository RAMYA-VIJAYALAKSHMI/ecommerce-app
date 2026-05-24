let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id){

  const product = products.find(p => p.id === id);

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  alert("Product Added!");
}

function updateCartCount(){

  document.getElementById("cartCount").textContent =
    cart.length;
}