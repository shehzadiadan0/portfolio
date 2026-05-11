let count = 0;
const cartDisplay = document.querySelector('.cart-count');
const addButtons = document.querySelectorAll('.add-btn');

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        count++;
        cartDisplay.innerText = count;
        alert("Beautiful choice! Added to your bag.");
    });
});