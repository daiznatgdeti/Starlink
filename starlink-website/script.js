// mobile navigation toggle
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('nav ul');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    burger.classList.toggle('toggle');
});

// smooth scroll for anchor links
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            burger.classList.remove('toggle');
        }
    });
});

// reveal animations
const observerOptions = {
    threshold: 0.1
};

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
        }
    });
};

const observer = new IntersectionObserver(revealCallback, observerOptions);

document.querySelectorAll('.section, .card, .pricing-card, .step, .gallery-item').forEach(el => {
    el.classList.add('hidden');
    observer.observe(el);
});

// hide on load classes
// form handling (simple)
document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    alert('Danke für Ihre Anfrage! Wir melden uns bald.');
    e.target.reset();
});

// Leaflet map initialization
function initMap() {
    const center = [47.0502, 8.3093]; // Luzern
    const map = L.map('map').setView(center, 10);

    // dark tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 19
    }).addTo(map);

    const locations = [
        { name: 'Luzern', coords: [47.0502, 8.3093] },
        { name: 'Zug', coords: [47.1662, 8.5155] },
        { name: 'Schwyz', coords: [47.0207, 8.6522] },
        { name: 'Nidwalden', coords: [46.9594, 8.3661] },
        { name: 'Obwalden', coords: [46.8779, 8.2512] },
        { name: 'Uri', coords: [46.7750, 8.6444] }
    ];

    locations.forEach(loc => {
        L.marker(loc.coords).addTo(map)
            .bindPopup('Starlink Installation Service Area');
    });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMap);
} else {
    initMap();
}