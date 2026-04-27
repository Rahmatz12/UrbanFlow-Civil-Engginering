// ========== Particles ==========
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 15) + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        
        container.appendChild(particle);
    }
}

// ========== Navbar Scroll Effect ==========
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile toggle
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Close mobile menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
    
    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// ========== Scroll Reveal ==========
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.section-header, .feature-card, .case-card, .blog-card, .m-feature, .contact-method'
    );
    
    revealElements.forEach(el => {
        el.classList.add('reveal');
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => observer.observe(el));
}

// ========== Workflow Tabs ==========
function initWorkflowTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            
            // Update buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update panels
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === tabId) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

// ========== WhatsApp Form Integration ==========
function initWhatsAppForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('waName').value.trim();
        const email = document.getElementById('waEmail').value.trim();
        const company = document.getElementById('waCompany').value.trim();
        const topic = document.getElementById('waTopic').value;
        const message = document.getElementById('waMessage').value.trim();
        
        // Build WhatsApp message
        let waMessage = `*Halo ZeBeyond!* 👋\n\n`;
        waMessage += `*Nama:* ${name}\n`;
        if (email) waMessage += `*Email:* ${email}\n`;
        if (company) waMessage += `*Perusahaan:* ${company}\n`;
        waMessage += `*Topik:* ${topic}\n\n`;
        waMessage += `*Pesan:*\n${message}`;
        
        // Encode message for URL
        const encodedMessage = encodeURIComponent(waMessage);
        
        // WhatsApp Business number - GANTI DENGAN NOMOR ANDA
        const phoneNumber = '6281234567890';
        
        // Open WhatsApp
        const waURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        
        // Show confirmation
        const btn = form.querySelector('.btn-whatsapp-submit');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i><span>Terkirim! Membuka WhatsApp...</span>';
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        
        setTimeout(() => {
            window.open(waURL, '_blank');
            
            // Reset button after 2 seconds
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
                form.reset();
            }, 2000);
        }, 800);
    });
}

// ========== Smooth Scroll for Anchor Links ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== Floating WhatsApp Animation Control ==========
function initWhatsAppFloat() {
    const floatBtn = document.getElementById('whatsappFloat');
    if (!floatBtn) return;
    
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // Hide when near footer
        const footer = document.querySelector('.footer');
        if (footer) {
            const footerTop = footer.offsetTop;
            if (currentScrollY + window.innerHeight > footerTop + 100) {
                floatBtn.style.opacity = '0';
                floatBtn.style.pointerEvents = 'none';
            } else {
                floatBtn.style.opacity = '1';
                floatBtn.style.pointerEvents = 'auto';
            }
        }
        
        lastScrollY = currentScrollY;
    });
}

// ========== Typing Effect for Hero Title (Optional Enhancement) ==========
function initTypingEffect() {
    // Disabled by default - can be enabled if desired
    // Currently the gradient highlight provides enough visual interest
}

// ========== Counter Animation for Stats ==========
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                
                // Check if it's a pure number
                const numMatch = text.match(/[\d,]+/);
                if (numMatch) {
                    const finalNum = parseInt(numMatch[0].replace(/,/g, ''));
                    const suffix = text.replace(/[\d,]+/, '');
                    let current = 0;
                    const increment = finalNum / 40;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= finalNum) {
                            target.textContent = text;
                            clearInterval(timer);
                        } else {
                            target.textContent = Math.floor(current).toLocaleString() + suffix;
                        }
                    }, 30);
                }
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// ========== Initialize ==========
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    initNavbar();
    initScrollReveal();
    initWorkflowTabs();
    initWhatsAppForm();
    initSmoothScroll();
    initWhatsAppFloat();
    animateCounters();
});

// ========== Utility: Debounce ==========
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========== Lazy Load Images (if any added later) ==========
function initLazyLoad() {
    const lazyImages = document.querySelectorAll('[data-src]');
    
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
    
    lazyImages.forEach(img => imageObserver.observe(img));
}
