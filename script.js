function moveSlide(carouselId, direction) {
    const container = document.getElementById(carouselId);
    const slides = container.querySelectorAll('.carousel-slide');
    const indexSpan = document.getElementById(`index-${carouselId}`);
    
    let currentIndex = Array.from(slides).findIndex(slide => slide.classList.contains('active'));
    
    slides[currentIndex].classList.remove('active');
    
    currentIndex += direction;
    if (currentIndex >= slides.length) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = slides.length - 1;
    }
    
    slides[currentIndex].classList.add('active');
    
    if (indexSpan) {
        const currentFormatted = String(currentIndex + 1).padStart(2, '0');
        const totalFormatted = String(slides.length).padStart(2, '0');
        indexSpan.textContent = `${currentFormatted} / ${totalFormatted}`;
    }
}