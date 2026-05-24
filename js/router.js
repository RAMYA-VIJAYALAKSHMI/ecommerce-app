function router(){

  const hash = window.location.hash || "#home";

  const app = document.getElementById("app");



  // HOME
  if(hash === "#home"){

    app.innerHTML = `
      <section class="hero">

        <h2>Welcome to ShopEase</h2>

        <p>Modern E-Commerce Product Catalog</p>

      </section>
    `;
  }



  // PRODUCTS
  if(hash === "#products"){

    let productHTML = "";

    products.forEach(product => {

      productHTML += `
      
        <div class="card">

          <img src="${product.image}">

          <h3>${product.name}</h3>

          <p>₹${product.price}</p>

          <button onclick="addToCart(${product.id})">
            Add to Cart
          </button>

        </div>
      `;
    });

    app.innerHTML = `
    
      <section>

        <h2>Products</h2>

        <div class="product-grid">
          ${productHTML}
        </div>

      </section>
    `;
  }



  // CART
  if(hash === "#cart"){

    let cartHTML = "";

    cart.forEach(item => {

      cartHTML += `
      
        <div class="card">

          <h3>${item.name}</h3>

          <p>₹${item.price}</p>

        </div>
      `;
    });

    app.innerHTML = `
    
      <section>

        <h2>Your Cart</h2>

        ${cartHTML}

      </section>
    `;
  }

}

window.addEventListener("hashchange", router);