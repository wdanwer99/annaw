// Comprehensive Arabic Localization for Agriculture Page
const agriTranslations = {
    // Navigation
    'Products': 'المنتجات',
    'Why Us': 'لماذا نحن',
    'Contact Us': 'اتصل بنا',
    '← Construction': '← الإنشاءات',
    
    // Hero Section
    'Premium Agricultural Products': 'منتجات زراعية متميزة',
    'Our Products': 'منتجاتنا',
    'Get a Quote': 'احصل على عرض سعر',
    'Export Ready': 'جاهز للتصدير',
    'Global Quality Standards': 'معايير الجودة العالمية',
    
    // Products Section
    'What We Offer': 'ما نقدمه',
    'Our Agricultural Products': 'منتجاتنا الزراعية',
    
    // Product Names
    'Amino Acids': 'الأحماض الأمينية',
    'Green Space Blue': 'جرين سبيس الأزرق',
    'Sorghum': 'الذرة الرفيعة',
    'Sesame': 'السمسم',
    'Peanuts': 'الفول السوداني',
    
    // Product Descriptions
    'High-quality amino supplement for crop nutrition and yield improvement.': 'مكمل أميني عالي الجودة لتغذية المحاصيل وتحسين الإنتاجية.',
    'Products for food industry, animal feed, and industrial applications.': 'منتجات لصناعة الأغذية وأعلاف الحيوانات والتطبيقات الصناعية.',
    'Drought-resistant grain crop for food and feed applications.': 'محصول حبوب مقاوم للجفاف لتطبيقات الغذاء والأعلاف.',
    'Premium sesame seeds for oil extraction and culinary use.': 'بذور سمسم ممتازة لاستخراج الزيت والاستخدام الطهي.',
    'High-quality peanuts for oil production and food processing.': 'فول سوداني عالي الجودة لإنتاج الزيت ومعالجة الأغذية.',
    
    // Why Us Section
    'Why Choose Us': 'لماذا تختارنا',
    'Quality Assurance': 'ضمان الجودة',
    'Rigorous testing and certification to international standards': 'اختبار وشهادات صارمة وفقاً للمعايير الدولية',
    'Global Export': 'التصدير العالمي',
    'Established supply chains to major markets worldwide': 'سلاسل توريد راسخة إلى الأسواق الرئيسية في جميع أنحاء العالم',
    'Sustainable Farming': 'الزراعة المستدامة',
    'Environmentally responsible agricultural practices': 'ممارسات زراعية مسؤولة بيئياً',
    'Competitive Pricing': 'أسعار تنافسية',
    'Best value without compromising on quality': 'أفضل قيمة دون المساس بالجودة',
    
    // Contact Section
    'Get In Touch': 'تواصل معنا',
    'Contact Information': 'معلومات الاتصال',
    'Address': 'العنوان',
    'Phone': 'الهاتف',
    'Email': 'البريد الإلكتروني',
    'Your Name': 'اسمك',
    'Your Email': 'بريدك الإلكتروني',
    'Product Interest': 'المنتج المهتم به',
    'Tell us about your agricultural needs': 'أخبرنا عن احتياجاتك الزراعية',
    'Send Message': 'إرسال الرسالة',
    
    // Footer
    'ANNAW Agriculture': 'أناو للزراعة',
    'Agriculture': 'الزراعة',
    'Premium agricultural products for global markets.': 'منتجات زراعية متميزة للأسواق العالمية.',
    'Quick Links': 'روابط سريعة',
    'Follow Us': 'تابعنا',
    'About': 'من نحن',
    'Contact': 'اتصل بنا',
    
    // Additional texts
    'Khartoum, Sudan': 'الخرطوم، السودان',
    'Quality crops and agricultural solutions cultivated with care and delivered with precision across the world\'s most demanding markets.': 'محاصيل عالية الجودة وحلول زراعية مزروعة بعناية ومُسلّمة بدقة إلى أكثر الأسواق العالمية تطلباً.'
};

// Special HTML translations
const htmlTranslations = {
    en: "From Sudan's<br>Soil to<br><em>Global</em> Markets",
    ar: "من تربة السودان<br>إلى الأسواق<br><em>العالمية</em>"
};

let currentLang = 'en';
let originalTexts = new Map();
let heroTitle = null;

document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        const langBtn = document.createElement('li');
        langBtn.innerHTML = '<button id="lang-toggle" style="background: #C9A84C; color: #080D0B; border: none; padding: 0.55rem 1.4rem; border-radius: 2px; cursor: pointer; font-size: 0.75rem; font-weight: 500; letter-spacing: 0.1em;">العربية</button>';
        navLinks.appendChild(langBtn);
        
        // Find hero title
        heroTitle = document.querySelector('.hero h1');
        
        storeOriginalTexts();
        
        document.getElementById('lang-toggle').addEventListener('click', function() {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            translatePage();
            this.textContent = currentLang === 'en' ? 'العربية' : 'English';
            document.body.style.direction = currentLang === 'ar' ? 'rtl' : 'ltr';
            document.documentElement.lang = currentLang;
        });
    }
});

function storeOriginalTexts() {
    document.querySelectorAll('a, button, h1, h2, h3, h4, p, div, span, strong, input, textarea, .hero-label, .section-label, .nav-logo span, .hero-desc, .product-body p, .why-item p').forEach(el => {
        if (el.id === 'lang-toggle') return;
        if (el === heroTitle) return; // Skip hero title, handle separately
        
        const text = el.textContent.trim();
        if (text && agriTranslations[text]) {
            originalTexts.set(el, text);
        }
        
        if (el.placeholder && agriTranslations[el.placeholder]) {
            originalTexts.set(el, el.placeholder);
        }
    });
}

function translatePage() {
    // Translate hero title with HTML
    if (heroTitle) {
        heroTitle.innerHTML = currentLang === 'ar' ? htmlTranslations.ar : htmlTranslations.en;
    }
    
    // Translate other elements
    originalTexts.forEach((originalText, element) => {
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.placeholder = currentLang === 'ar' ? agriTranslations[originalText] : originalText;
        } else {
            const translation = currentLang === 'ar' ? agriTranslations[originalText] : originalText;
            if (translation) {
                element.textContent = translation;
            }
        }
    });
}
