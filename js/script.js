// ====================================
// TMR Szkolenia - Landing Page JavaScript
// ====================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== MOBILE MENU =====
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideMenu = navMenu.contains(event.target);
            const isClickOnToggle = mobileMenuToggle.contains(event.target);
            
            if (!isClickInsideMenu && !isClickOnToggle && navMenu.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
    
    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignore empty href or just "#"
            if (href === '#' || href === '') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const navbarHeight = navbar ? navbar.offsetHeight : 70;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== FAQ ACCORDION =====
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // ===== STATS COUNTER ANIMATION =====
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    function animateStats() {
        if (hasAnimated) return;
        
        const statsSection = document.getElementById('stats');
        if (!statsSection) return;
        
        const rect = statsSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
        
        if (isVisible) {
            hasAnimated = true;
            
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = target;
                        clearInterval(timer);
                    } else {
                        stat.textContent = Math.floor(current);
                    }
                }, 16);
            });
        }
    }
    
    window.addEventListener('scroll', animateStats);
    animateStats(); // Check on load
    
    // ===== SCROLL TO TOP BUTTON =====
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ===== CONTACT FORM HANDLING =====
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                facility: document.getElementById('facility').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                package: document.getElementById('package').value,
                participants: document.getElementById('participants').value,
                message: document.getElementById('message').value,
                financing: document.getElementById('financing').checked,
                consent: document.getElementById('consent').checked
            };
            
            // Validate required fields
            if (!formData.name || !formData.facility || !formData.email || !formData.consent) {
                alert('Proszę wypełnić wszystkie wymagane pola i zaakceptować zgodę na przetwarzanie danych.');
                return;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                alert('Proszę podać prawidłowy adres email.');
                return;
            }
            
            // Create mailto link with form data
            const subject = encodeURIComponent('Zapytanie o szkolenie z resuscytacji - ' + formData.facility);
            
            let body = `Imię i nazwisko: ${formData.name}\n`;
            body += `Nazwa placówki: ${formData.facility}\n`;
            body += `Email: ${formData.email}\n`;
            body += `Telefon: ${formData.phone || 'nie podano'}\n`;
            body += `Interesujący pakiet: ${getPackageName(formData.package)}\n`;
            body += `Liczba uczestników: ${formData.participants || 'nie podano'}\n`;
            body += `Dofinansowanie z UP: ${formData.financing ? 'Tak' : 'Nie'}\n\n`;
            body += `Dodatkowe informacje:\n${formData.message || 'brak'}`;
            
            const mailtoLink = `mailto:szkoleniatmr@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Show success message
            showSuccessMessage();
            
            // Reset form
            contactForm.reset();
        });
    }
    
    function getPackageName(packageValue) {
        const packages = {
            'basic': 'BASIC - BLS + AED (299 zł/os)',
            'standard': 'STANDARD - BLS + ALS (899 zł/os)',
            'premium': 'PREMIUM - Kompleksowe wsparcie',
            'other': 'Inne / Nie jestem pewien',
            '': 'Nie wybrano'
        };
        return packages[packageValue] || packageValue;
    }
    
    function showSuccessMessage() {
        // Create success message overlay
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            animation: fadeIn 0.3s ease;
        `;
        
        const messageBox = document.createElement('div');
        messageBox.style.cssText = `
            background: white;
            padding: 3rem;
            border-radius: 16px;
            max-width: 500px;
            text-align: center;
            box-shadow: 0 16px 48px rgba(0, 0, 0, 0.2);
            animation: slideUp 0.3s ease;
        `;
        
        messageBox.innerHTML = `
            <div style="display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 80px; background: linear-gradient(135deg, #28A745, #1E7E34); border-radius: 50%; margin-bottom: 1.5rem;">
                <i class="fas fa-check" style="font-size: 2.5rem; color: white;"></i>
            </div>
            <h2 style="font-size: 1.75rem; font-weight: 700; margin-bottom: 1rem; color: #1A1A1A;">Dziękujemy za kontakt!</h2>
            <p style="font-size: 1.125rem; color: #4A4A4A; margin-bottom: 2rem;">Twoja wiadomość została wysłana. Skontaktujemy się z Tobą w ciągu 24 godzin.</p>
            <button onclick="this.closest('div[style*=fixed]').remove()" style="background: #E53935; color: white; border: none; padding: 0.75rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: all 0.3s;">
                Zamknij
            </button>
        `;
        
        overlay.appendChild(messageBox);
        document.body.appendChild(overlay);
        
        // Add CSS animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes slideUp {
                from { transform: translateY(50px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        // Close on overlay click
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                overlay.remove();
            }
        });
        
        // Auto close after 5 seconds
        setTimeout(() => {
            if (document.body.contains(overlay)) {
                overlay.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => overlay.remove(), 300);
            }
        }, 5000);
    }
    
    // ===== LAZY LOADING FOR IMAGES =====
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // ===== FADE IN ON SCROLL ANIMATION =====
    const fadeElements = document.querySelectorAll('.benefit-card, .pricing-card, .problem-card, .solution-feature');
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    fadeElements.forEach(el => fadeObserver.observe(el));
    
    // ===== PRICING CARD HOVER EFFECT =====
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
    
    // ===== PROCESS TIMELINE PROGRESS =====
    const processSteps = document.querySelectorAll('.process-step');
    
    const processObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateX(-30px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, 100);
                
                processObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });
    
    processSteps.forEach((step, index) => {
        setTimeout(() => {
            processObserver.observe(step);
        }, index * 100);
    });
    
    // ===== HERO CTA BUTTONS ANIMATION =====
    const heroCTA = document.querySelector('.hero-cta');
    
    if (heroCTA) {
        setTimeout(() => {
            heroCTA.style.animation = 'fadeInUp 0.8s ease forwards';
        }, 300);
    }
    
    // ===== FINANCING CALCULATOR INTERACTION =====
    const calcRows = document.querySelectorAll('.calc-row');
    
    calcRows.forEach((row, index) => {
        setTimeout(() => {
            row.style.opacity = '0';
            row.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                row.style.transition = 'all 0.5s ease';
                row.style.opacity = '1';
                row.style.transform = 'translateX(0)';
            }, 100);
        }, index * 200);
    });
    
    // ===== PREVENT FORM DOUBLE SUBMISSION =====
    if (contactForm) {
        let isSubmitting = false;
        
        contactForm.addEventListener('submit', function(e) {
            if (isSubmitting) {
                e.preventDefault();
                return false;
            }
            isSubmitting = true;
            
            setTimeout(() => {
                isSubmitting = false;
            }, 3000);
        });
    }
    
    // ===== DOWNLOAD PROGRAM BUTTON (PDF) =====
    const downloadButtons = document.querySelectorAll('a[href*="Pobierz program"]');
    
    downloadButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create alert for PDF download
            const alertBox = document.createElement('div');
            alertBox.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: white;
                padding: 2rem;
                border-radius: 12px;
                box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
                z-index: 9999;
                text-align: center;
                max-width: 400px;
            `;
            
            alertBox.innerHTML = `
                <i class="fas fa-file-pdf" style="font-size: 3rem; color: #E53935; margin-bottom: 1rem;"></i>
                <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: #1A1A1A;">Program szkolenia</h3>
                <p style="margin-bottom: 1.5rem; color: #4A4A4A;">Aby otrzymać szczegółowy program szkolenia, skontaktuj się z nami:</p>
                <a href="mailto:szkoleniatmr@gmail.com" style="display: inline-block; background: #E53935; color: white; padding: 0.75rem 2rem; border-radius: 8px; text-decoration: none; font-weight: 600; margin-bottom: 1rem;">
                    <i class="fas fa-envelope"></i> Wyślij email
                </a>
                <br>
                <button onclick="this.closest('div').remove()" style="background: transparent; color: #0066CC; border: none; cursor: pointer; font-size: 0.9rem; text-decoration: underline;">
                    Zamknij
                </button>
            `;
            
            document.body.appendChild(alertBox);
            
            // Create overlay
            const overlay = document.createElement('div');
            overlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.5);
                z-index: 9998;
            `;
            overlay.onclick = () => {
                alertBox.remove();
                overlay.remove();
            };
            
            document.body.appendChild(overlay);
            document.body.insertBefore(overlay, alertBox);
            
            setTimeout(() => {
                alertBox.remove();
                overlay.remove();
            }, 10000);
        });
    });
    
    // ===== CONSOLE WELCOME MESSAGE =====
    console.log('%cTMR Szkolenia', 'font-size: 24px; font-weight: bold; color: #0066CC;');
    console.log('%cResuscytacja Krążeniowo-Oddechowa zgodna z ERC 2025', 'font-size: 14px; color: #4A4A4A;');
    console.log('%cSkontaktuj się: szkoleniatmr@gmail.com', 'font-size: 12px; color: #E53935;');
    
    // ===== ACCESSIBILITY: Focus visible for keyboard navigation =====
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Add CSS for keyboard navigation
    const keyboardStyle = document.createElement('style');
    keyboardStyle.textContent = `
        body:not(.keyboard-navigation) *:focus {
            outline: none;
        }
        body.keyboard-navigation *:focus {
            outline: 2px solid #0066CC;
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(keyboardStyle);
    
    // ===== PERFORMANCE: Debounce scroll events =====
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
    
    // Apply debounce to scroll-heavy functions
    const debouncedScroll = debounce(() => {
        // Additional scroll-based functionality can be added here
    }, 100);
    
    window.addEventListener('scroll', debouncedScroll);
    
    // ===== EASTER EGG: Konami Code =====
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            document.body.style.animation = 'pulse 0.5s ease 3';
            alert('🏥 Gratulacje! Znalazłeś sekretny kod! \n\n💪 Każda sekunda się liczy w resuscytacji!\n\n📞 Skontaktuj się z nami: szkoleniatmr@gmail.com');
        }
    });
    
}); // End of DOMContentLoaded

// ===== SERVICE WORKER REGISTRATION (for PWA capabilities - optional) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment below to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered:', registration))
        //     .catch(error => console.log('SW registration failed:', error));
    });
}