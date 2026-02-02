// Alpine.js Data Store for Touch of A&CO Candle Website
function candleStore() {
    return {
        // Shopping Cart State
        cartOpen: false,
        cartItems: [],
        
        // Product Modal State
        productModalOpen: false,
        selectedProduct: null,
        
        // Filter State
        activeFilter: 'all',
        
        // Contact Form State
        contactForm: {
            name: '',
            email: '',
            subject: '',
            message: ''
        },
        
        // Product Catalog
        products: [
            {
                id: 1,
                name: 'Amber Glow',
                scent: 'Warm vanilla, amber, and sandalwood',
                category: 'woody',
                price: 32.00,
                image: 'https://images.unsplash.com/photo-1718965022318-c15b73e5a2ac?q=80&w=773&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                description: 'A warm and inviting blend that creates a cozy atmosphere with notes of sweet vanilla, rich amber, and earthy sandalwood.',
                burnTime: '60 hours',
                size: '8 oz'
            },
            {
                id: 2,
                name: 'Lavender Dreams',
                scent: 'French lavender, chamomile, and sage',
                category: 'floral',
                price: 28.00,
                image: 'https://images.unsplash.com/photo-1745125996161-3fb93bc44f9c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                description: 'Relax and unwind with this calming blend of French lavender, soothing chamomile, and earthy sage.',
                burnTime: '50 hours',
                size: '8 oz'
            },
            {
                id: 3,
                name: 'Citrus Burst',
                scent: 'Lemon, grapefruit, and bergamot',
                category: 'citrus',
                price: 26.00,
                image: 'https://images.unsplash.com/photo-1615147438595-ecb57a24369f?q=80&w=727&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                description: 'Energize your space with this bright and refreshing blend of lemon, grapefruit, and bergamot essential oils.',
                burnTime: '45 hours',
                size: '8 oz'
            },
            {
                id: 4,
                name: 'Rose Garden',
                scent: 'Fresh rose petals, peony, and jasmine',
                category: 'floral',
                price: 34.00,
                image: 'https://plus.unsplash.com/premium_photo-1668540332986-49784b5b4e38?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                description: 'An elegant romantic bouquet of fresh rose petals, delicate peony, and sensual jasmine.',
                burnTime: '55 hours',
                size: '8 oz'
            },
            {
                id: 5,
                name: 'Oakmoss & Timber',
                scent: 'Oakmoss, cedarwood, and vetiver',
                category: 'woody',
                price: 36.00,
                image: 'https://plus.unsplash.com/premium_photo-1661510872969-4e86520dce31?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                description: 'A sophisticated earthy blend featuring oakmoss, cedarwood, and vetiver for a grounding experience.',
                burnTime: '65 hours',
                size: '8 oz'
            },
            {
                id: 6,
                name: 'Sun-kissed Orange',
                scent: 'Blood orange, mandarin, and hint of ginger',
                category: 'citrus',
                price: 27.00,
                image: 'https://plus.unsplash.com/premium_photo-1661490822132-359dd22f8362?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                description: 'A vibrant and zesty combination of blood orange, sweet mandarin, with a subtle spicy ginger finish.',
                burnTime: '48 hours',
                size: '8 oz'
            },
            {
                id: 7,
                name: 'Peony Bliss',
                scent: 'Pink peony, lily, and white tea',
                category: 'floral',
                price: 30.00,
                image: 'https://images.unsplash.com/photo-1585955819182-8d2e7366afcb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                description: 'Delicate and feminine blend of pink peony, lily, and white tea for a soft, sophisticated scent.',
                burnTime: '52 hours',
                size: '8 oz'
            },
            {
                id: 8,
                name: 'Spiced Mahogany',
                scent: 'Mahogany, leather, and spice notes',
                category: 'woody',
                price: 38.00,
                image: 'https://plus.unsplash.com/premium_photo-1668443882783-190d31855f13?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                description: 'Rich and complex blend featuring mahogany, leather notes, and warm spices for a masculine appeal.',
                burnTime: '70 hours',
                size: '8 oz'
            }
        ],
        
        // Get filtered products based on active filter
        get filteredProducts() {
            if (this.activeFilter === 'all') {
                return this.products;
            }
            return this.products.filter(product => product.category === this.activeFilter);
        },
        
        // Calculate cart total
        get cartTotal() {
            return this.cartItems.reduce((total, item) => {
                return total + (item.price * item.quantity);
            }, 0);
        },
        
        // Add item to cart
        addToCart(product) {
            const existingItem = this.cartItems.find(item => item.id === product.id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                this.cartItems.push({
                    ...product,
                    quantity: 1
                });
            }
            
            // Show success feedback
            this.showNotification(`${product.name} added to cart!`);
        },
        
        // Update cart item quantity
        updateQuantity(productId, newQuantity) {
            if (newQuantity <= 0) {
                this.removeFromCart(productId);
                return;
            }
            
            const item = this.cartItems.find(item => item.id === productId);
            if (item) {
                item.quantity = newQuantity;
            }
        },
        
        // Remove item from cart
        removeFromCart(productId) {
            const index = this.cartItems.findIndex(item => item.id === productId);
            if (index > -1) {
                this.cartItems.splice(index, 1);
            }
        },
        
        // Submit contact form
        submitForm() {
            // Basic validation
            if (!this.contactForm.name || !this.contactForm.email || !this.contactForm.message) {
                this.showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            // Here you would normally send the form data to a server
            console.log('Contact form submitted:', this.contactForm);
            
            // Show success message
            this.showNotification('Message sent successfully! We\'ll get back to you soon.');
            
            // Reset form
            this.contactForm = {
                name: '',
                email: '',
                subject: '',
                message: ''
            };
        },
        
        // Show notification (simple implementation)
        showNotification(message, type = 'success') {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = `notification notification--${type}`;
            notification.textContent = message;
            
            // Add styles
            Object.assign(notification.style, {
                position: 'fixed',
                top: '100px',
                right: '20px',
                background: type === 'success' ? 'var(--primary-warm-amber)' : 'var(--neutral-charcoal)',
                color: 'white',
                padding: '1rem 1.5rem',
                borderRadius: '8px',
                boxShadow: '0 4px 20px var(--shadow-medium)',
                zIndex: '4000',
                transform: 'translateX(100%)',
                transition: 'transform 0.3s ease'
            });
            
            document.body.appendChild(notification);
            
            // Animate in
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 100);
            
            // Remove after 3 seconds
            setTimeout(() => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        },
        
        // Initialize
        init() {
            // Add smooth scroll behavior for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
            
            // Load cart from localStorage if available
            const savedCart = localStorage.getItem('candleCart');
            if (savedCart) {
                this.cartItems = JSON.parse(savedCart);
            }
        },
        
        // Save cart to localStorage whenever it changes
        updateCart() {
            localStorage.setItem('candleCart', JSON.stringify(this.cartItems));
        }
    };
}

// Watch for cart changes and save to localStorage
document.addEventListener('alpine:init', () => {
    Alpine.watch('cartItems', () => {
        localStorage.setItem('candleCart', JSON.stringify(Alpine.store('cartItems')));
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Add parallax effect to hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Add intersection observer for fade-in animations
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
    
    // Observe all sections for animation
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Add hover effect to product cards
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Utility functions
const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
};

const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Enhanced search functionality (for future implementation)
const searchProducts = (query, products) => {
    const searchTerm = query.toLowerCase().trim();
    
    if (!searchTerm) return products;
    
    return products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.scent.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
};

// Analytics tracking (placeholder)
const trackEvent = (eventName, properties = {}) => {
    console.log('Analytics Event:', eventName, properties);
    // In a real implementation, this would send to Google Analytics or similar
};

// Product Card Component
Alpine.data('productCard', () => ({
    openModal(product) {
        this.selectedProduct = product;
        this.productModalOpen = true;
    }
}));

// Performance optimization
const lazyLoadImages = () => {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
};