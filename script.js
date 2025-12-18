// Data for Services and Products
const services = [
    { name: "PPF & Custom Wrapping", icon: "fas fa-shield-alt" },
    { name: "Smart Key Programming", icon: "fas fa-key" },
    { name: "All Keys & Lock Programming", icon: "fas fa-lock" },
    { name: "Seat Covers & Matting", icon: "fas fa-chair" },
    { name: "Sound System & Entertainment", icon: "fas fa-music" },
    { name: "Tints, Shades & Lights", icon: "fas fa-sun" },
    { name: "Car Accessories & Decor", icon: "fas fa-gem" },
    { name: "Modifications & Decorations", icon: "fas fa-cogs" }
];

const products = [
    { name: "Premium MicroFiber Towel", price: "Starting from Rs 123" },
    { name: "Tissue Box Dashboard", price: "Starting from Rs 123" },
    { name: "Car Blinds", price: "Starting from Rs 123" },
    { name: "Arm Rest", price: "Starting from Rs 123" },
    { name: "Seat Back Support Cushion", price: "Starting from Rs 123" },
    { name: "Hanging Quran Locket", price: "Starting from Rs 123" },
    { name: "Hanging X Card", price: "Starting from Rs 123" },
    { name: "Dashboard Display Fragrance", price: "Starting from Rs 123" },
    { name: "Gel Fragrance", price: "Starting from Rs 123" },
    { name: "Ambient Light", price: "Starting from Rs 123" },
    { name: "Door Sun Visor", price: "Starting from Rs 123" },
    { name: "Car Curtains", price: "Starting from Rs 123" }
];

const phoneNumber = "923045519195";

// DOM Elements
const servicesContainer = document.getElementById('services-container');
const productsContainer = document.getElementById('products-container');
const mobileMenuBtn = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');
const heroBookBtn = document.getElementById('hero-book-btn');

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    renderProducts();
    setupMobileMenu();
    setupHeroButton();
    setupScrollAnimations();
});

// Helper to create WhatsApp Link
function getWALink(message) {
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

// Render Services
function renderServices() {
    services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-body">
                <i class="${service.icon}" style="font-size: 3rem; color: var(--primary-gold); margin-bottom: 20px;"></i>
                <h3 class="card-title">${service.name}</h3>
                <a href="${getWALink(`I am interested in booking: ${service.name}`)}" target="_blank" class="btn btn-primary btn-card">
                    <i class="fab fa-whatsapp"></i> Book on WhatsApp
                </a>
            </div>
        `;
        servicesContainer.appendChild(card);
    });
}

// Render Products
function renderProducts() {
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';
        // Using a generic car interior placeholder for all products as specific images weren't provided
        // In a real scenario, we would map specific images to each product
        card.innerHTML = `
            <div class="card-body">
                <div style="height: 60px; display: flex; align-items: center; justify-content: center; margin-bottom: 15px;">
                     <i class="fas fa-box-open" style="font-size: 2.5rem; color: var(--text-gray);"></i>
                </div>
                <h3 class="card-title">${product.name}</h3>
                <span class="card-price">${product.price}</span>
                <a href="${getWALink(`I want to order: ${product.name}`)}" target="_blank" class="btn btn-secondary btn-card">
                    Order on WhatsApp
                </a>
            </div>
        `;
        productsContainer.appendChild(card);
    });
}

// Mobile Menu Toggle
function setupMobileMenu() {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Hero Button Logic
function setupHeroButton() {
    if(heroBookBtn) {
        heroBookBtn.href = getWALink("Hi, I want to book a car service at home.");
    }
}

// Scroll Animations
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card, .section-title, .about-text').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Add class for visible state in CSS (dynamic injection)
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}
