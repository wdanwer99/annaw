// Smooth scrolling for navigation links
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

// Project filtering functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Arabic Translation
const translations = {
    en: {
        'ANNAW ARCHITECTURE': 'ANNAW ARCHITECTURE',
        'Home': 'Home',
        'About': 'About',
        'Services': 'Services',
        'Agriculture': 'Agriculture',
        'Team': 'Team',
        'Contact': 'Contact',
        'Designing Tomorrow\'s Spaces Today': 'Designing Tomorrow\'s Spaces Today',
        'Award-winning architectural solutions that blend innovation, sustainability, and timeless design': 'Award-winning architectural solutions that blend innovation, sustainability, and timeless design',
        'View Our Work': 'View Our Work',
        'Start Your Project': 'Start Your Project',
        'About ANNAW Architecture': 'About ANNAW Architecture',
        'About Description': 'With over 15 years of experience, we specialize in creating innovative architectural solutions that transform spaces and communities. Our commitment to sustainable design and cutting-edge technology sets us apart.',
        'Projects Completed': 'Projects Completed',
        'Awards Won': 'Awards Won',
        'Years Experience': 'Years Experience',
        'Our Services': 'Our Services',
        'Agricultural Products': 'Agricultural Products',
        'Our Team': 'Our Team',
        'Get In Touch': 'Get In Touch'
    },
    ar: {
        'ANNAW ARCHITECTURE': 'أناو للهندسة المعمارية',
        'Home': 'الرئيسية',
        'About': 'من نحن',
        'Services': 'خدماتنا',
        'Agriculture': 'الزراعة',
        'Team': 'فريقنا',
        'Contact': 'اتصل بنا',
        'Designing Tomorrow\'s Spaces Today': 'نصمم مساحات الغد اليوم',
        'Award-winning architectural solutions that blend innovation, sustainability, and timeless design': 'مرحبًا بكم في أناو حيث يلتقي الإبداع مع الدقة الهندسية لنصنع مساحات عمرانية تعكس شخصيتكم وتلبي احتياجاتكم. نحن نؤمن بأن العمارة ليست مجرد بناء، بل هي قصة تُحكى من خلال التصميم والجمال والوظيفة.',
        'View Our Work': 'اطلع على أعمالنا',
        'Start Your Project': 'ابدأ مشروعك',
        'About ANNAW Architecture': 'حول أناو للهندسة المعمارية',
        'About Description': 'نحن فريق من المهندسين والمعماريين المتخصصين في تصميم وتنفيذ المشاريع المعمارية المبتكرة. نعمل بشغف على تقديم حلول متكاملة تجمع بين الجمال والعملية، مع الحرص على التفاصيل الدقيقة واستخدام أحدث التقنيات في مجال العمارة والتصميم الداخلي والخارجي.',
        'Projects Completed': 'مشاريع مكتملة',
        'Awards Won': 'جوائز محققة',
        'Years Experience': 'سنوات خبرة',
        'Our Services': 'خدماتنا',
        'Agricultural Products': 'المنتجات الزراعية',
        'Our Team': 'فريقنا',
        'Get In Touch': 'تواصل معنا'
    }
};

let currentLang = 'en';

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Language toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', function() {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            translatePage();
            this.textContent = currentLang === 'en' ? 'العربية' : 'English';
            document.body.classList.toggle('rtl', currentLang === 'ar');
            document.documentElement.lang = currentLang;
            
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    }
});

function translatePage() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(el => {
        const key = el.getAttribute('data-translate');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });
}

// Animation on scroll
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

document.querySelectorAll('.service-card, .project-card, .team-member').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
