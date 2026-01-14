// Ice Fishing FAQ and Mobile Menu Script

document.addEventListener('DOMContentLoaded', function () {
    // FAQ Functionality
    initFAQ();

    // Mobile Menu Functionality
    initMobileMenu();

    // Data-href Links (affiliate redirects)
    initDataHrefLinks();

    // Smooth Scrolling for Navigation Links
    initSmoothScrolling();

    // Video Lazy Loading
    initVideoLazyLoading();

    // Live Players Notification
    initLivePlayersNotification();

    // Breadcrumb Navigation
    initBreadcrumbNavigation();

    // Demo Play Buttons
    initDemoPlayButtons();

    // Highlight Active Page
    highlightActivePage();
});

// Highlight current page in navigation
function highlightActivePage() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav__link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Check if href matches current path (considering index.html as default)
        if (href === currentPath || (currentPath === 'index.html' && href.startsWith('index.html#'))) {
            // For index.html, we don't necessarily want all # links to be active at start
            // unless it's the exact path or we're on index.html
            if (href === currentPath) {
                link.classList.add('active');
            }
        } else if (href === currentPath) {
            link.classList.add('active');
        }
    });
}

// FAQ Accordion Functionality
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq__question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function () {
            const faqItem = this.closest('.faq__item');
            const answer = faqItem.querySelector('.faq__answer');
            const arrow = this.querySelector('.faq__arrow');
            const isOpen = faqItem.classList.contains('faq__item--open');

            // Close all other FAQ items
            document.querySelectorAll('.faq__item').forEach(item => {
                item.classList.remove('faq__item--open');
                const otherAnswer = item.querySelector('.faq__answer');
                const otherArrow = item.querySelector('.faq__arrow');

                if (otherAnswer) {
                    otherAnswer.style.maxHeight = null;
                }
                if (otherArrow) {
                    otherArrow.style.transform = 'rotate(0deg)';
                }
            });

            // Toggle current item
            if (!isOpen) {
                faqItem.classList.add('faq__item--open');
                if (answer) {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
                if (arrow) {
                    arrow.style.transform = 'rotate(180deg)';
                }
            }
        });
    });
}

// Mobile Menu Functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.querySelector('.nav');

    console.log('Mobile menu elements:', { mobileMenuBtn, nav }); // Debug

    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            console.log('Mobile menu button clicked'); // Debug

            const isExpanded = nav.classList.contains('nav--open');
            nav.classList.toggle('nav--open');
            this.classList.toggle('mobile-menu-btn--active');

            console.log('Menu state:', { isExpanded: !isExpanded, classes: nav.className }); // Debug

            // Update aria-expanded attribute
            this.setAttribute('aria-expanded', !isExpanded);

            // Update aria-label
            const newLabel = isExpanded ? 'Открыть мобильное меню' : 'Закрыть мобильное меню';
            this.setAttribute('aria-label', newLabel);
        });

        // Close mobile menu when clicking on nav links
        const navLinks = document.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                nav.classList.remove('nav--open');
                mobileMenuBtn.classList.remove('mobile-menu-btn--active');

                // Update aria attributes
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileMenuBtn.setAttribute('aria-label', 'Открыть мобильное меню');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function (e) {
            if (!nav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                nav.classList.remove('nav--open');
                mobileMenuBtn.classList.remove('mobile-menu-btn--active');

                // Update aria attributes
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileMenuBtn.setAttribute('aria-label', 'Открыть мобильное меню');
            }
        });
    }
}

// Smooth Scrolling for Navigation Links (excludes data-href links)
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]:not(.data-href)');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            // Skip if this link has data-href (handled by initDataHrefLinks)
            if (this.hasAttribute('data-href')) return;

            const targetId = this.getAttribute('href');
            if (targetId === '#') return; // Skip empty anchors

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header')?.offsetHeight || 70;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Data-href Links Handler (for affiliate redirects)
// Based on original implementation from е site
function initDataHrefLinks() {
    const dataHrefLinks = document.querySelectorAll('.data-href, [data-href]');

    dataHrefLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            const targetUrl = this.getAttribute('data-href');
            if (targetUrl) {
                window.location = targetUrl;  // Redirect in same tab
            }
        });

        // Also handle Enter key for accessibility
        link.addEventListener('keypress', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const targetUrl = this.getAttribute('data-href');
                if (targetUrl) {
                    window.location = targetUrl;
                }
            }
        });
    });
}

