document.addEventListener('DOMContentLoaded', function() {
  const cartIcon = document.getElementById('cart_i');
  const cartPopup = document.getElementById('cartPopup');
  const cartItemsList = document.getElementById('cartItems');
  const cartTotalElement = document.getElementById('cartTotal');
  const buyButtons = document.querySelectorAll('.service-btn');
  
  let cart = [];
  let isCartOpen = false;

  buyButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      const courseBox = this.closest('.box');
      const courseName = courseBox.querySelector('h2').textContent;
      
      const priceElement = courseBox.querySelector('.service-price');
      const coursePrice = parseFloat(priceElement.textContent.replace('$', '')) || 0;
      
      addToCart(courseName, coursePrice);
      
      const originalText = this.textContent;
      this.textContent = 'Added!';
      setTimeout(() => {
        this.textContent = originalText;
      }, 1000);

      localStorage.setItem('cart', JSON.stringify(cart));
    });
  });

  cartIcon.addEventListener('click', function(e) {
    e.stopPropagation();

    isCartOpen = !isCartOpen;
    cartPopup.style.display = isCartOpen ? 'block' : 'none';
  });

  document.addEventListener('click', function() {
    isCartOpen = false;
    cartPopup.style.display = 'none';
  });

  cartPopup.addEventListener('click', function(e) {
    console.log('click');
    e.stopPropagation();
  });

  function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        name: name,
        price: price,
        quantity: 1
      });
    }
    
    updateCart();
    updateCartCounter();
  }

  function updateCart() {
    cartItemsList.innerHTML = '';
    
    if (cart.length === 0) {
      cartItemsList.innerHTML = '<p class="empty-cart-message">Your cart is empty</p>';
      cartTotalElement.textContent = '$0.00';
      return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
      const itemElement = document.createElement('div');
      itemElement.className = 'cart-item';
      
      const itemTotal = item.price * item.quantity;
      total += itemTotal;
      
      itemElement.innerHTML = `
        <span class="cart-item-name">${item.name} (${item.quantity})</span>
        <span class="cart-item-price">$${itemTotal.toFixed(2)}</span>
      `;
      
      cartItemsList.appendChild(itemElement);
    });
    
    cartTotalElement.textContent = `$${total.toFixed(2)}`;
    
    const checkoutBtn = document.querySelector('.checkout-btn');
    checkoutBtn.onclick = function() {
      localStorage.setItem('cart', JSON.stringify(cart));
      window.location.href = "checkout.html"; 
    };
  }

  function updateCartCounter() {
    const counter = document.querySelector('.cart-counter');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    counter.textContent = totalItems;
    
    // counter.style.display = totalItems > 0 ? 'flex' : 'none';
  }

  updateCart();
  updateCartCounter();
});