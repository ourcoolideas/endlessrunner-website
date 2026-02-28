/**
 * Rodolfo Website Scripts
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Header Scroll Effect ---
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Carousel Logic ---
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-button.next');
    const prevButton = document.querySelector('.carousel-button.prev');
    const indicators = Array.from(document.querySelectorAll('.carousel-indicator'));
    
    let currentSlideIndex = 0;
    
    function updateCarousel(index) {
        // Handle wrap-around
        if (index >= slides.length) {
            currentSlideIndex = 0;
        } else if (index < 0) {
            currentSlideIndex = slides.length - 1;
        } else {
            currentSlideIndex = index;
        }
        
        // Move track
        const amountToMove = -100 * currentSlideIndex;
        track.style.transform = `translateX(${amountToMove}%)`;
        
        // Update indicators
        indicators.forEach((indicator, i) => {
            if (i === currentSlideIndex) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }

    // Next/Prev Buttons
    nextButton.addEventListener('click', () => {
        updateCarousel(currentSlideIndex + 1);
    });

    prevButton.addEventListener('click', () => {
        updateCarousel(currentSlideIndex - 1);
    });

    // Indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            updateCarousel(index);
        });
    });

    // Auto-advance carousel every 4 seconds
    const autoplayInterval = setInterval(() => {
        updateCarousel(currentSlideIndex + 1);
    }, 4000);

    // Pause auto-advance on hover
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', () => {
        clearInterval(autoplayInterval);
    });

    // --- Smooth Scrolling for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // offset for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

});
