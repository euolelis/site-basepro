/**
 * @file Main script for BasePro landing page functionality.
 * @description Handles element animations on scroll and the WhatsApp widget logic.
 * Optimized for performance by removing redundant smooth-scroll scripts and CSS injection.
 */

document.addEventListener('DOMContentLoaded', () => {

    /**
     * ------------------------------------------------------------------
     * 1. FADE-IN ANIMATION ON SCROLL (Intersection Observer)
     * ------------------------------------------------------------------
     * Uses the Intersection Observer API to toggle CSS classes.
     * Styles are now defined in style.css to prevent FOUC (Flash of Unstyled Content).
     */
    const animatedElements = document.querySelectorAll('.fade-on-scroll');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target); // Stop observing after animation runs once
                }
            });
        }, { 
            threshold: 0.15, // Trigger when 15% of element is visible
            rootMargin: "0px 0px -50px 0px" // Offset to trigger slightly before bottom
        });

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback for very old browsers: show elements immediately
        animatedElements.forEach(element => element.classList.add('is-visible'));
    }

    /**
     * ------------------------------------------------------------------
     * 2. WHATSAPP WIDGET LOGIC
     * ------------------------------------------------------------------
     * Manages the delayed appearance of the WhatsApp popup and handles
     * the closing functionality.
     */
    const waPopup = document.getElementById('wa-popup');
    const waCloseButton = document.getElementById('wa-close-btn');

    if (waPopup) {
        // Delay popup appearance to not annoy user immediately
        setTimeout(() => {
            requestAnimationFrame(() => {
                waPopup.classList.add('show');
            });
        }, 4000); // 4 seconds delay
    }

    if (waCloseButton && waPopup) {
        waCloseButton.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent triggering other click events
            waPopup.classList.remove('show');
        });
    }
});