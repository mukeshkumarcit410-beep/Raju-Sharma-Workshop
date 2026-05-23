/* script.js */
document.addEventListener('DOMContentLoaded', () => {
    // Modals
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const forgotPwdModal = document.getElementById('forgotPwdModal');
    const moreModal = document.getElementById('moreModal');
    const galleryModal = document.getElementById('galleryModal');
    const allUpdatesModal = document.getElementById('allUpdatesModal');
    const appointmentModal = document.getElementById('appointmentModal');
    const catalogModal = document.getElementById('catalogModal');
    const aboutUsModal = document.getElementById('aboutUsModal');
    const contactSupportModal = document.getElementById('contactSupportModal');
    
    // Buttons
    const serviceUpdatesBtn = document.getElementById('serviceUpdatesBtn');
    const moreBtn = document.getElementById('moreBtn');
    const galleryBtn = document.getElementById('galleryBtn');
    const workingHoursBtn = document.getElementById('workingHoursBtn');
    const viewAllUpdatesBtn = document.getElementById('viewAllUpdatesBtn');
    const newAppointmentBtn = document.getElementById('newAppointmentBtn');
    const viewCatalogBtn = document.getElementById('viewCatalogBtn');
    const aboutUsBtn = document.getElementById('aboutUsBtn');
    
    // Close Buttons
    const closeMore = document.getElementById('closeMore');
    const closeGallery = document.getElementById('closeGallery');
    const closeAllUpdates = document.getElementById('closeAllUpdates');
    const closeAppointment = document.getElementById('closeAppointment');
    const closeCatalog = document.getElementById('closeCatalog');
    const closeAboutUs = document.getElementById('closeAboutUs');
    const closeContactSupport = document.getElementById('closeContactSupport');

    const workingHoursModal = document.getElementById('workingHoursModal');
    const closeWorkingHours = document.getElementById('closeWorkingHours');

    const noticeDetailModal = document.getElementById('noticeDetailModal');
    const closeNoticeDetail = document.getElementById('closeNoticeDetail');

    // Open modals & Actions
    if (workingHoursBtn) {
        workingHoursBtn.addEventListener('click', () => {
            if (workingHoursModal) workingHoursModal.style.display = 'flex';
        });
    }

    if (galleryBtn) galleryBtn.addEventListener('click', (e) => { e.preventDefault(); galleryModal.style.display = 'flex'; });
    if (viewAllUpdatesBtn) viewAllUpdatesBtn.addEventListener('click', () => allUpdatesModal.style.display = 'flex');

    // Make Read Notice buttons open the detailed modal
    const readMoreBtns = document.querySelectorAll('.read-more');
    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const parent = btn.closest('.notice-item');
            if (parent && noticeDetailModal) {
                const dateText = parent.querySelector('.date') ? parent.querySelector('.date').innerText : '';
                const contentText = parent.querySelector('p') ? parent.querySelector('p').innerText : '';
                const isNew = parent.querySelector('.badge') !== null;
                
                document.getElementById('noticeDetailDate').innerText = dateText;
                document.getElementById('noticeDetailContent').innerText = contentText;
                document.getElementById('noticeDetailBadge').style.display = isNew ? 'inline-block' : 'none';
                
                noticeDetailModal.style.display = 'flex';
            }
        });
    });
    
    if (newAppointmentBtn) newAppointmentBtn.addEventListener('click', () => appointmentModal.style.display = 'flex');
    if (viewCatalogBtn) viewCatalogBtn.addEventListener('click', () => catalogModal.style.display = 'flex');
    
    if (aboutUsBtn) {
        aboutUsBtn.addEventListener('click', (e) => { 
            e.preventDefault(); 
            if(moreModal) moreModal.style.display = 'none'; 
            if(aboutUsModal) aboutUsModal.style.display = 'flex'; 
        });
    }

    if (serviceUpdatesBtn) {
        serviceUpdatesBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const rightCol = document.querySelector('.col-right');
            if(rightCol) {
                rightCol.scrollIntoView({ behavior: 'smooth' });
                rightCol.style.transition = 'box-shadow 0.5s';
                rightCol.style.boxShadow = '0 0 0 4px var(--primary-color)';
                setTimeout(() => {
                    rightCol.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)';
                }, 1500);
            }
        });
    }

    if (moreBtn) moreBtn.addEventListener('click', (e) => { e.preventDefault(); moreModal.style.display = 'flex'; });

    // Close modals
    if (closeWorkingHours) closeWorkingHours.addEventListener('click', () => workingHoursModal.style.display = 'none');
    if (closeNoticeDetail) closeNoticeDetail.addEventListener('click', () => noticeDetailModal.style.display = 'none');
    if (closeMore) closeMore.addEventListener('click', () => moreModal.style.display = 'none');
    if (closeGallery) closeGallery.addEventListener('click', () => galleryModal.style.display = 'none');
    if (closeAllUpdates) closeAllUpdates.addEventListener('click', () => allUpdatesModal.style.display = 'none');
    if (closeAppointment) closeAppointment.addEventListener('click', () => appointmentModal.style.display = 'none');
    if (closeCatalog) closeCatalog.addEventListener('click', () => catalogModal.style.display = 'none');
    if (closeAboutUs) closeAboutUs.addEventListener('click', () => aboutUsModal.style.display = 'none');
    if (closeContactSupport) closeContactSupport.addEventListener('click', () => contactSupportModal.style.display = 'none');

    // Close if clicked outside the modal content
    window.addEventListener('click', (e) => {
        const modals = [moreModal, galleryModal, allUpdatesModal, appointmentModal, catalogModal, aboutUsModal, contactSupportModal, workingHoursModal, noticeDetailModal];
        modals.forEach(modal => {
            if (modal && e.target === modal) modal.style.display = 'none';
        });
    });

    // Gallery scroll and dot logic
    const galleryContainer = document.querySelector('.gallery-container');
    const galleryDots = document.querySelectorAll('.gallery-indicators .dot');

    if (galleryContainer && galleryDots.length > 0) {
        galleryContainer.addEventListener('scroll', () => {
            const scrollLeft = galleryContainer.scrollLeft;
            const containerWidth = galleryContainer.clientWidth;
            const activeIndex = Math.round(scrollLeft / containerWidth);
            
            galleryDots.forEach((dot, index) => {
                if (index === activeIndex) dot.classList.add('active');
                else dot.classList.remove('active');
            });
        });

        galleryDots.forEach((dot, index) => {
            dot.style.cursor = 'pointer';
            dot.addEventListener('click', () => {
                const containerWidth = galleryContainer.clientWidth;
                galleryContainer.scrollTo({ left: index * containerWidth, behavior: 'smooth' });
            });
        });
    }

    // Auto Slider for New Gallery Showcase
    const showcase = document.querySelector('.gallery-showcase');
    if (showcase) {
        let isAutoScrolling = true;
        
        // Stop auto scrolling when user interacts
        showcase.addEventListener('mouseenter', () => isAutoScrolling = false);
        showcase.addEventListener('mouseleave', () => isAutoScrolling = true);
        showcase.addEventListener('touchstart', () => isAutoScrolling = false, {passive: true});
        showcase.addEventListener('touchend', () => {
            setTimeout(() => isAutoScrolling = true, 3000); // Resume after 3s
        }, {passive: true});

        setInterval(() => {
            if (!isAutoScrolling) return;
            
            const firstCard = showcase.querySelector('.gallery-card');
            if(!firstCard) return;
            
            // card width + gap (2rem = 32px usually)
            const cardWidth = firstCard.offsetWidth + 32; 
            const maxScroll = showcase.scrollWidth - showcase.clientWidth;
            
            // if we've reached the end
            if (showcase.scrollLeft >= maxScroll - 10) {
                showcase.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                showcase.scrollBy({ left: cardWidth, behavior: 'smooth' });
            }
        }, 2500); // Change image every 2.5 seconds
    }

    // Home Page Auto Slider
    const homeSlider = document.getElementById('homeAutoSlider');
    if (homeSlider) {
        const slides = homeSlider.querySelectorAll('.home-slide');
        const dots = homeSlider.querySelectorAll('.home-slider-dots .dot');
        let currentSlide = 0;
        let slideInterval;

        const goToSlide = (index) => {
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            
            currentSlide = index;
            
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        };

        const nextSlide = () => {
            let next = (currentSlide + 1) % slides.length;
            goToSlide(next);
        };

        slideInterval = setInterval(nextSlide, 4000);

        // Click on dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                clearInterval(slideInterval);
                goToSlide(index);
                slideInterval = setInterval(nextSlide, 4000);
            });
        });
    }

    // Captcha Refresh Logic
    const refreshIcons = document.querySelectorAll('.refresh-icon');
    refreshIcons.forEach(icon => {
        icon.addEventListener('click', (e) => {
            const captchaImg = e.target.previousElementSibling;
            if (captchaImg && captchaImg.classList.contains('captcha-img')) {
                const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
                let randomText = '';
                for (let i = 0; i < 6; i++) {
                    randomText += chars.charAt(Math.floor(Math.random() * chars.length));
                }
                captchaImg.src = `https://dummyimage.com/180x50/e2e8f0/0f172a&text=${randomText}`;
                
                // Add a small rotation animation to the icon
                icon.style.transition = 'transform 0.3s';
                icon.style.transform = `rotate(${Math.random() * 360}deg)`;
            }
        });
    });

    // Scroll Animation Logic
    const scrollObserverOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, scrollObserverOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        scrollObserver.observe(el);
    });

    // Font Resizing Logic
    const fontDecrease = document.getElementById('fontDecrease');
    const fontReset = document.getElementById('fontReset');
    const fontIncrease = document.getElementById('fontIncrease');
    const htmlElement = document.documentElement;

    if (fontDecrease && fontReset && fontIncrease) {
        let currentSize = 16; // Base font size

        fontDecrease.addEventListener('click', () => {
            currentSize = Math.max(12, currentSize - 1);
            htmlElement.style.fontSize = `${currentSize}px`;
        });

        fontReset.addEventListener('click', () => {
            currentSize = 16;
            htmlElement.style.fontSize = `${currentSize}px`;
        });

        fontIncrease.addEventListener('click', () => {
            currentSize = Math.min(22, currentSize + 1);
            htmlElement.style.fontSize = `${currentSize}px`;
        });
    }
});