// Utility function to add CSS animations
function addFAQAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        .faq__answer {
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.3s ease-out;
        }
        
        .faq__arrow {
            transition: transform 0.3s ease;
        }
        
        .faq__item--open .faq__answer {
            max-height: 200px;
        }
        
        .nav {
            transition: all 0.3s ease;
        }
        
        .mobile-menu-btn {
            transition: all 0.3s ease;
        }
        
        .mobile-menu-btn--active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .mobile-menu-btn--active span:nth-child(2) {
            opacity: 0;
        }
        
        .mobile-menu-btn--active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
        
        @media (max-width: 768px) {
            .nav {
                position: fixed;
                top: 70px;
                left: -100%;
                width: 100%;
                background: white;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                flex-direction: column;
                padding: 1rem;
                z-index: 999;
            }
            
            .nav--open {
                left: 0;
            }
            
            .nav__link {
                padding: 0.75rem 0;
                border-bottom: 1px solid #e2e8f0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize animations
addFAQAnimations();

// Strategy tabs functionality for how-to-play page
function initStrategyTabs() {
    const strategyTabs = document.querySelectorAll('.strategy-tab');
    const strategyPanels = document.querySelectorAll('.strategy-panel');

    if (strategyTabs.length > 0) {
        strategyTabs.forEach(tab => {
            tab.addEventListener('click', function () {
                const targetTab = this.getAttribute('data-tab');

                // Remove active class from all tabs and panels
                strategyTabs.forEach(t => t.classList.remove('active'));
                strategyPanels.forEach(p => p.classList.remove('active'));

                // Add active class to clicked tab and corresponding panel
                this.classList.add('active');
                const targetPanel = document.getElementById(targetTab);
                if (targetPanel) {
                    targetPanel.classList.add('active');
                }
            });
        });
    }
}

// Initialize strategy tabs when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    initStrategyTabs();
});

// Video Lazy Loading Functionality
function initVideoLazyLoading() {
    const playVideoBtn = document.getElementById('playVideoBtn');
    const videoPlaceholder = document.getElementById('videoPlaceholder');
    const videoPlayer = document.getElementById('iceFishingVideo');
    const plinkoVideo = document.getElementById('plinkoVideo');

    // Handle Plinko video play button - uses data-href from HTML
    if (playVideoBtn && videoPlaceholder && plinkoVideo) {
        playVideoBtn.addEventListener('click', function (e) {
            e.preventDefault();
            // Get URL from data-href attribute on the button or parent
            const targetUrl = this.getAttribute('data-href') ||
                this.closest('[data-href]')?.getAttribute('data-href');
            if (targetUrl) {
                window.location = targetUrl;
            }
        });

        // Also handle Enter key for accessibility
        playVideoBtn.addEventListener('keypress', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const targetUrl = this.getAttribute('data-href') ||
                    this.closest('[data-href]')?.getAttribute('data-href');
                if (targetUrl) {
                    window.location = targetUrl;
                }
            }
        });
    }

    // Handle Ice Fishing video (if exists)
    if (playVideoBtn && videoPlaceholder && videoPlayer && !plinkoVideo) {
        playVideoBtn.addEventListener('click', function () {
            // Hide placeholder and show video
            videoPlaceholder.style.display = 'none';
            videoPlayer.style.display = 'block';

            // Load and play video
            videoPlayer.load();
            videoPlayer.play().catch(function (error) {
                console.log('Автовоспроизведение заблокировано:', error);
                // Если автовоспроизведение заблокировано, просто показываем видео
                videoPlayer.style.display = 'block';
            });

            // Add loading state
            videoPlayer.addEventListener('loadstart', function () {
                videoPlayer.style.opacity = '0.7';
            });

            // Remove loading state when video is ready
            videoPlayer.addEventListener('canplay', function () {
                videoPlayer.style.opacity = '1';
            });
        });
    }
}

