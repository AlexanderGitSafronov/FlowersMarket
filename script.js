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

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Gallery Lightbox functionality
const galleryItems = document.querySelectorAll('.product-card[data-gallery-index]');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxCounter = document.getElementById('lightboxCounter');

let currentLightboxIndex = 0;
const galleryImages = [];

// Collect gallery images
galleryItems.forEach((item, index) => {
    const imageElement = item.querySelector('.product-image');
    const imageSrc = imageElement.getAttribute('data-image');
    
    galleryImages.push(imageSrc);

    // Add click event to open lightbox
    imageElement.addEventListener('click', () => {
        openLightbox(index);
    });
});

function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightboxContent() {
    lightboxImage.src = galleryImages[currentLightboxIndex];
    lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${galleryImages.length}`;
}

function nextLightboxImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % galleryImages.length;
    updateLightboxContent();
}

function prevLightboxImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxContent();
}

// Event listeners for lightbox
lightboxClose.addEventListener('click', closeLightbox);
lightboxNext.addEventListener('click', nextLightboxImage);
lightboxPrev.addEventListener('click', prevLightboxImage);

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    switch(e.key) {
        case 'Escape':
            closeLightbox();
            break;
        case 'ArrowLeft':
            prevLightboxImage();
            break;
        case 'ArrowRight':
            nextLightboxImage();
            break;
    }
});

// Touch support for lightbox
let lightboxStartX = 0;
let lightboxCurrentX = 0;
let lightboxIsDragging = false;

lightbox.addEventListener('touchstart', (e) => {
    lightboxStartX = e.touches[0].clientX;
    lightboxIsDragging = true;
});

lightbox.addEventListener('touchmove', (e) => {
    if (!lightboxIsDragging) return;
    e.preventDefault();
    lightboxCurrentX = e.touches[0].clientX;
});

lightbox.addEventListener('touchend', () => {
    if (!lightboxIsDragging) return;
    lightboxIsDragging = false;
    
    const deltaX = lightboxStartX - lightboxCurrentX;
    
    if (Math.abs(deltaX) > 50) {
        if (deltaX > 0) {
            nextLightboxImage();
        } else {
            prevLightboxImage();
        }
    }
});

// Video Gallery functionality
const videoCards = document.querySelectorAll('.video-card[data-video]');
const videoModal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const videoSourceMp4 = document.getElementById('videoSourceMp4');
const videoSourceWebm = document.getElementById('videoSourceWebm');
const videoSourceOgg = document.getElementById('videoSourceOgg');
const videoClose = document.getElementById('videoClose');
const videoTitle = document.getElementById('videoTitle');
const videoDescription = document.getElementById('videoDescription');

// Add click events to video cards
videoCards.forEach(card => {
    card.addEventListener('click', () => {
        const videoSrc = card.getAttribute('data-video');
        const overlay = card.querySelector('.video-overlay');
        const title = overlay.querySelector('h3').textContent;
        const description = overlay.querySelector('p').textContent;
        
        openVideoModal(videoSrc, title, description);
    });
});

function openVideoModal(videoSrc, title, description) {
    // Get file path without extension
    const basePath = videoSrc.replace(/\.[^/.]+$/, "");
    
    // Set multiple source formats for better compatibility
    videoSourceMp4.src = basePath + '.mp4';
    videoSourceWebm.src = basePath + '.webm';
    videoSourceOgg.src = basePath + '.ogg';
    
    videoTitle.textContent = title;
    videoDescription.textContent = description;
    
    // Force video to reload with new sources
    modalVideo.load();
    
    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Set video quality preferences
    modalVideo.addEventListener('loadedmetadata', () => {
        // Try to set highest quality
        if (modalVideo.videoWidth && modalVideo.videoHeight) {
            console.log(`Video resolution: ${modalVideo.videoWidth}x${modalVideo.videoHeight}`);
        }
    }, { once: true });
    
    // Auto-play after modal opens
    setTimeout(() => {
        modalVideo.play().catch(e => {
            console.log('Video autoplay prevented:', e);
        });
    }, 300);
}

function closeVideoModal() {
    videoModal.classList.remove('active');
    document.body.style.overflow = '';
    modalVideo.pause();
    
    // Clear all sources
    videoSourceMp4.src = '';
    videoSourceWebm.src = '';
    videoSourceOgg.src = '';
    modalVideo.load();
}

// Event listeners for video modal
videoClose.addEventListener('click', closeVideoModal);

// Close video modal when clicking outside
videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        closeVideoModal();
    }
});

// Keyboard navigation for video modal
document.addEventListener('keydown', (e) => {
    if (videoModal.classList.contains('active')) {
        switch(e.key) {
            case 'Escape':
                closeVideoModal();
                break;
            case ' ':
            case 'k':
                e.preventDefault();
                if (modalVideo.paused) {
                    modalVideo.play();
                } else {
                    modalVideo.pause();
                }
                break;
            case 'f':
                e.preventDefault();
                if (modalVideo.requestFullscreen) {
                    modalVideo.requestFullscreen();
                } else if (modalVideo.webkitRequestFullscreen) {
                    modalVideo.webkitRequestFullscreen();
                } else if (modalVideo.msRequestFullscreen) {
                    modalVideo.msRequestFullscreen();
                }
                break;
        }
    }
});

// Video controls enhancement
modalVideo.addEventListener('loadedmetadata', () => {
    // Video loaded successfully
    console.log('Video loaded');
});

modalVideo.addEventListener('error', (e) => {
    console.error('Video loading error:', e);
    
    // Clear any existing error messages
    const existingError = document.querySelector('.video-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Show user-friendly error message
    const errorMessage = document.createElement('div');
    errorMessage.className = 'video-error';
    errorMessage.innerHTML = `
        <div class="error-content">
            <h3>Відео недоступне</h3>
            <p>Не вдалося завантажити відео файл.</p>
            <p><strong>Перевірте:</strong></p>
            <ul>
                <li>Чи існує файл у папці <code>videos/</code></li>
                <li>Формат файлу (MP4, WebM, OGG)</li>
                <li>Назва файлу відповідає коду</li>
                <li>Використовуєте локальний сервер</li>
            </ul>
        </div>
    `;
    
    const videoContainer = document.querySelector('.video-container');
    videoContainer.appendChild(errorMessage);
});

// Add video quality enhancement
modalVideo.addEventListener('loadstart', () => {
    // Force HD quality if available
    if (modalVideo.videoTracks) {
        modalVideo.videoTracks.forEach(track => {
            if (track.label.includes('HD') || track.label.includes('1080') || track.label.includes('720')) {
                track.selected = true;
            }
        });
    }
});

// Portfolio Slider functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const sliderTrack = document.getElementById('sliderTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('sliderDots');

// Create dots for slider
for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot';
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll('.dot');

function updateSlider() {
    const translateX = -(currentSlide * (100 / totalSlides));
    sliderTrack.style.transform = `translateX(${translateX}%)`;
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

// Event listeners for slider
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Auto-slide functionality
let autoSlideInterval;

function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 4000);
}

function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

// Start auto-slide
startAutoSlide();

// Pause auto-slide on hover
const sliderContainer = document.querySelector('.slider-container');
sliderContainer.addEventListener('mouseenter', stopAutoSlide);
sliderContainer.addEventListener('mouseleave', startAutoSlide);

// Touch/swipe support for slider
let startX = 0;
let currentX = 0;
let isDragging = false;

sliderContainer.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
    stopAutoSlide();
});

sliderContainer.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    currentX = e.touches[0].clientX;
});

sliderContainer.addEventListener('touchend', () => {
    if (!isDragging) return;
    isDragging = false;
    
    const deltaX = startX - currentX;
    
    if (Math.abs(deltaX) > 50) {
        if (deltaX > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
    
    startAutoSlide();
});

// Buy button functionality
document.querySelectorAll('.buy-button').forEach(button => {
    button.addEventListener('click', function() {
        const productName = this.closest('.product-card').querySelector('.product-name').textContent;
        const productPrice = this.closest('.product-card').querySelector('.product-price').textContent;
        
        // Scroll to contact form
        document.querySelector('#contact').scrollIntoView({
            behavior: 'smooth'
        });
        
        // Pre-fill the comment field
        setTimeout(() => {
            const messageField = document.querySelector('#message');
            messageField.value = `Хочу замовити ${productName} за ${productPrice}`;
            messageField.focus();
        }, 800);
    });
});

// CTA button functionality
document.querySelector('.cta-button').addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('#contact').scrollIntoView({
        behavior: 'smooth'
    });
});

// Header background change on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Phone number formatting
document.querySelector('#phone').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 0) {
        if (value.length <= 3) {
            value = `+38 (0${value}`;
        } else if (value.length <= 6) {
            value = `+38 (0${value.slice(1, 3)}) ${value.slice(3)}`;
        } else if (value.length <= 8) {
            value = `+38 (0${value.slice(1, 3)}) ${value.slice(3, 6)}-${value.slice(6)}`;
        } else {
            value = `+38 (0${value.slice(1, 3)}) ${value.slice(3, 6)}-${value.slice(6, 8)}-${value.slice(8, 10)}`;
        }
    }
    e.target.value = value;
});

// Form submission
document.querySelector('#contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Дякуємо за заявку! Ми зв\'яжемося з вами найближчим часом.');
});

// Keyboard navigation for slider (optional)
document.addEventListener('keydown', (e) => {
    // Only if lightbox and video modal are not active
    if (lightbox.classList.contains('active') || videoModal.classList.contains('active')) return;
    
    if (e.key === 'ArrowLeft') {
        prevSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Any initialization code can go here
    console.log('Сайт МільніКвіти загружено успішно!');
});