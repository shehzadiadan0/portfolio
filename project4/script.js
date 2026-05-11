// Navbar scroll effect
window.addEventListener('scroll', function() {
    const header = document.getElementById('navbar');
    
    if (window.scrollY > 50) {
        // Jab user scroll karega, navbar thoda compact ho jayega
        header.style.padding = "10px 5%";
        header.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.1)";
    } else {
        // Top par wapas aane par normal ho jayega
        header.style.padding = "20px 5%";
        header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.05)";
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});