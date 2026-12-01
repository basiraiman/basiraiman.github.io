/* ======================== */
/* BASIRA IMAN - SHARED APP */
/* ======================== */

// تطبيق الوضع الداكن/الفاتح
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const icon = document.getElementById('themeIcon');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (icon) icon.className = 'fas fa-moon';
    } else {
        document.body.classList.remove('dark-mode');
        if (icon) icon.className = 'fas fa-sun';
    }
}

function toggleTheme() {
    const body = document.body;
    const icon = document.getElementById('themeIcon');
    const isDark = body.classList.toggle('dark-mode');
    if (isDark) {
        if (icon) icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'dark');
    } else {
        if (icon) icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'light');
    }
}

// تطبيق وضع اللغة (الكل / عربي فقط / English Only)
function getReadingLang() {
    const saved = localStorage.getItem('readingLang');
    return (saved === 'ar' || saved === 'en' || saved === 'both') ? saved : 'both';
}

function setReadingLang(mode) {
    const valid = (mode === 'ar' || mode === 'en' || mode === 'both') ? mode : 'both';
    localStorage.setItem('readingLang', valid);
    applyReadingLang(valid);
}

function applyReadingLang(mode) {
    const activeMode = mode || getReadingLang();
    document.body.setAttribute('data-lang-mode', activeMode);
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang-btn') === activeMode);
    });
}

function initLangToggle() {
    if (!document.getElementById('langToggle')) {
        const toggle = document.createElement('div');
        toggle.id = 'langToggle';
        toggle.className = 'lang-toggle';
        toggle.setAttribute('role', 'group');
        toggle.setAttribute('aria-label', 'وضع اللغة | Reading Language');
        toggle.innerHTML = `
            <button type="button" class="lang-btn" data-lang-btn="both" onclick="setReadingLang('both')" title="العربية والإنجليزية | Both">الكل</button>
            <button type="button" class="lang-btn" data-lang-btn="ar" onclick="setReadingLang('ar')" title="عربي فقط | Arabic Only">ع</button>
            <button type="button" class="lang-btn" data-lang-btn="en" onclick="setReadingLang('en')" title="English Only">EN</button>
        `;
        document.body.appendChild(toggle);
    }
    applyReadingLang(getReadingLang());
}

// شاشة التحميل (تظهر مرة واحدة في الجلسة وبشكل سريع)
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (!loadingScreen) return;
    if (sessionStorage.getItem('basira_loaded') === '1') {
        loadingScreen.style.display = 'none';
        return;
    }
    window.addEventListener('load', function() {
        setTimeout(() => {
            loadingScreen.classList.add('fade-out');
            sessionStorage.setItem('basira_loaded', '1');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 450);
        }, 650);
    });
}

// إنشاء النقاط البيضاء المتحركة
function createFloatingDots() {
    const container = document.getElementById('floatingDots');
    if (!container) return;
    const dotCount = 30;
    for (let i = 0; i < dotCount; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        dot.style.left = Math.random() * 100 + '%';
        dot.style.animationDuration = (10 + Math.random() * 10) + 's';
        dot.style.animationDelay = Math.random() * 5 + 's';
        const size = 3 + Math.random() * 3;
        dot.style.width = size + 'px';
        dot.style.height = size + 'px';
        container.appendChild(dot);
    }
}

// تنظيف HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text == null ? '' : String(text);
    return div.innerHTML;
}

// إظهار الإشعارات
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 60);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 2800);
}

// استخراج الترجمة الإنجليزية المختصرة للآية
function extractEnglishTranslation(englishText) {
    if (!englishText) return '';
    const lines = englishText.split('\n');
    for (let line of lines) {
        line = line.trim();
        if (line.startsWith('Allah says:') || line.includes('[')) {
            return line.replace(/^Allah says:\s*/, '').trim();
        }
    }
    const firstLine = lines.find(l => l.trim().length > 0);
    return firstLine ? firstLine.trim() : '';
}

// نسخ نص إلى الحافظة مع بديل متوافق
function writeToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
            .then(() => showNotification(successMsg))
            .catch(() => fallbackCopyText(text, successMsg));
    } else {
        fallbackCopyText(text, successMsg);
    }
}

function fallbackCopyText(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
        document.execCommand('copy');
        showNotification(successMsg);
    } catch (e) {
        showNotification('تعذر النسخ | Copy failed');
    }
    document.body.removeChild(ta);
}

// تهيئة مشتركة فورية
loadTheme();
initLoadingScreen();
initLangToggle();
window.addEventListener('load', createFloatingDots);
