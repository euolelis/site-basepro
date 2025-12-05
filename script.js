document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll Suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 2. Animação de Entrada (Fade In)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    // Elementos para animar
    const animatedElements = document.querySelectorAll('.card, .section-header, .panel-dark, .phone-mockup, .benefit-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "all 0.6s ease-out";
        observer.observe(el);
    });

    // 3. Popup do WhatsApp (Delay de 4s)
    setTimeout(() => {
        const popup = document.getElementById('wa-popup');
        if(popup) popup.classList.add('show');
    }, 4000);
});

// Função global para fechar popup
function closePopup() {
    document.getElementById('wa-popup').classList.remove('show');
}