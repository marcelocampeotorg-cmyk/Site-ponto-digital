// --- Smart Navbar & Background on Scroll ---
let lastScrollY = window.scrollY;
const nav = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if(!nav) return;
    
    // Background opacity logic
    if (window.scrollY > 50) {
        nav.style.background = 'var(--bg-dark)';
        nav.style.opacity = '0.98';
    } else {
        nav.style.background = 'var(--bg-dark)';
        nav.style.opacity = '0.90';
    }

    // Smart Navbar logic (hide on scroll down, show on scroll up)
    // Only hide if mobile menu is not open
    const navCenter = document.querySelector('.nav-center');
    const isMenuOpen = navCenter && navCenter.classList.contains('open');
    
    if (window.scrollY > lastScrollY && window.scrollY > 100 && !isMenuOpen) {
        nav.classList.add('hidden-nav');
    } else {
        nav.classList.remove('hidden-nav');
    }
    lastScrollY = window.scrollY;
});

// --- Mobile Menu Toggle ---
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navCenter = document.querySelector('.nav-center');
const navLinks = document.querySelectorAll('.nav-link');

if(mobileMenuBtn && navCenter) {
    mobileMenuBtn.addEventListener('click', () => {
        navCenter.classList.toggle('open');
        const icon = mobileMenuBtn.querySelector('i');
        if(navCenter.classList.contains('open')) {
            icon.classList.remove('ph-list');
            icon.classList.add('ph-x');
        } else {
            icon.classList.remove('ph-x');
            icon.classList.add('ph-list');
        }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navCenter.classList.remove('open');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('ph-x');
            icon.classList.add('ph-list');
        });
    });
}

// --- Theme Toggle (Light/Dark Mode) ---
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlTag = document.documentElement;
const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;

// Check LocalStorage
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlTag.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

if(themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlTag.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlTag.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    if(!themeIcon) return;
    if (theme === 'dark') {
        themeIcon.classList.remove('ph-sun');
        themeIcon.classList.add('ph-moon');
    } else {
        themeIcon.classList.remove('ph-moon');
        themeIcon.classList.add('ph-sun');
    }
}

// --- Funnel Logic ---
function goToResult(demand) {
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    
    if(step1) {
        step1.classList.remove('active');
        step1.classList.add('hidden');
    }
    
    if(step2) {
        step2.classList.remove('hidden');
        step2.classList.add('active');
    }
    
    const resultText = document.getElementById('funnel-result-text');
    if(resultText) resultText.textContent = demand;
    
    const waLink = document.getElementById('funnel-whatsapp-link');
    if(waLink) {
        const phone = "556294368149";
        const message = `Olá! Estava no site da Ponto Digital e preciso de ajuda com: *${demand}*.`;
        waLink.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    }
}

function resetFunnel() {
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    
    if(step2) {
        step2.classList.remove('active');
        step2.classList.add('hidden');
    }
    
    if(step1) {
        step1.classList.remove('hidden');
        step1.classList.add('active');
    }
}

// --- FAQ Accordion ---
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const isExpanded = question.getAttribute('aria-expanded') === 'true';
        const answer = question.nextElementSibling;
        
        faqQuestions.forEach(q => {
            q.setAttribute('aria-expanded', 'false');
            q.nextElementSibling.style.maxHeight = null;
        });

        if (!isExpanded) {
            question.setAttribute('aria-expanded', 'true');
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

// --- Animated Counters ---
const counters = document.querySelectorAll('.metric-number');
const speed = 200;

const animateCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText.replace(/\D/g, '');
            const suffix = counter.getAttribute('data-suffix') || '';
            const inc = target / speed;

            if (count < target) {
                counter.innerText = `+${Math.ceil(count + inc)}${suffix}`;
                setTimeout(updateCount, 10);
            } else {
                counter.innerText = `+${target}${suffix}`;
            }
        };
        updateCount();
    });
};

const metricsSection = document.querySelector('.metrics-section');
let animated = false;

if(metricsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animateCounters();
                animated = true;
            }
        });
    }, { threshold: 0.5 });
    observer.observe(metricsSection);
}

// --- Interactive 3D Cube ---
const cube = document.getElementById('interactive-cube');
const scene = document.getElementById('cube-scene');

if(cube && scene) {
    // Explode on click
    scene.addEventListener('click', () => {
        cube.classList.toggle('exploded');
    });

    // Parallax effect following mouse
    document.addEventListener('mousemove', (e) => {
        if (window.innerWidth < 768) return;
        
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        
        // Base rotation + parallax
        cube.style.transform = `rotateX(${-15 + yAxis}deg) rotateY(${45 + xAxis}deg)`;
    });

    // Reset when mouse leaves
    document.addEventListener('mouseleave', () => {
        if (window.innerWidth < 768) return;
        cube.style.transform = `rotateX(-15deg) rotateY(45deg)`;
        cube.classList.remove('exploded');
    });
}

// --- S.O.S Remoto Modal Logic ---
const btnSos = document.getElementById('btn-sos-remoto');
const sosPanel = document.getElementById('sos-panel');
const sosClose = document.getElementById('sos-close');
const sosOverlay = document.getElementById('sos-overlay');

function toggleSosPanel() {
    if(sosPanel) sosPanel.classList.toggle('hidden');
}

if(btnSos) btnSos.addEventListener('click', toggleSosPanel);
if(sosClose) sosClose.addEventListener('click', toggleSosPanel);
if(sosOverlay) sosOverlay.addEventListener('click', toggleSosPanel);

// --- Scroll Reveal Animations (Scrollytelling) ---
function initScrollReveal() {
    const elementsToReveal = document.querySelectorAll('.trust-card, .service-card, .review-card');
    elementsToReveal.forEach(el => {
        el.classList.add('reveal');
    });

    function revealElements() {
        const windowHeight = window.innerHeight;
        elementsToReveal.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 100;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', revealElements);
    // Trigger once on load
    setTimeout(revealElements, 100);
}
initScrollReveal();

// --- Dynamic Year in Footer ---
const yearSpans = document.querySelectorAll('.current-year');
yearSpans.forEach(span => {
    span.textContent = new Date().getFullYear();
});

// --- Copiar Endereço ---
function copyAddress() {
    const address = "Av. Solon Batista, Q. 08, L. 18/19, S/N, Sala 20 - Setor Aeroporto, Jaraguá - GO, CEP: 76330-000";
    navigator.clipboard.writeText(address).then(() => {
        const copyBtn = document.getElementById('copy-address-btn');
        if(copyBtn) {
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="ph ph-check"></i> Copiado!';
            copyBtn.style.color = '#25D366';
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.style.color = '';
            }, 2000);
        }
    });
}
