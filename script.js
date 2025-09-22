// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const nav = document.querySelector('.nav');

mobileMenuBtn.addEventListener('click', () => {
    nav.classList.toggle('nav-open');
    mobileMenuBtn.classList.toggle('menu-open');
});

// Close mobile menu when clicking on nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-open');
        mobileMenuBtn.classList.remove('menu-open');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        nav.classList.remove('nav-open');
        mobileMenuBtn.classList.remove('menu-open');
    }
});

// Smooth scrolling function
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth'
    });
}

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.backgroundColor = '#ffffff';
        header.style.backdropFilter = 'none';
    }
});

// Product card animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards
document.addEventListener('DOMContentLoaded', () => {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Image loading effect
    const images = document.querySelectorAll('.product-image img');
    images.forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', () => {
                img.classList.add('loaded');
            });
        }
    });
});

// Product card hover effects
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// View Details button functionality
document.querySelectorAll('.view-details-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const card = btn.closest('.product-card');
        showProductModal(card);
    });
});

// Product Modal Functionality
function showProductModal(card) {
    const modal = document.getElementById('productModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalImage = document.getElementById('modalImage');
    const modalDescription = document.getElementById('modalDescription');
    const modalSpecs = document.getElementById('modalSpecs');
    
    const title = card.querySelector('.product-title').textContent;
    const image = card.querySelector('.product-image img').src;
    
    // Product data with full descriptions and specifications
    const productData = {
        'RC Nitro Car (1/8 Scale)': {
            description: 'A radio-controlled car powered by a nitro fuel engine, offering realistic sounds and high-speed off-road performance. Ideal for hobbyists who enjoy racing and engine tuning.',
            specs: [
                { label: 'Scale', value: '1/8 scale' },
                { label: 'Max speed', value: '80km/hr' },
                { label: 'Suitable for', value: 'Off road Racing' }
            ]
        },
        'Handy (Walkie-talkie)': {
            description: 'A compact transmitter and receiver for seamless two-way amateur radio communication. Lightweight and portable, making it ideal for field use and emergency connectivity.',
            specs: [
                { label: 'Range', value: '1km' },
                { label: 'Frequency', value: '145MHz' }
            ]
        },
        'Line Follower Bot': {
            description: 'A robot that continuously detects and follows a marked line on the ground, adjusting its movement in real-time to stay on the path.',
            configuration: 'Arduino Mini Pro reads QTR-8A sensors to detect the line. Controls N20 motors (2000 rpm) via DRV8835 driver to follow the path.'
        },
        'Maze Solver Bot': {
            description: 'A robot designed to navigate and find the shortest path through a maze, using sensor feedback and algorithms to map the environment and make real-time decisions.',
            configuration: 'Arduino Nano reads TCRT5000 sensors to detect paths and obstacles. Controls N20 motors (200 rpm) via DRV8833 driver to navigate the maze.'
        },
        'AgriXcel': {
            description: 'AgriXcel is an autonomous agricultural drone that sprays crops at specific coordinates, reducing manual effort and ensuring precise application. It optimizes chemical usage, making farming more efficient and cost-effective.',
            specs: [
                { label: 'All-up weight', value: '16 kg' },
                { label: 'Payload capacity', value: '5 kg' },
                { label: 'Flight time', value: '12–15 minutes' },
                { label: 'Control range', value: '1–2 km' }
            ]
        },
        'Copter 24': {
            description: 'Copter 24 is an autonomous drone designed to carry and drop payloads at specific locations, reducing human effort and ensuring timely delivery. It is ideal for applications requiring precise and targeted payload release.',
            specs: [
                { label: 'All-up weight', value: '2 kg' },
                { label: 'Payload capacity', value: '500 g' },
                { label: 'Flight time', value: '12 minutes' },
                { label: 'Control range', value: '5 km' }
            ]
        },
        'BESS': {
            description: 'Our LFP Battery energy storage system offers a Powerful 2-kWhr capacity, providing a sample energy storage For Renewable applications. With advance LFP battery technology, our system ensures maximum energy efficiency, allowing you to optimize your energy usage and reduce wastage. The project\'s Features includes the use oF LFP battery technology, integration and control capabilities, backup power provision, and associated benefits, make it a compelling investment For the organization.',
            specs: [
                { label: 'Capacity', value: '2 kWhr' },
                { label: 'Battery Type', value: 'Lithium iron Phosphate ' },
                
            ]
        },
        'Trike': {
            description: 'The Industrial Patrolling Trike is a compact, three-wheeled electric vehicle built for rapid, low-effort movement across large sites. Its lightweight frame and tight turning radius navigate narrow aisles and corridors with ease, while long-shift electric range supports nonstop patrols, inspections, and quick response. Integrated lights and high-visibility features enable safe night operations, and utility space accommodates tools and supplies. Ideal for manufacturing plants, logistics hubs, industrial parks, and campuses, it boosts productivity, reduces fatigue, and makes operations safer and more sustainable.',
            // specs: [
            //     { label: 'All-up weight', value: '2 kg' },
            //     { label: 'Payload capacity', value: '500 g' },
            //     { label: 'Flight time', value: '12 minutes' },
            //     { label: 'Control range', value: '5 km' }
            // ]
        },
        'Basketball Robot': {
            description: 'A 50 kg autonomous basketball robot featuring a lightweight carbon fiber & honeycomb structure with vacuum-based jumping. Equipped with BLDC motors, servo motors, and an ESP32 controller for precise motion and wireless control. AI-powered with YOLOv8 and ROS, it autonomously detects hoops, estimates distance, and executes accurate ball shooting using ZED 2i stereo cameras. Supports both autonomous and manual operation with advanced embedded systems, combining engineering and imagination.',
            // specs: [
            //     { label: 'All-up weight', value: '2 kg' },
            //     { label: 'Payload capacity', value: '500 g' },
            //     { label: 'Flight time', value: '12 minutes' },
            //     { label: 'Control range', value: '5 km' }
            // ]
        }
    };
    
    const product = productData[title];
    
    modalTitle.textContent = title;
    modalImage.src = image;
    modalImage.alt = title;
    modalDescription.textContent = product.description;
    
    // Clear previous specs
    modalSpecs.innerHTML = '';
    
    if (product.specs) {
        const specsTitle = document.createElement('h4');
        specsTitle.textContent = 'Specifications:';
        modalSpecs.appendChild(specsTitle);
        
        product.specs.forEach(spec => {
            const specItem = document.createElement('div');
            specItem.className = 'modal-spec-item';
            specItem.innerHTML = `
                <span class="modal-spec-label">${spec.label}:</span>
                <span class="modal-spec-value">${spec.value}</span>
            `;
            modalSpecs.appendChild(specItem);
        });
    }
    
    if (product.configuration) {
        const configTitle = document.createElement('h4');
        configTitle.textContent = 'Configuration:';
        modalSpecs.appendChild(configTitle);
        
        const configText = document.createElement('p');
        configText.className = 'modal-config-text';
        configText.textContent = product.configuration;
        modalSpecs.appendChild(configText);
    }
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal functionality
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('productModal').addEventListener('click', (e) => {
    if (e.target.id === 'productModal') {
        closeModal();
    }
});

function closeModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Navbar link active state
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        // Remove active class from all links
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        // Add active class to clicked link
        link.classList.add('active');
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const rate = scrolled * -0.5;
    
    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Product filtering functionality (if you want to add category filters)
function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        if (category === 'all' || product.dataset.category === category) {
            product.style.display = 'block';
            product.style.animation = 'fadeInUp 0.6s ease';
        } else {
            product.style.display = 'none';
        }
    });
}

// Add loading spinner for images
function addImageLoadingEffect() {
    const images = document.querySelectorAll('.product-image img');
    
    images.forEach(img => {
        const wrapper = img.parentElement;
        
        // Create loading spinner
        const spinner = document.createElement('div');
        spinner.className = 'loading-spinner';
        spinner.innerHTML = '<div class="spinner"></div>';
        
        if (!img.complete) {
            wrapper.appendChild(spinner);
            
            img.addEventListener('load', () => {
                spinner.remove();
                img.style.opacity = '1';
            });
        }
    });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    addImageLoadingEffect();
    
    // Add click handlers for mobile navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('nav-open')) {
                nav.classList.remove('nav-open');
                mobileMenuBtn.classList.remove('menu-open');
            }
        });
    });
    
    // Add scroll-to-top functionality
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
    
    // Show scroll-to-top button when scrolled down
    window.addEventListener('scroll', () => {
        const scrollButton = document.getElementById('scrollToTop');
        if (scrollButton) {
            if (window.scrollY > 300) {
                scrollButton.style.display = 'block';
            } else {
                scrollButton.style.display = 'none';
            }
        }
    });
});

// Performance optimization: Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}