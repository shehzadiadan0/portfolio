// =============================================
//  BAG STORE - ADMIN PANEL JAVASCRIPT
//  File: admin.js
// =============================================

// ----- CREDENTIALS -----
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';

// ----- PAGE TITLES -----
const pageTitles = {
    dashboard : 'Dashboard',
    products  : 'Products',
    orders    : 'Orders',
    customers : 'Customers',
    settings  : 'Settings'
};

// =============================================
//  LOGIN FUNCTION
// =============================================
function doLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorEl  = document.getElementById('login-error');

    if (username === ADMIN_USER && password === ADMIN_PASS) {
        // Hide login, show admin panel
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('admin-panel').style.display  = 'block';

        // Set current date in top bar
        const now = new Date();
        document.getElementById('cur-date').textContent = now.toLocaleDateString('en-US', {
            weekday : 'short',
            month   : 'short',
            day     : 'numeric',
            year    : 'numeric'
        });
    } else {
        // Show error message
        errorEl.style.display = 'block';
        setTimeout(() => {
            errorEl.style.display = 'none';
        }, 2500);
    }
}

// =============================================
//  LOGOUT FUNCTION
// =============================================
function doLogout() {
    document.getElementById('admin-panel').style.display  = 'none';
    document.getElementById('login-screen').style.display = 'flex';

    // Clear input fields
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
}

// =============================================
//  PAGE NAVIGATION
// =============================================
function showPage(pageId, clickedItem) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(function(page) {
        page.classList.remove('active');
    });

    // Remove active from all nav items
    document.querySelectorAll('.nav-item').forEach(function(item) {
        item.classList.remove('active');
    });

    // Show selected page
    document.getElementById('page-' + pageId).classList.add('active');

    // Mark nav item as active
    clickedItem.classList.add('active');

    // Update top bar title
    document.getElementById('page-title').textContent = pageTitles[pageId];
}

// =============================================
//  TOAST NOTIFICATION
// =============================================
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(function() {
        toast.classList.remove('show');
    }, 2200);
}

// =============================================
//  KEYBOARD: PRESS ENTER TO LOGIN
// =============================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const loginScreen = document.getElementById('login-screen');
        if (loginScreen.style.display !== 'none') {
            doLogin();
        }
    }
});

// =============================================
//  SEARCH BAR LIVE FILTER (Products Table)
// =============================================
document.addEventListener('DOMContentLoaded', function() {

    // Find all search inputs
    const searchInputs = document.querySelectorAll('.search-bar input');

    searchInputs.forEach(function(input) {
        input.addEventListener('input', function() {
            const query = this.value.toLowerCase();

            // Find the closest table in the same section
            const section = this.closest('.page') || document.body;
            const rows    = section.querySelectorAll('.data-table tbody tr');

            rows.forEach(function(row) {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(query) ? '' : 'none';
            });
        });
    });

});