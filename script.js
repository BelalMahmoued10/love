document.addEventListener('DOMContentLoaded', () => {

    // ==== ١. الكلمة السرية ====
    // !! غير دي للرمز السري اللي إنت عاوزه !!
    const CORRECT_SECRET_KEY = "iloveyou"; 

    // ==== ٢. العناصر الأساسية ====
    const entranceScreen = document.getElementById('entrance-screen');
    const secretUniverseScreen = document.getElementById('secret-universe-screen');
    const secretKeyInput = document.getElementById('secret-key-input');
    const activatePortalButton = document.getElementById('activate-portal-button');
    const portalErrorMessage = document.getElementById('portal-error-message');
    const portalFrame = document.querySelector('.portal-frame');
    const universeSong = document.getElementById('universe-song');

    const starfieldEntrance = document.getElementById('starfield');
    const romanticElementsContainer = document.getElementById('romantic-elements-container');

    // ==== ٣. وظيفة عمل النجوم لشاشة المدخل ====
    function createStars(container, count, minSize, maxSize) {
        for (let i = 0; i < count; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            star.style.width = star.style.height = `${Math.random() * (maxSize - minSize) + minSize}px`;
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.animationDelay = `${Math.random() * 5}s`;
            star.style.animationDuration = `${Math.random() * 5 + 3}s`;
            container.appendChild(star);
        }
    }
    // (تقليل عدد النجوم شوية عشان الأداء)
    createStars(starfieldEntrance, 70, 1, 3);

    // ==== ٤. وظيفة فتح البوابة السحرية ====
    function openPortal() {
        portalFrame.classList.add('opening');
        
        setTimeout(() => {
            entranceScreen.classList.remove('active');
            secretUniverseScreen.classList.add('active');
            universeSong.play();
            startRomanticAnimations(); // تشغيل أنيميشن عالم الأحلام
        }, 1500);
    }

    // ==== ٥. وظيفة التحقق من الرمز السري ====
    function checkSecretKey() {
        if (secretKeyInput.value === CORRECT_SECRET_KEY) {
            portalErrorMessage.classList.remove('active');
            openPortal();
        } else {
            portalErrorMessage.classList.add('active');
            portalFrame.classList.add('shake');
            secretKeyInput.value = "";
            setTimeout(() => {
                portalFrame.classList.remove('shake');
            }, 500);
        }
    }

    // ربط الوظيفة بالزر و Enter
    activatePortalButton.addEventListener('click', checkSecretKey);
    secretKeyInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            checkSecretKey();
        }
    });

    // ===========================================
    // ==== ٦. وظائف عالم الأحلام الرومانسي ====
    // ===========================================

    const romanticSymbols = ['♥', '♡', '❀', '✿', '🌹', '🦋']; 
    const elementClasses = ['heart', 'heart', 'rose', 'rose', 'butterfly', 'butterfly'];

    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function createRomanticElement() {
        const randomIndex = Math.floor(Math.random() * romanticSymbols.length);
        const symbol = romanticSymbols[randomIndex];
        const className = elementClasses[randomIndex];

        const element = document.createElement('div');
        element.classList.add('romantic-element', className);
        element.innerText = symbol;
        
        element.style.left = Math.random() * 100 + 'vw';
        element.style.top = -10 + 'vh';
        
        element.style.animationDuration = (Math.random() * 8 + 7) + 's'; // 7-15 ثانية
        element.style.animationDelay = (Math.random() * 0.5) + 's';
        element.style.fontSize = (Math.random() * 1.5 + 1) + 'rem'; // 1-2.5rem
        element.style.opacity = '0';

        // تخزين قيمة الحركة الجانبية العشوائية في متغير CSS
        element.style.setProperty('--random-x-offset', `${(Math.random() - 0.5) * 200}px`);

        if (className === 'heart') {
            element.dataset.magnetic = 'true';
            element.style.transition = 'transform 0.1s linear';
        }

        romanticElementsContainer.appendChild(element);

        element.addEventListener('animationend', () => {
            element.remove();
        });
    }

    // إضافة الأنيميشن للـ stylesheet
    const styleSheet = document.styleSheets[0];
    try {
        styleSheet.insertRule(`
            @keyframes fallAndFade {
                0% { transform: translateY(-10vh) translateX(0) rotate(0deg) scale(0.8); opacity: 0; }
                20% { opacity: 1; }
                80% { opacity: 1; }
                100% { transform: translateY(110vh) translateX(var(--random-x-offset)) rotate(360deg) scale(1.2); opacity: 0; }
            }
        `, styleSheet.cssRules.length);
    } catch (e) {
        console.warn("Could not insert keyframe rule: ", e);
    }


    function updateMagneticHearts() {
        const magneticHearts = document.querySelectorAll('.romantic-element[data-magnetic="true"]');
        const attractionForce = 0.05;
        const proximityThreshold = 150;

        magneticHearts.forEach(heart => {
            const rect = heart.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const deltaX = mouseX - centerX;
            const deltaY = mouseY - centerY;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

            if (distance < proximityThreshold) {
                const moveX = deltaX * attractionForce;
                const moveY = deltaY * attractionForce;
                heart.style.transform = `translate(${moveX}px, ${moveY}px)`;
            } else {
                heart.style.transform = 'translate(0, 0)';
            }
        });

        requestAnimationFrame(updateMagneticHearts);
    }


    function startRomanticAnimations() {
        // تقليل التردد على الموبايل
        const isMobile = window.innerWidth <= 480;
        const creationInterval = isMobile ? 1000 : 500; // كل ثانية على الموبايل، كل نص ثانية على الديسكتوب
        
        setInterval(createRomanticElement, creationInterval);
        
        if (!isMobile) {
            updateMagneticHearts(); // إيقاف تأثير المغناطيس على الموبايل (عشان الأداء)
        }
    }

});