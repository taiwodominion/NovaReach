document.addEventListener('DOMContentLoaded', function() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const orderItems = document.getElementById('orderItems');
    let subtotal = 0;
    
    if (cart.length === 0) {
        orderItems.innerHTML = '<p>Your cart is empty</p>';
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            const itemElement = document.createElement('div');
            itemElement.className = 'order-item';
            itemElement.innerHTML = `
                <span>${item.name} (${item.quantity})</span>
                <span>$${itemTotal.toFixed(2)}</span>
            `;
            orderItems.appendChild(itemElement);
        });
    }
    
    const tax = subtotal * 0.1; 
    const grandTotal = subtotal + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('grandTotal').textContent = `$${grandTotal.toFixed(2)}`;
    
    const paymentForm = document.getElementById('paymentForm');
    paymentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        alert('Payment successful! Thank you for your purchase.');
        
        localStorage.removeItem('cart');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    });
});