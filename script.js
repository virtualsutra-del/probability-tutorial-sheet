/* ==========================================
   Probability Learning Portal - JavaScript
   Interactive Features & Kinetic Effects
   ========================================== */

// Smooth Page Load Animations
document.addEventListener('DOMContentLoaded', () => {
    // Add loaded class to body for animations
    document.body.classList.add('loaded');

    // Initialize all interactive features
    initQuestionModules();
    initSmoothScroll();
    initTabSwitching();
    // Kinetic effects disabled
});

/* ==========================================
   Question Module Expansion/Collapse
   ========================================== */
function initQuestionModules() {
    const questionHeaders = document.querySelectorAll('.question-header');

    questionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const questionModule = header.parentElement;
            const content = questionModule.querySelector('.question-content');
            const isExpanded = questionModule.classList.contains('expanded');

            if (isExpanded) {
                // Collapse
                questionModule.classList.remove('expanded');
                content.style.maxHeight = null;
            } else {
                // Collapse all other questions first (accordion behavior)
                document.querySelectorAll('.question-module.expanded').forEach(module => {
                    module.classList.remove('expanded');
                    module.querySelector('.question-content').style.maxHeight = null;
                });

                // Expand this question
                questionModule.classList.add('expanded');
                content.style.maxHeight = content.scrollHeight + 'px';

                // Smooth scroll to question
                setTimeout(() => {
                    header.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 300);
            }
        });
    });
}

/* ==========================================
   Tab Switching for 6-Section Format
   ========================================== */
function initTabSwitching() {
    const tabButtons = document.querySelectorAll('.tab-btn');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabGroup = button.closest('.tabs-container');
            const targetTab = button.dataset.tab;

            // Remove active class from all tabs in this group
            tabGroup.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });

            tabGroup.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });

            // Add active class to clicked tab
            button.classList.add('active');
            const targetContent = tabGroup.querySelector(`[data-tab-content="${targetTab}"]`);
            if (targetContent) {
                targetContent.classList.add('active');

                // Animate content appearance
                targetContent.style.animation = 'fadeInContent 0.4s ease-out';
            }
        });
    });
}

/* ==========================================
   Smooth Scroll Navigation
   ========================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ==========================================
   Kinetic Effects - Mouse Interactions
   ========================================== */
// Kinetic effects removed

/* ==========================================
   Scroll Reveal Animation
   ========================================== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements when they're added to the page
document.addEventListener('DOMContentLoaded', () => {
    const elementsToReveal = document.querySelectorAll('.question-module, .note-box');
    elementsToReveal.forEach(el => observer.observe(el));
});

/* ==========================================
   Math Rendering Helper
   ========================================== */
function formatMathNotation() {
    // Simple math notation formatting for common symbols
    const mathElements = document.querySelectorAll('.math-notation');

    mathElements.forEach(element => {
        let text = element.textContent;

        // Replace common patterns
        text = text.replace(/\^(\d+)/g, '<sup>$1</sup>');
        text = text.replace(/_(\d+)/g, '<sub>$1</sub>');

        element.innerHTML = text;
    });
}

// Call on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', formatMathNotation);
} else {
    formatMathNotation();
}

/* ==========================================
   Utility: Scroll Progress Indicator
   ========================================== */
function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Initialize if progress bar exists
window.addEventListener('load', initScrollProgress);
