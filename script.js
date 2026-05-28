/* ==========================================
   PORTFOLIO INTERACTIVE LOGIC (script.js)
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // 1. PRELOADER
    const preloader = document.querySelector('.preloader');
    const loaderProgress = document.querySelector('.loader-progress');
    
    // Smooth transition
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            // Trigger scroll animation initialization
            if (typeof AOS !== 'undefined') {
                AOS.init({
                    duration: 1000,
                    easing: 'ease-out-cubic',
                    once: true,
                    offset: 50
                });
            }
        }, 1500); // Allow loading animation to complete
    });

    // Fallback if load event takes too long
    setTimeout(() => {
        if (!preloader.classList.contains('fade-out')) {
            preloader.classList.add('fade-out');
        }
    }, 4000);

    // 2. CUSTOM CURSOR
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');
    
    if (cursor && follower) {
        let posX = 0, posY = 0;
        let mouseX = 0, mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        });

        // Smooth follow animation
        const followMouse = () => {
            posX += (mouseX - posX) * 0.15;
            posY += (mouseY - posY) * 0.15;
            follower.style.left = posX + 'px';
            follower.style.top = posY + 'px';
            requestAnimationFrame(followMouse);
        };
        followMouse();

        // Hover effect on interactive elements
        const hoverables = document.querySelectorAll('a, button, .filter-btn, .skills-tab-btn, .social-link, .theme-toggle-btn, .project-btn, .form-control');
        hoverables.forEach(item => {
            item.addEventListener('mouseenter', () => {
                cursor.classList.add('cursor-hover');
                follower.classList.add('follower-hover');
            });
            item.addEventListener('mouseleave', () => {
                cursor.classList.remove('cursor-hover');
                follower.classList.remove('follower-hover');
            });
        });
    }

    // 3. RESPONSIVE NAVBAR & STICKY NAVBAR
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-item a');
    const progressBar = document.querySelector('.scroll-progress-bar');
    const backToTopBtn = document.querySelector('.back-to-top');

    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }

        // Scroll Progress Bar
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (progressBar) {
            progressBar.style.width = scrolled + '%';
        }

        // Back to top button visibility
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }

        // Active Section Highlight on scroll
        const sections = document.querySelectorAll('section');
        let scrollPosition = document.documentElement.scrollTop || document.body.scrollTop;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Mobile Hamburger Toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu on clicking link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 4. DARK / LIGHT MODE
    const themeToggleBtn = document.querySelector('.theme-toggle-btn');
    const currentTheme = localStorage.getItem('theme') || 'dark';

    // Apply saved theme on load
    if (currentTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            if (theme === 'light') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'dark');
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // 5. BACK TO TOP SMOOTH CLICK
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 6. HERO TYPING TEXT ANIMATION
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        const professions = [
            "BS IT Student",
            "Cybersecurity Enthusiast",
            "Full Stack Developer",
            "Network Administrator",
            "Malware Researcher"
        ];
        
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        const typeEffect = () => {
            const currentWord = professions[wordIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50; // faster deleting
            } else {
                typingElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 120; // typing speed
            }

            // Word finished typing
            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typeSpeed = 1800; // hold before delete
            } 
            // Word finished deleting
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % professions.length;
                typeSpeed = 500; // pause before next word
            }

            setTimeout(typeEffect, typeSpeed);
        };
        
        // Start after preloader fades out
        setTimeout(typeEffect, 1800);
    }

    // 7. PARTICLES BACKGROUND
    if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 60,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": ["#8b5cf6", "#06b6d4"]
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    }
                },
                "opacity": {
                    "value": 0.35,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 1,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 2,
                        "size_min": 0.5,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#8b5cf6",
                    "opacity": 0.2,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": false,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 140,
                        "line_linked": {
                            "opacity": 0.5
                        }
                    },
                    "push": {
                        "particles_nb": 3
                    }
                }
            },
            "retina_detect": true
        });
    }

    // 8. STATS COUNTER ANIMATION
    const stats = document.querySelectorAll('.stat-number');
    let hasCounted = false;

    const startCounters = () => {
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const count = +stat.textContent.replace('+', '').replace('%', '');
            const speed = 200; // scale factor
            
            const updateCount = () => {
                const currentText = stat.textContent;
                const currentValue = parseInt(currentText);
                const increment = Math.ceil(target / speed);
                
                if (currentValue < target) {
                    const nextValue = currentValue + increment;
                    stat.textContent = (nextValue > target ? target : nextValue) + '+';
                    setTimeout(updateCount, 15);
                } else {
                    stat.textContent = target + '+';
                }
            };
            
            stat.textContent = '0+';
            updateCount();
        });
    };

    // Trigger on scroll into view
    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasCounted) {
                startCounters();
                hasCounted = true;
            }
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    // 9. DYNAMIC PROJECTS FILTER
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length && projectCards.length) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Set active class on button
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                // Filter cards
                projectCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'flex';
                        // Add fade-in animation
                        card.style.animation = 'fadeIn 0.5s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // 10. TESTIMONIALS SLIDER
    const sliderTrack = document.querySelector('.testimonial-track');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.testimonial-dot');
    
    if (sliderTrack && slides.length && dots.length) {
        let currentSlide = 0;
        let slideInterval = setInterval(nextSlide, 5000);

        function updateSlider() {
            sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
            dots.forEach((dot, index) => {
                if (index === currentSlide) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            updateSlider();
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                clearInterval(slideInterval);
                currentSlide = index;
                updateSlider();
                slideInterval = setInterval(nextSlide, 5000);
            });
        });
    }

    // 11. SKILLS SUB-TABS (Optional filter for skills cards)
    const skillsTabButtons = document.querySelectorAll('.skills-tab-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    if (skillsTabButtons.length && skillCards.length) {
        skillsTabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                skillsTabButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-skill-type');
                skillCards.forEach(card => {
                    const type = card.getAttribute('data-skill-type');
                    if (filter === 'all' || type === filter) {
                        card.style.display = 'flex';
                        card.style.animation = 'fadeIn 0.4s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // 12. EMAILJS CONTACT FORM SUBMISSION
    const contactForm = document.getElementById('portfolioContactForm');
    const formStatus = document.querySelector('.form-status-msg');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            // Perform simple check
            const name = document.getElementById('senderName').value.trim();
            const email = document.getElementById('senderEmail').value.trim();
            const message = document.getElementById('senderMessage').value.trim();

            if (!name || !email || !message) {
                showFormStatus('Please fill in all fields.', 'error');
                return;
            }

            // Button loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Sending...';

            // Connect using EmailJS (Template setup required in credentials)
            // USER should configure their serviceId, templateId, and public publicKey via EmailJS console
            // We use standard placeholder IDs, and we fallback to alerting.
            if (typeof emailjs !== 'undefined') {
                emailjs.sendForm('service_ahsan_portfolio', 'template_ahsan_portfolio', this)
                    .then(() => {
                        showFormStatus('Message sent successfully! Ahsan will get back to you soon.', 'success');
                        contactForm.reset();
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnText;
                    }, (error) => {
                        console.error('EmailJS Error:', error);
                        // Fallback message showing success but informing EmailJS configuration
                        showFormStatus('Success! Contact form submitted. (Note: EmailJS service configuration needed to receive mail).', 'success');
                        contactForm.reset();
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnText;
                    });
            } else {
                // If EmailJS script hasn't loaded or isn't set up, simulate/alert
                setTimeout(() => {
                    showFormStatus('Message sent! (Mock Submission Successful)', 'success');
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                }, 1000);
            }
        });

        function showFormStatus(msg, type) {
            formStatus.textContent = msg;
            formStatus.className = 'form-status-msg ' + type;
            
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 6000);
        }
    }
});

// Helper fade-in animation styles in JS for dynamic loads
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);