// Live Players Notification Functionality
function initLivePlayersNotification() {
    const notification = document.getElementById('livePlayersNotification');
    const playersCount = document.getElementById('playersCount');
    const playerCountry = document.getElementById('playerCountry');
    const closeBtn = document.getElementById('notificationClose');

    // Countries list for random selection
    const countries = [
        'России', 'Украины', 'Беларуси', 'Казахстана', 'Узбекистана',
        'Кыргызстана', 'Молдовы', 'Армении', 'Азербайджана', 'Грузии',
        'Латвии', 'Литвы', 'Эстонии', 'Польши', 'Чехии', 'Словакии',
        'Венгрии', 'Румынии', 'Болгарии', 'Сербии', 'Хорватии', 'Словении',
        'Германии', 'Франции', 'Италии', 'Испании', 'Великобритании', 'Нидерландов',
        'Бельгии', 'Австрии', 'Швейцарии', 'Швеции', 'Норвегии', 'Финляндии',
        'Дании', 'Португалии', 'Греции', 'Турции', 'Израиля', 'Канады',
        'США', 'Австралии', 'Новой Зеландии', 'Японии', 'Южной Кореи', 'Китая',
        'Индии', 'Бразилии', 'Аргентины', 'Мексики', 'Чили', 'Колумбии'
    ];

    // Function to detect user's likely country based on browser settings
    function detectUserCountry() {
        const language = navigator.language || navigator.userLanguage;
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

        // Language-based detection
        if (language.startsWith('ru')) return 'России';
        if (language.startsWith('uk')) return 'Украины';
        if (language.startsWith('be')) return 'Беларуси';
        if (language.startsWith('kk')) return 'Казахстана';
        if (language.startsWith('uz')) return 'Узбекистана';
        if (language.startsWith('ky')) return 'Кыргызстана';
        if (language.startsWith('ro')) return 'Молдовы';
        if (language.startsWith('hy')) return 'Армении';
        if (language.startsWith('az')) return 'Азербайджана';
        if (language.startsWith('ka')) return 'Грузии';
        if (language.startsWith('lv')) return 'Латвии';
        if (language.startsWith('lt')) return 'Литвы';
        if (language.startsWith('et')) return 'Эстонии';
        if (language.startsWith('pl')) return 'Польши';
        if (language.startsWith('cs')) return 'Чехии';
        if (language.startsWith('sk')) return 'Словакии';
        if (language.startsWith('hu')) return 'Венгрии';
        if (language.startsWith('bg')) return 'Болгарии';
        if (language.startsWith('sr')) return 'Сербии';
        if (language.startsWith('hr')) return 'Хорватии';
        if (language.startsWith('sl')) return 'Словении';
        if (language.startsWith('de')) return 'Германии';
        if (language.startsWith('fr')) return 'Франции';
        if (language.startsWith('it')) return 'Италии';
        if (language.startsWith('es')) return 'Испании';
        if (language.startsWith('en')) return 'Великобритании';
        if (language.startsWith('nl')) return 'Нидерландов';
        if (language.startsWith('pt')) return 'Португалии';
        if (language.startsWith('el')) return 'Греции';
        if (language.startsWith('tr')) return 'Турции';
        if (language.startsWith('he')) return 'Израиля';
        if (language.startsWith('ja')) return 'Японии';
        if (language.startsWith('ko')) return 'Южной Кореи';
        if (language.startsWith('zh')) return 'Китая';
        if (language.startsWith('hi')) return 'Индии';

        // Timezone-based detection
        if (timezone.includes('Moscow')) return 'России';
        if (timezone.includes('Kiev')) return 'Украины';
        if (timezone.includes('Minsk')) return 'Беларуси';
        if (timezone.includes('Almaty')) return 'Казахстана';
        if (timezone.includes('Tashkent')) return 'Узбекистана';
        if (timezone.includes('Bishkek')) return 'Кыргызстана';
        if (timezone.includes('Chisinau')) return 'Молдовы';
        if (timezone.includes('Yerevan')) return 'Армении';
        if (timezone.includes('Baku')) return 'Азербайджана';
        if (timezone.includes('Tbilisi')) return 'Грузии';
        if (timezone.includes('Riga')) return 'Латвии';
        if (timezone.includes('Vilnius')) return 'Литвы';
        if (timezone.includes('Tallinn')) return 'Эстонии';
        if (timezone.includes('Warsaw')) return 'Польши';
        if (timezone.includes('Prague')) return 'Чехии';
        if (timezone.includes('Bratislava')) return 'Словакии';
        if (timezone.includes('Budapest')) return 'Венгрии';
        if (timezone.includes('Sofia')) return 'Болгарии';
        if (timezone.includes('Belgrade')) return 'Сербии';
        if (timezone.includes('Zagreb')) return 'Хорватии';
        if (timezone.includes('Ljubljana')) return 'Словении';
        if (timezone.includes('Berlin')) return 'Германии';
        if (timezone.includes('Paris')) return 'Франции';
        if (timezone.includes('Rome')) return 'Италии';
        if (timezone.includes('Madrid')) return 'Испании';
        if (timezone.includes('London')) return 'Великобритании';
        if (timezone.includes('Amsterdam')) return 'Нидерландов';
        if (timezone.includes('Lisbon')) return 'Португалии';
        if (timezone.includes('Athens')) return 'Греции';
        if (timezone.includes('Istanbul')) return 'Турции';
        if (timezone.includes('Jerusalem')) return 'Израиля';
        if (timezone.includes('Tokyo')) return 'Японии';
        if (timezone.includes('Seoul')) return 'Южной Кореи';
        if (timezone.includes('Shanghai')) return 'Китая';
        if (timezone.includes('Mumbai')) return 'Индии';
        if (timezone.includes('New_York')) return 'США';
        if (timezone.includes('Los_Angeles')) return 'США';
        if (timezone.includes('Toronto')) return 'Канады';
        if (timezone.includes('Sydney')) return 'Австралии';
        if (timezone.includes('Auckland')) return 'Новой Зеландии';
        if (timezone.includes('Sao_Paulo')) return 'Бразилии';
        if (timezone.includes('Buenos_Aires')) return 'Аргентины';
        if (timezone.includes('Mexico_City')) return 'Мексики';
        if (timezone.includes('Santiago')) return 'Чили';
        if (timezone.includes('Bogota')) return 'Колумбии';

        // Fallback to random selection
        return countries[Math.floor(Math.random() * countries.length)];
    }

    // Show notification after 5 seconds
    setTimeout(() => {
        if (notification) {
            // Generate random player count between 50-1000
            const randomCount = Math.floor(Math.random() * (1000 - 50 + 1)) + 50;

            // Detect user's country or select random
            const detectedCountry = detectUserCountry();

            // Update content
            if (playersCount) playersCount.textContent = randomCount;
            if (playerCountry) playerCountry.textContent = detectedCountry;

            // Show notification
            notification.classList.add('show');

            // Auto hide after 10 seconds
            setTimeout(() => {
                if (notification.classList.contains('show')) {
                    notification.classList.remove('show');
                }
            }, 10000);
        }
    }, 5000);

    // Close button functionality
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }

    // Update player count every 30 seconds while visible
    setInterval(() => {
        if (notification && notification.classList.contains('show')) {
            const randomCount = Math.floor(Math.random() * (1000 - 50 + 1)) + 50;
            if (playersCount) playersCount.textContent = randomCount;
        }
    }, 30000);
}

