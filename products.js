import { products } from "./data.js";
import { incrementCart } from "./cart.js";

let html = "";

products.forEach((product) => {
  html += `
    <div class="product-container">
      <img src="${product.image}" class="product-img" alt="${product.productName}">
      <p class="product-name">${product.productName}</p>
      <p>$${product.price}</p>
      <p style="font-size: 12px; color: ${product.isAvailable ? 'green' : 'red'}">
        ${product.isAvailable ? "Available" : "Not Available"}
      </p>
      <button class="add-button" ${!product.isAvailable ? 'disabled' : ''}>
        Add to Cart
      </button>
    </div>
  `;
});

document.getElementById("product-parent").innerHTML = html;

document.querySelectorAll(".add-button").forEach((button, index) => {
  button.onclick = () => {
    incrementCart(products[index]);
    button.innerText = "Already in cart";
    button.disabled = true;
  };
});