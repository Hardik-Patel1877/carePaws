document.addEventListener('DOMContentLoaded', () => {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navbar = document.getElementById('navbar');
    
    if (hamburgerBtn && navbar) {
        hamburgerBtn.addEventListener('click', () => navbar.classList.toggle('active'));
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target) && navbar.classList.contains('active')) {
                navbar.classList.remove('active');
            }
        });
    }

    const mainHeader = document.querySelector('.main-header');
    if (mainHeader) {
        window.addEventListener('scroll', () => {
            mainHeader.classList.toggle('scrolled', window.scrollY > 10);
        });
    }

    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const currentItem = question.closest('.faq-item');
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== currentItem) item.classList.remove('active');
            });
            currentItem.classList.toggle('active');
        });
    });

    const statsSection = document.querySelector('.statistics-section');
    const counters = document.querySelectorAll('.statistics-card h3');
    
    if (statsSection && counters.length > 0) {
        let hasAnimated = false;
        const counterData = Array.from(counters).map(counter => {
            const match = counter.innerText.trim().match(/^([0-9]+)(.*)$/);
            if (match) {
                counter.innerText = '0' + match[2];
                return { element: counter, target: parseInt(match[1], 10), suffix: match[2] };
            }
        }).filter(Boolean);

        const animateCounters = () => {
            let startTime = null;
            const step = (timestamp) => {
                if (!startTime) startTime = timestamp;
                const percentage = Math.min((timestamp - startTime) / 1500, 1);
                const easeOut = 1 - Math.pow(1 - percentage, 2);

                counterData.forEach(data => {
                    let stepSize = data.target >= 1000 ? 50 : data.target >= 100 ? 10 : data.target >= 50 ? 2 : 1;
                    let currentValue = Math.ceil(Math.floor(data.target * easeOut) / stepSize) * stepSize;
                    
                    if (currentValue > data.target || percentage === 1) currentValue = data.target;
                    
                    data.element.innerText = currentValue + data.suffix;
                });

                if (percentage < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        };

        const observer = new IntersectionObserver((entries, obs) => {
            if (entries[0].isIntersecting && !hasAnimated) {
                hasAnimated = true;
                animateCounters();
                obs.disconnect();
            }
        }, { threshold: 0.2 });
        
        observer.observe(statsSection);
    }

    const teamGrid = document.querySelector('.team-grid');
    const leftArrow = document.querySelector('.nav-arrow.left-arrow');
    const rightArrow = document.querySelector('.nav-arrow.right-arrow');

    if (teamGrid && leftArrow && rightArrow) {
        leftArrow.addEventListener('click', () => {
            const scrollAmount = teamGrid.clientWidth / 4 + 30;
            teamGrid.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
        rightArrow.addEventListener('click', () => {
            const scrollAmount = teamGrid.clientWidth / 4 + 30;
            teamGrid.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }
});