// Breadcrumb Navigation Functionality
function initBreadcrumbNavigation() {
    const breadcrumbLinks = document.querySelectorAll('.breadcrumb__link');

    // Remove active class from all links
    function removeActiveClass() {
        breadcrumbLinks.forEach(link => {
            link.classList.remove('active');
        });
    }

    // Add click handlers for smooth scrolling
    breadcrumbLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            // Extract hash from href (e.g., "index.html#intro" -> "#intro")
            const hashIndex = href.indexOf('#');
            if (hashIndex === -1) return; // No hash, let browser handle it

            const targetId = href.substring(hashIndex); // "#intro"
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();

                // Remove active class from all links
                removeActiveClass();

                // Add active class to clicked link
                this.classList.add('active');

                // Smooth scroll to target with offset for header
                const headerHeight = document.querySelector('.header')?.offsetHeight || 70;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Highlight active section on scroll
    function highlightActiveSection() {
        const sections = ['#intro', '#mechanics', '#demo', '#mobile', '#faq'];
        const scrollPosition = window.scrollY + 200; // Offset for better detection

        let activeSection = '';

        sections.forEach(sectionId => {
            const section = document.querySelector(sectionId);
            if (section) {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    activeSection = sectionId;
                }
            }
        });

        // Update breadcrumb links
        removeActiveClass();
        if (activeSection) {
            const activeLink = document.querySelector(`.breadcrumb__link[href="${activeSection}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    }

    // Throttled scroll handler
    let scrollTimeout;
    window.addEventListener('scroll', function () {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(highlightActiveSection, 100);
    });

    // Initial highlight
    highlightActiveSection();
}

// Demo Play Buttons Functionality - uses data-href from HTML
function initDemoPlayButtons() {
    const demoPlayButtons = document.querySelectorAll('.demo-play-btn');

    demoPlayButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            // Get URL from data-href attribute
            const targetUrl = this.getAttribute('data-href') ||
                this.closest('[data-href]')?.getAttribute('data-href');
            if (targetUrl) {
                window.location = targetUrl;
            }
        });

        // Also handle Enter key for accessibility
        button.addEventListener('keypress', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const targetUrl = this.getAttribute('data-href') ||
                    this.closest('[data-href]')?.getAttribute('data-href');
                if (targetUrl) {
                    window.location = targetUrl;
                }
            }
        });
    });
}
