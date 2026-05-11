// Navbar effect on scroll
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Basic alert for Buy Button
const buttons = document.querySelectorAll('.buy-btn');
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Product added to your cart successfully!');
    });
});