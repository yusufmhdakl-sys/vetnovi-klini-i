/**
 * Demircioğlu Mobilya - Main Javascript File
 * Handles: Bilingual routing, Mobile Nav, Scroll tracking, Portfolio filters, Before/After slider & WhatsApp contact form.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Language Switcher Logic
    // ==========================================
    const langBtns = document.querySelectorAll('.lang-btn');
    const body = document.body;
    
    const pageTitles = {
        tr: 'Demircioğlu Mobilya | Ümraniye Marangoz & Özel Mobilya İmalatı',
        en: 'Demircioğlu Mobilya | Ümraniye Carpentry & Custom Furniture Making'
    };

    const pageDescriptions = {
        tr: 'Demircioğlu Mobilya - Ümraniye ve İstanbul genelinde 15 yıllık tecrübeyle dolap imalatı, mobilya montajı, tamiri ve özel tasarım marangozluk hizmetleri sunuyoruz.',
        en: 'Demircioğlu Mobilya - We offer cabinet making, furniture assembly, repair, and custom design carpentry services with 15 years of experience in Ümraniye and throughout Istanbul.'
    };

    function setLanguage(lang) {
        // Toggle body classes
        if (lang === 'en') {
            body.classList.remove('lang-tr');
            body.classList.add('lang-en');
            document.documentElement.setAttribute('lang', 'en');
        } else {
            body.classList.remove('lang-en');
            body.classList.add('lang-tr');
            document.documentElement.setAttribute('lang', 'tr');
        }

        // Save selection
        localStorage.setItem('selected-lang', lang);

        // Update active class on switcher buttons
        langBtns.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update title and meta description
        document.title = pageTitles[lang];
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute('content', pageDescriptions[lang]);
        }

        // Update placeholders
        document.querySelectorAll('[data-placeholder-tr]').forEach(el => {
            const trPlaceholder = el.getAttribute('data-placeholder-tr');
            const enPlaceholder = el.getAttribute('data-placeholder-en');
            el.placeholder = lang === 'en' ? enPlaceholder : trPlaceholder;
        });

        // Update select dropdown option texts dynamically
        document.querySelectorAll('option[data-text-tr]').forEach(opt => {
            const trText = opt.getAttribute('data-text-tr');
            const enText = opt.getAttribute('data-text-en');
            opt.textContent = lang === 'en' ? enText : trText;
        });
    }

    // Event listener for lang buttons
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Initialize from localStorage or default to Turkish
    const savedLang = localStorage.getItem('selected-lang') || 'tr';
    setLanguage(savedLang);


    // ==========================================
    // 2. Mobile Menu Toggle
    // ==========================================
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const isOpen = navMenu.classList.contains('open');
            mobileToggle.innerHTML = isOpen 
                ? '<i class="fa-solid fa-xmark"></i>' 
                : '<i class="fa-solid fa-bars"></i>';
        });

        // Close mobile nav when clicking on link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }


    // ==========================================
    // 3. Sticky Header & Scroll Active Link
    // ==========================================
    const mainHeader = document.querySelector('.main-header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky class
        if (window.scrollY > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }

        // Active link tracking
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 100; // Offset for header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });


    // ==========================================
    // 4. Portfolio Filter System
    // ==========================================
    const portfolioTabs = document.querySelectorAll('.portfolio-tab');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    portfolioTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active state
            portfolioTabs.forEach(t => t.classList.remove('active'));
            // Add active state to clicked tab
            tab.classList.add('active');

            const filterValue = tab.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });


    // ==========================================
    // 5. Before & After Range Slider
    // ==========================================
    const baRange = document.getElementById('baRange');
    const baAfter = document.getElementById('baAfter');
    const baHandle = document.getElementById('baHandle');
    const baSlider = document.getElementById('baSlider');
    const baAfterImg = baAfter ? baAfter.querySelector('img') : null;

    if (baRange && baAfter && baHandle && baSlider) {
        const updateSlider = () => {
            const val = baRange.value;
            baAfter.style.width = `${val}%`;
            baHandle.style.left = `${val}%`;
            if (baAfterImg) {
                baAfterImg.style.width = `${baSlider.offsetWidth}px`;
            }
        };

        // Listen for input (real-time changes)
        baRange.addEventListener('input', updateSlider);
        
        // Listen for window resize to maintain pixel alignment
        window.addEventListener('resize', updateSlider);

        // Initialize
        updateSlider();
    }


    // ==========================================
    // 6. WhatsApp Contact Form Redirection
    // ==========================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('formName').value.trim();
            const phone = document.getElementById('formPhone').value.trim();
            const service = document.getElementById('formService').value;
            const message = document.getElementById('formMessage').value.trim();
            const currentLang = body.classList.contains('lang-en') ? 'en' : 'tr';

            // Phone format validation (simple)
            if (name === '' || phone === '' || service === '' || message === '') {
                alert(currentLang === 'en' 
                    ? 'Please fill in all fields.' 
                    : 'Lütfen tüm alanları doldurunuz.');
                return;
            }

            // Construct Message
            let text = '';
            if (currentLang === 'en') {
                text = `Hello Demircioğlu Mobilya,\n\nI would like to get a quote details:\n` +
                       `*Name:* ${name}\n` +
                       `*Phone:* ${phone}\n` +
                       `*Requested Service:* ${service}\n` +
                       `*Message:* ${message}`;
            } else {
                text = `Merhaba Demircioğlu Mobilya,\n\nFiyat teklifi almak istiyorum:\n` +
                       `*İsim Soyisim:* ${name}\n` +
                       `*Telefon:* ${phone}\n` +
                       `*Talep Edilen Hizmet:* ${service}\n` +
                       `*Proje Detayları:* ${message}`;
            }

            // Encode and generate link
            const whatsappNumber = '905362210760';
            const encodedText = encodeURIComponent(text);
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

            // Elegant redirection notice
            const noticeMsg = currentLang === 'en'
                ? 'Your request details are ready! You are being redirected to WhatsApp to send the message directly to our workshop.'
                : 'Teklif detaylarınız hazırlandı! Talebinizi atölyemize doğrudan iletmeniz için şimdi WhatsApp\'a yönlendiriliyorsunuz.';
            
            alert(noticeMsg);
            
            // Redirect
            window.open(whatsappUrl, '_blank');
            
            // Reset Form
            contactForm.reset();
        });
    }

});
