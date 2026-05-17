/**
 * منصة رواد - الملف البرمجي الموحد
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. منطق شاشة التحميل (Loader) ---
    const loader = document.getElementById('loader');
    if (loader) {
        // ننتظر حتى يتم تحميل كافة موارد الصفحة (الصور، الملفات)
        window.addEventListener('load', () => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500); // يتوافق مع مدة الانتقال في Tailwind
        });
    }

    // --- 2. معالج النماذج الموحد (Forms Handler) ---
    // دالة تقوم بإضافة تأثيرات الإرسال لأي نموذج نعطيها الـ ID الخاص به
    const handleFormSubmission = (formId, successMsg = 'تمت العملية بنجاح!') => {
        const form = document.getElementById(formId);
        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('button');
            if (!btn) return;

            const originalContent = btn.innerHTML;
            btn.innerText = 'جاري الإرسال...';
            btn.disabled = true;

            // محاكاة عملية الإرسال (API Call Simulation)
            setTimeout(() => {
                btn.innerHTML = `<i class="fas fa-check"></i> ${successMsg}`;
                const originalBg = btn.style.backgroundColor;
                btn.style.backgroundColor = '#25d366'; // تغيير اللون للأخضر عند النجاح
                form.reset();

                // إعادة الزر لحالته الأصلية بعد 3 ثوانٍ
                setTimeout(() => {
                    btn.innerHTML = originalContent;
                    btn.style.backgroundColor = originalBg;
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    };

    // --- 3. تحديد الرابط النشط تلقائياً (Active Page Link) ---
    const setActiveLink = () => {
        const currentPath = decodeURIComponent(window.location.pathname.split('/').pop()) || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentPath) {
                link.classList.add('text-primary', 'border-b-2', 'border-primary');
            } else {
                link.classList.remove('text-primary', 'border-b-2', 'border-primary');
            }
        });
    };

    // --- 3. منطق قائمة الموبايل (Mobile Menu) ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('translate-x-full');
        });
    }

    if (closeMenuBtn && mobileMenu) {
        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
        });
    }

    // تفعيل المعالجة لجميع النماذج المعروفة في مشروعك
    handleFormSubmission('contactForm', 'تم إرسال رسالتك بنجاح!');
    handleFormSubmission('newsletterForm', 'شكراً لانضمامك إلينا!');
    handleFormSubmission('webForm', 'تم استلام طلبك!');
    handleFormSubmission('campaignForm', 'شكراً لانضمامك!');
    handleFormSubmission('seoNewsletter', 'تم الاشتراك بنجاح!');
    handleFormSubmission('indexNewsletter', 'سنقوم بالتواصل معك قريباً!');
    setActiveLink();
});