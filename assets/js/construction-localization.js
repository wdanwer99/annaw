const tr = {
    'About': 'من نحن',
    'Services': 'خدماتنا',
    'Projects': 'مشاريعنا',
    'Team': 'فريقنا',
    'Get In Touch': 'تواصل معنا',
    'Architecture & Construction': 'الهندسة المعمارية والإنشاءات',
    'View Our Work': 'اطلع على أعمالنا',
    'Start a Project': 'ابدأ مشروعاً',
    'Award-winning architectural solutions that blend innovation, sustainability, and timeless design across Sudan and beyond.': 'حلول معمارية حائزة على جوائز تمزج بين الابتكار والاستدامة والتصميم الخالد في السودان وخارجه.',
    'Since 2024': 'منذ 2024',
    'About Us': 'من نحن',
    'Crafting Spaces That': 'صناعة مساحات',
    'Inspire & Endure': 'تلهم وتدوم',
    'With over 15 years of experience, we specialize in creating innovative architectural solutions that transform spaces and communities across the region.': 'مع أكثر من 15 عاماً من الخبرة، نتخصص في إنشاء حلول معمارية مبتكرة تحول المساحات والمجتمعات في المنطقة.',
    'Our commitment to sustainable design and cutting-edge technology sets us apart, delivering projects that stand as landmarks for generations.': 'التزامنا بالتصميم المستدام والتكنولوجيا المتطورة يميزنا، ونقدم مشاريع تقف كمعالم للأجيال.',
    'Projects Completed': 'مشاريع مكتملة',
    'Awards Won': 'جوائز محققة',
    'Years Experience': 'سنوات خبرة',
    'Years': 'سنوات',
    'of Excellence': 'من التميز',
    'What We Do': 'ما نقدمه',
    'Our Services': 'خدماتنا',
    'Commercial Architecture': 'العمارة التجارية',
    'Office buildings, retail spaces, and mixed-use developments that maximize functionality and aesthetic appeal.': 'مباني مكاتب ومساحات تجارية ومشاريع متعددة الاستخدامات تعظم الوظيفة والجاذبية الجمالية.',
    'Residential Design': 'التصميم السكني',
    'Custom homes and residential complexes designed for modern living with sustainable features.': 'منازل مخصصة ومجمعات سكنية مصممة للحياة العصرية بميزات مستدامة.',
    'Sustainable Design': 'التصميم المستدام',
    'Eco-friendly solutions incorporating green building practices and renewable energy systems.': 'حلول صديقة للبيئة تتضمن ممارسات البناء الأخضر وأنظمة الطاقة المتجددة.',
    'Historic Renovation': 'ترميم المباني التاريخية',
    'Preserving architectural heritage while adapting historic buildings for contemporary use.': 'الحفاظ على التراث المعماري مع تكييف المباني التاريخية للاستخدام المعاصر.',
    'Interior Design': 'التصميم الداخلي',
    'Complete interior solutions that complement architectural design with functional beauty.': 'حلول داخلية كاملة تكمل التصميم المعماري بجمال وظيفي.',
    'Project Management': 'إدارة المشاريع',
    'End-to-end project oversight ensuring timely delivery and quality construction.': 'إشراف شامل على المشاريع يضمن التسليم في الوقت المحدد والبناء عالي الجودة.',
    'Our Work': 'أعمالنا',
    'Featured Projects': 'مشاريع مميزة',
    'All': 'الكل',
    'Commercial': 'تجاري',
    'Residential': 'سكني',
    'Sustainable': 'مستدام',
    'View Details': 'عرض التفاصيل',
    'The People': 'الأشخاص',
    'Our Team': 'فريقنا',
    'Head Manager': 'المدير العام',
    'Senior Engineer': 'مهندس أول',
    'Contact': 'اتصل بنا',
    'Address': 'العنوان',
    'Phone': 'الهاتف',
    'Email': 'البريد الإلكتروني',
    'Your Name': 'اسمك',
    'Your Email': 'بريدك الإلكتروني',
    'Project Type': 'نوع المشروع',
    'Tell us about your project': 'أخبرنا عن مشروعك',
    'Send Message': 'إرسال الرسالة',
    'ANNAW ARCHITECTURE': 'أناو للهندسة المعمارية',
    'Facebook': 'فيسبوك'
};

let lang = 'en';
const store = new Map();

window.addEventListener('load', () => {
    document.querySelectorAll('.hero-label, .hero-desc, .btn-gold, .btn-outline, .divider span, .section-label, .about h2, .about p, .about-stat .l, .about-badge, .services h2, .service-card h3, .service-card p, .projects h2, .filter-btn, .project-cat, .project-link-btn, .team h2, .team-info h3, .team-info p, .contact-left h2, .contact-item-text strong, .footer-logo, .footer-links a, .nav-links a, input, textarea').forEach(el => {
        const txt = el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' ? el.placeholder : el.textContent.trim();
        if (txt && tr[txt]) store.set(el, txt);
    });
    
    document.getElementById('langToggle')?.addEventListener('click', () => {
        lang = lang === 'en' ? 'ar' : 'en';
        document.body.style.direction = lang === 'ar' ? 'rtl' : 'ltr';
        document.getElementById('langToggle').textContent = lang === 'en' ? 'العربية' : 'English';
        
        const h1 = document.querySelector('.hero h1');
        if (h1) h1.innerHTML = lang === 'ar' ? 'نصمم مساحات<br><em>الغد</em> اليوم' : "Designing <em>Tomorrow's</em><br>Spaces Today";
        
        const h2 = document.querySelector('.contact-left h2');
        if (h2) h2.innerHTML = lang === 'ar' ? 'لنبني<br><em>شيئاً</em><br>معاً' : "Let's Build<br><em>Something</em><br>Together";
        
        store.forEach((orig, el) => {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = lang === 'ar' ? tr[orig] : orig;
            } else {
                el.textContent = lang === 'ar' ? tr[orig] : orig;
            }
        });
    });
});
