// Fetch products and display
async function loadProducts() {
  try {
    let response = await fetch("https://fakestoreapi.com/products");
    let products = await response.json();

    let container = document.getElementById("products");
    container.innerHTML = "";

    products.forEach((product) => {
      let card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p class="price">$${product.price}</p>
        <p>${product.category}</p>
      `;

      container.appendChild(card);
    });
  } catch (error) {
    console.log("Error:", error);
  }
}

loadProducts();
