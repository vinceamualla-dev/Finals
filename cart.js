import { products } from "./data.js"; 

let cart = [];

export const incrementCart = (product) => {
  const existing = cart.find(item => item.productName === product.productName);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  renderCart();
};

const changeQty = (name, amount) => {
  const item = cart.find(i => i.productName === name);
  if (item) {
    item.quantity += amount;
    if (item.quantity <= 0) {
      removeFromCart(cart.indexOf(item));
      return; 
    }
  }
  renderCart();
};

const removeFromCart = (index) => {
  
  if (index === -1 || !cart[index]) return;

  const name = cart[index].productName;
  cart.splice(index, 1);
  

  const pIdx = products.findIndex(p => p.productName === name);
  const btns = document.querySelectorAll(".add-button");
  
  if (btns[pIdx]) {
    btns[pIdx].innerText = "Add to Cart";
    btns[pIdx].disabled = false;
  }
  renderCart();
};

const renderCart = () => {
  const cartDisplay = document.querySelector(".cart-display");
  const totalDisplay = document.querySelector(".total-price");
  const counterDisplay = document.querySelector(".cart-quantity");
  
  
  let totalUnits = cart.reduce((acc, item) => acc + item.quantity, 0);
  counterDisplay.innerText = `Cart: ${totalUnits} items;

  if (cart.length === 0) {
    cartDisplay.innerHTML = '<p>Your cart is empty.</p>';
    totalDisplay.innerText = "0";
    return;
  }

  let html = "";
  let grandTotal = 0;`

  cart.forEach((item, index) => {
    let subtotal = item.price * item.quantity;
    grandTotal += subtotal;
    html += `
      <div class="cart-item">
        <b>${item.productName}</b><br>
        $${item.price} x ${item.quantity} = <b>$${subtotal}</b>
        <div class="cart-item-btns">
           <button class="qty-btn" data-name="${item.productName}" data-amt="1">+</button>
           <button class="qty-btn" data-name="${item.productName}" data-amt="-1">-</button>
           <button class="remove-btn" data-index="${index}">Remove</button>
        </div>
      </div>`;
  });
  
  cartDisplay.innerHTML = html;
  totalDisplay.innerText = grandTotal;

  
  cartDisplay.querySelectorAll(".qty-btn").forEach(btn => {
    btn.onclick = () => changeQty(btn.dataset.name, parseInt(btn.dataset.amt));
  });

  cartDisplay.querySelectorAll(".remove-btn").forEach(btn => {
    btn.onclick = () => removeFromCart(parseInt(btn.dataset.index));
  });
};

document.querySelector(".clear-cart").onclick = () => {
  cart = []
  
  document.querySelectorAll(".add-button").forEach(b => {
    b.innerText = "Add to Cart";
    b.disabled = false;
  });
  renderCart();
};