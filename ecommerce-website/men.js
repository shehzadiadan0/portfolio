// Simple Cart Logic
let count = 0;
const cartDisplay = document.querySelector('.cart-count');
const buttons = document.querySelectorAll('.add-btn');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        count++;
        cartDisplay.innerText = count;
        alert("Item added to your shopping bag!");
    });
});