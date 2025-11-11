// =========================
// Cart System
// =========================
let cart = JSON.parse(localStorage.getItem('pskCart') || '[]');
let activeDiscount = 0; // percentage discount (e.g., 10 for 10%)

// -------------------------
// Add Item to Cart
// -------------------------
function addToCart(product, price){
  const existing = cart.find(i => i.product === product);
  if(existing){
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({product, price, qty:1});
  }
  saveCart();
  updateCartUI();
}

// -------------------------
// Save Cart to localStorage
// -------------------------
function saveCart(){
  localStorage.setItem('pskCart', JSON.stringify(cart));
}

// -------------------------
// Remove Item
// -------------------------
function removeItem(index){
  cart.splice(index,1);
  saveCart();
  updateCartUI();
}

// -------------------------
// Update Quantity
// -------------------------
function changeQty(index, delta){
  if(cart[index]){
    cart[index].qty += delta;
    if(cart[index].qty < 1) cart[index].qty = 1;
    saveCart();
    updateCartUI();
  }
}

// -------------------------
// Apply Discount
// -------------------------
function applyDiscount(){
  const codeInput = document.getElementById('discountCode');
  const code = codeInput ? codeInput.value.trim() : '';
  const discountNote = document.getElementById('discountNote');

  if(!discountNote) return; // safety if page has no discount section

  if(code === "PSN10"){
    activeDiscount = 10;
    discountNote.textContent = "10% discount applied!";
  } else if(code === ""){
    activeDiscount = 0;
    discountNote.textContent = "";
  } else {
    activeDiscount = 0;
    discountNote.textContent = "Invalid code";
  }

  updateCartUI();
}

// -------------------------
// Update Cart UI
// -------------------------
function updateCartUI(){
  // ---------- Header Dropdown ----------
  const count = document.getElementById('cartCount');
  const dropdown = document.getElementById('cartDropdown');
  if(count) count.textContent = cart.reduce((sum,i)=>sum+(i.qty||1),0);

  if(dropdown){
    if(cart.length===0){
      dropdown.innerHTML = "<p class='empty-cart'>Cart is empty</p>";
    } else {
      let html = "<ul>";
      cart.forEach((item,index)=>{
        const itemTotal = item.price * item.qty;
        html += `<li>${item.product} x${item.qty} - ${itemTotal} Ksh 
        <span onclick="removeItem(${index})" class="remove-item">×</span></li>`;
      });
      html += `<li><button onclick="goToCheckout()">Checkout</button></li>`;
      html += "</ul>";
      dropdown.innerHTML = html;
    }
  }

  // ---------- Checkout Page ----------
  const checkoutUl = document.querySelector('#checkoutCart ul');
  const totalPriceEl = document.getElementById('totalPrice');

  if(checkoutUl && totalPriceEl){
    if(cart.length===0){
      checkoutUl.innerHTML = "<p class='empty-cart'>Cart is empty</p>";
      totalPriceEl.textContent = "0 Ksh";
    } else {
      let html = '';
      cart.forEach((item,index)=>{
        html += `<li class="checkout-item">
          <div class="item-info">
            <span>${item.product}</span>
            <span>
              <button onclick="changeQty(${index},-1)">-</button>
              ${item.qty}
              <button onclick="changeQty(${index},1)">+</button>
            </span>
          </div>
          <span>${item.price*item.qty} Ksh</span>
          <span onclick="removeItem(${index})" class="remove-item">×</span>
        </li>`;
      });
      checkoutUl.innerHTML = html;

      let total = cart.reduce((sum,i)=>sum+(i.qty*i.price),0);

      if(activeDiscount > 0){
        total = Math.round(total * (1 - activeDiscount/100));
      }

      totalPriceEl.textContent = total + " Ksh";
    }
  }
}

// -------------------------
// Go To Checkout
// -------------------------
function goToCheckout(){
  window.location.href = "checkout.html";
}

// -------------------------
// Cart Dropdown Toggle
// -------------------------
const cartBtn = document.getElementById('cartButton');
if(cartBtn){
  cartBtn.addEventListener('click', function(){
    const dropdown = document.getElementById('cartDropdown');
    dropdown.style.display = dropdown.style.display==='block'?'none':'block';
  });
}

// Initialize UI
updateCartUI();
