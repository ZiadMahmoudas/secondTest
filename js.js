document.addEventListener('DOMContentLoaded', function() {

    /* =========================================
       2. كود الأنيميشن اليدوي (IntersectionObserver) - المصحح
       ========================================= */
    const observerOptions = {
        root: null,
        rootMargin: '0px', 
        threshold: 0.15 // العنصر يتفاعل عند ظهور 15% منه
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            
            // قائمة بكل الاتجاهات الممكنة لضمان تنظيف الكلاسات عند الخروج
            const allDirections = ['from-bottom', 'from-top-left', 'from-top-right', 'from-bottom-left', 'from-bottom-right'];

            if (entry.isIntersecting) {
                // ::::: حالة الدخول (الظهور) :::::
                
                // حساب الاتجاه
                const rect = entry.target.getBoundingClientRect();
                const isTop = rect.top < window.innerHeight / 2;
                const isLeft = rect.left < window.innerWidth / 2;
                
                let direction = 'from-bottom';
                
                if (isTop && isLeft) direction = 'from-top-left';
                else if (isTop && !isLeft) direction = 'from-top-right';
                else if (!isTop && isLeft) direction = 'from-bottom-left';
                else direction = 'from-bottom-right';
                
                // إضافة الكلاسات
                entry.target.classList.add('active', direction);

            } else {
                // ::::: حالة الخروج (الاختفاء) :::::
                // هذا الجزء هو المسؤول عن إعادة الأنيميشن عند العودة
                entry.target.classList.remove('active', ...allDirections);
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
    elementsToAnimate.forEach(el => observer.observe(el));


    /* =========================================
       3. كود القائمة الجانبية (Sidebar)
       ========================================= */
    const menuBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.getElementById('mobile-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const closeBtn = document.getElementById('close-sidebar');

    function toggleMenu() {
        if (menuBtn) menuBtn.classList.toggle('open');
        if (sidebar) sidebar.classList.toggle('active');
        if (overlay) overlay.classList.toggle('active');
    }

    if (menuBtn) menuBtn.addEventListener('click', toggleMenu);
    if (closeBtn) closeBtn.addEventListener('click', toggleMenu);
    if (overlay) overlay.addEventListener('click', toggleMenu);


    /* =========================================
       4. كود الشريط المتحرك (Ticker)
       ========================================= */
    const tickerTrack = document.querySelector('.ticker-track');
    if (tickerTrack) {
        const itemsHTML = tickerTrack.innerHTML;
        tickerTrack.innerHTML = itemsHTML.repeat(4);

        let position = 0;
        const speed = 0.5;
        let isPaused = false;

        tickerTrack.addEventListener('mouseenter', () => isPaused = true);
        tickerTrack.addEventListener('mouseleave', () => isPaused = false);

        function animateTicker() {
            if (!isPaused) {
                position -= speed;
                const firstSetWidth = tickerTrack.scrollWidth / 4;
                if (Math.abs(position) >= firstSetWidth) {
                    position = 0;
                }
                tickerTrack.style.transform = `translateX(${position}px)`;
            }
            requestAnimationFrame(animateTicker);
        }
        animateTicker();
    }


    /* =========================================
       5. كود محول العملات (Converter)
       ========================================= */
    const amountInput = document.getElementById('amountInput');
    const resultInput = document.getElementById('resultInput');
    const fromCurrency = document.getElementById('fromCurrency');
    const toCurrency = document.getElementById('toCurrency');
    const swapBtn = document.getElementById('swapBtn');
    const rateDisplay = document.getElementById('rateDisplay');
    const lastUpdate = document.getElementById('lastUpdate');
    const fromContainer = document.getElementById('fromContainer'); 
    
    let isCalculating = false;

    function fetchData(amount, from, to, source) {
        if(rateDisplay) rateDisplay.textContent = 'جاري الحساب...';
        
        setTimeout(() => {
            let rate = 1;
            if(from === 'USD' && to === 'IQD') rate = 1460;
            if(from === 'IQD' && to === 'USD') rate = 1/1460;
            
            const convertedAmount = (amount * rate).toFixed(2);
            const rateText = `1 ${from} = ${rate.toFixed(4)} ${to}`;
            
            if (source === 'top') {
                if(resultInput) resultInput.value = convertedAmount;
            } else {
                if(amountInput) amountInput.value = convertedAmount;
            }

            if(rateDisplay) rateDisplay.textContent = rateText;
            if(lastUpdate) {
                const now = new Date();
                lastUpdate.textContent = now.toLocaleTimeString();
            }
        }, 500);
    }

    function calculate(source) {
        if (!amountInput || !resultInput) return;

        const val = (source === 'top') ? amountInput.value : resultInput.value;
        const from = fromCurrency.value;
        const to = toCurrency.value;

        if (val === '' || isNaN(val)) return;

        fetchData(val, from, to, source);
    }

    if (amountInput && resultInput) {
        amountInput.addEventListener('focus', () => { if(fromContainer) fromContainer.classList.add('focused'); });
        amountInput.addEventListener('blur', () => { if(fromContainer) fromContainer.classList.remove('focused'); });

        amountInput.addEventListener('input', () => calculate('top'));
        if(fromCurrency) fromCurrency.addEventListener('change', () => calculate('top'));
        if(toCurrency) toCurrency.addEventListener('change', () => calculate('top'));

        if(swapBtn) {
            swapBtn.addEventListener('click', () => {
                const tempCurr = fromCurrency.value;
                fromCurrency.value = toCurrency.value;
                toCurrency.value = tempCurr;
                calculate('top');
            });
        }
        calculate('top');
    }
});