// Simple interaction for Shop Now button
document.querySelector('.shop-now').addEventListener('click', function() {
    window.scrollTo({
        top: document.querySelector('#product-grid').offsetTop - 80,
        behavior: 'smooth'
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.padding = '10px 10%';
    } else {
        nav.style.padding = '20px 10%';
    }
});