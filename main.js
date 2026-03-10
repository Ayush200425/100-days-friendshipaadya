/* ============================================
   100 Days of Friendship — JavaScript
   Handles: scroll animations, navbar, surprise
   modal, photo upload, and counter animation.
   ============================================ */

// Wait for the page to fully load before running
document.addEventListener('DOMContentLoaded', function () {

    // ----- Element References -----
    const navbar       = document.getElementById('navbar');
    const navToggle    = document.getElementById('navToggle');
    const navLinks     = document.getElementById('navLinks');
    const surpriseBtn  = document.getElementById('surpriseBtn');
    const modal        = document.getElementById('surpriseModal');
    const modalClose   = document.getElementById('modalClose');
    const photoUpload  = document.getElementById('photoUpload');
    const uploadPreview = document.getElementById('uploadPreview');
    const uploadPrompt = document.getElementById('uploadPrompt');

    /* ============================================
       1. SCROLL ANIMATIONS (Fade-in on scroll)
       Uses IntersectionObserver for performance.
       ============================================ */
    const fadeElements = document.querySelectorAll('.fade-in');

    // Create an observer that watches when elements enter the viewport
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                // Add 'visible' class to trigger CSS animation
                entry.target.classList.add('visible');
                // Stop watching this element (animate only once)
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,     // Trigger when 15% of element is visible
        rootMargin: '0px 0px -40px 0px'  // Slightly before entering viewport
    });

    // Start observing all fade-in elements
    fadeElements.forEach(function (el) {
        observer.observe(el);
    });

    /* ============================================
       2. NAVBAR — Shrink on scroll + mobile toggle
       ============================================ */

    // Add 'scrolled' class when user scrolls past 60px
    window.addEventListener('scroll', function () {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Toggle mobile navigation menu
    navToggle.addEventListener('click', function () {
        navLinks.classList.toggle('open');
    });

    // Close mobile menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            navLinks.classList.remove('open');
        });
    });

    /* ============================================
       3. SURPRISE MODAL — Open / Close
       ============================================ */

    // Open modal when surprise button is clicked
    surpriseBtn.addEventListener('click', function () {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scroll
    });

    // Close modal — X button
    modalClose.addEventListener('click', closeModal);

    // Close modal — clicking outside the modal box
    modal.addEventListener('click', function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Close modal — Escape key
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }

    /* ============================================
       4. PHOTO UPLOAD — "Our First Photo Together"
       Lets the user pick a photo and preview it
       in the upload placeholder card.
       ============================================ */

    // When user selects a file, show it as preview
    photoUpload.addEventListener('change', function (event) {
        var file = event.target.files[0];

        if (file && file.type.startsWith('image/')) {
            var reader = new FileReader();

            reader.onload = function (e) {
                // Show the uploaded image
                uploadPreview.src = e.target.result;
                uploadPreview.style.display = 'block';

                // Hide the upload prompt text
                uploadPrompt.style.display = 'none';
            };

            reader.readAsDataURL(file);
        }
    });

    /* ============================================
       5. COUNTER ANIMATION — Animate numbers in
       the About section stats.
       ============================================ */
    const statNumbers = document.querySelectorAll('.stat-number');

    // Observer to trigger counter when stats section is visible
    const counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(function (num) {
        counterObserver.observe(num);
    });

    /**
     * Animates a number from 0 to its data-count value.
     * @param {HTMLElement} element - The element containing data-count attribute
     */
    function animateCounter(element) {
        var target = parseInt(element.getAttribute('data-count'), 10);
        var duration = 2000; // 2 seconds
        var startTime = null;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);

            // Ease-out curve for smooth deceleration
            var eased = 1 - Math.pow(1 - progress, 3);
            var current = Math.floor(eased * target);

            element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                // Ensure we show the exact target at the end
                element.textContent = target.toLocaleString();

                // Add "+" suffix for numbers over 1 (e.g., "1000+")
                if (target > 1) {
                    element.textContent = target.toLocaleString() + '+';
                }
            }
        }

        requestAnimationFrame(step);
    }

    /* ============================================
       6. SMOOTH SCROLL — For older browser support
       (modern browsers handle via CSS scroll-behavior)
       ============================================ */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (event) {
            event.preventDefault();
            var targetId = this.getAttribute('href');
            var targetEl = document.querySelector(targetId);

            if (targetEl) {
                var navHeight = navbar.offsetHeight;
                var targetPosition = targetEl.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
