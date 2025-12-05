document.addEventListener('DOMContentLoaded', () => {
    // Scroll Suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Animação de Fade-In ao rolar (Scroll Reveal simples)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    // Seleciona todos os cards e seções para animar
    const elementsToAnimate = document.querySelectorAll('.card, .card-dark, .card-glass, .section-header, .dark-panel');
    
    elementsToAnimate.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.6s ease-out";
        observer.observe(el);
    });
});
// Função para fechar o popup manualmente
function closePopup() {
    document.getElementById('wa-popup').classList.remove('show');
}

// Lógica para mostrar o popup automaticamente
document.addEventListener('DOMContentLoaded', () => {
    // Espera 4 segundos (4000ms) e mostra a mensagem
    setTimeout(() => {
        const popup = document.getElementById('wa-popup');
        if(popup) {
            popup.classList.add('show');
            
            // Toca um somzinho de notificação (opcional, mas aumenta conversão)
            // const audio = new Audio('caminho-do-som.mp3'); 
            // audio.play().catch(e => console.log("Audio bloqueado pelo navegador"));
        }
    }, 4500);
});