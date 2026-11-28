(function () {
    const params = new URLSearchParams(window.location.search);
    const errorBanner = document.getElementById('loginErrorBanner');
    const errorText = document.getElementById('loginErrorText');

    const translations = {
        en: {
            dir: 'ltr',
            langLabel: 'العربية',
            badge: '24/7 Cloud Engine',
            title: '☁️ Cloud RPC Dashboard',
            subtitle: 'Manage your 24/7 Discord Presence seamlessly from the web.',
            feat1: 'Custom Game, Stream, VR & Console Presence',
            feat2: 'Live Spotify Spoofer & Progress Bar',
            feat3: 'Auto-Rotator & Smart Sleep Scheduler',
            loginBtn: 'Login with Discord',
            stateError: 'Authentication session expired or state mismatched. Please log in again.',
            oauthDenied: 'Discord authorization was cancelled or denied. Please authorize to continue.'
        },
        ar: {
            dir: 'rtl',
            langLabel: 'English',
            badge: 'خدمة سحابية 24/7',
            title: '☁️ لوحة تحكم Cloud RPC',
            subtitle: 'تحكم بحالة الديسكورد الخاصة بك على مدار الساعة (24/7) بسهولة تامة من الويب.',
            feat1: 'تخصيص كامل للألعاب والبث والـ VR والكونسول',
            feat2: 'محاكي سبوتيفاي المباشر مع شريط التقدم',
            feat3: 'نظام التبديل التلقائي (Rotator) والجدولة الذكية',
            loginBtn: 'تسجيل الدخول عبر ديسكورد',
            stateError: 'انتهت صلاحية جلسة التوثيق، يرجى المحاولة مرة أخرى.',
            oauthDenied: 'تم إلغاء أو رفض تفويض ديسكورد. يرجى الموافقة للمتابعة.'
        }
    };

    const storedLang = localStorage.getItem('cloud_rpc_lang');
    let currentLang = storedLang === 'ar' || storedLang === 'en' ? storedLang : 'en';

    function applyLoginLang(lang) {
        const t = translations[lang] || translations.en;
        document.documentElement.lang = lang;
        document.documentElement.dir = t.dir;
        document.getElementById('loginLangLabel').textContent = t.langLabel;
        document.getElementById('loginStatusBadge').textContent = t.badge;
        document.getElementById('loginTitle').textContent = t.title;
        document.getElementById('loginSubtitle').textContent = t.subtitle;
        document.getElementById('feat1').textContent = t.feat1;
        document.getElementById('feat2').textContent = t.feat2;
        document.getElementById('feat3').textContent = t.feat3;
        document.getElementById('loginBtnText').textContent = t.loginBtn;

        const errCode = params.get('error');
        if (errCode && errorBanner && errorText) {
            errorBanner.classList.remove('hidden');
            errorText.textContent = errCode === 'oauth_denied' ? t.oauthDenied : t.stateError;
        }
    }

    document.getElementById('loginLangBtn')?.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        localStorage.setItem('cloud_rpc_lang', currentLang);
        applyLoginLang(currentLang);
    });

    applyLoginLang(currentLang);

    if (!storedLang) {
        fetch('/api/config')
            .then((res) => (res.ok ? res.json() : null))
            .then((cfg) => {
                if (cfg && (cfg.defaultLang === 'ar' || cfg.defaultLang === 'en') && !localStorage.getItem('cloud_rpc_lang')) {
                    currentLang = cfg.defaultLang;
                    applyLoginLang(currentLang);
                }
            })
            .catch(() => {});
    }
})();
