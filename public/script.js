document.addEventListener('DOMContentLoaded', () => {
    try {
        const elements = {
            userName: document.getElementById('userName'),
            userAvatar: document.getElementById('userAvatar'),
            statusDot: document.getElementById('statusDot'),
            statusText: document.getElementById('statusText'),
            cardUsername: document.getElementById('cardUsername'),
            cardAvatar: document.getElementById('cardAvatar'),
            cardStatusDot: document.getElementById('cardStatusDot'),
            previewDeviceBadge: document.getElementById('previewDeviceBadge'),
            langToggleBtn: document.getElementById('langToggleBtn'),
            langToggleLabel: document.getElementById('langToggleLabel'),
            toastContainer: document.getElementById('toastContainer'),

            tabs: {
                builderBtn: document.getElementById('tabBuilderBtn'),
                advancedBtn: document.getElementById('tabAdvancedBtn'),
                profilesBtn: document.getElementById('tabProfilesBtn'),
                automationBtn: document.getElementById('tabAutomationBtn'),
                libraryBtn: document.getElementById('tabLibraryBtn'),

                builderSec: document.getElementById('builderSection'),
                advancedSec: document.getElementById('advancedSection'),
                profilesSec: document.getElementById('profilesSection'),
                automationSec: document.getElementById('automationSection'),
                librarySec: document.getElementById('librarySection')
            },

            inputs: {
                status: document.getElementById('inputStatus'),
                device: document.getElementById('inputDevice'),
                customText: document.getElementById('inputCustomText'),
                customEmoji: document.getElementById('inputCustomEmoji'),
                rpcEnabled: document.getElementById('inputRpcEnabled'),
                type: document.getElementById('inputType'),
                name: document.getElementById('inputName'),
                details: document.getElementById('inputDetails'),
                state: document.getElementById('inputState'),
                time: document.getElementById('inputTime'),
                appId: document.getElementById('inputAppId'),
                largeImg: document.getElementById('inputLargeImg'),
                smallImg: document.getElementById('inputSmallImg'),

                largeText: document.getElementById('inputLargeText'),
                smallText: document.getElementById('inputSmallText'),
                btn1Label: document.getElementById('inputBtn1Label'),
                btn1Url: document.getElementById('inputBtn1Url'),
                btn2Label: document.getElementById('inputBtn2Label'),
                btn2Url: document.getElementById('inputBtn2Url'),
                partySize: document.getElementById('inputPartySize'),
                partyMax: document.getElementById('inputPartyMax'),

                isSpotify: document.getElementById('inputIsSpotify'),
                spotifyTrack: document.getElementById('inputSpotifyTrack'),
                spotifyArtist: document.getElementById('inputSpotifyArtist'),
                spotifyAlbum: document.getElementById('inputSpotifyAlbum'),
                spotifyImage: document.getElementById('inputSpotifyImage'),
                spotifyCurrent: document.getElementById('inputSpotifyCurrent'),
                spotifyDuration: document.getElementById('inputSpotifyDuration'),
                spotifyLoop: document.getElementById('inputSpotifyLoop')
            },

            previews: {
                customStatusBox: document.getElementById('previewCustomStatus'),
                emoji: document.getElementById('previewEmoji'),
                customText: document.getElementById('previewCustomText'),

                activityTitle: document.getElementById('previewActivityTitle'),
                name: document.getElementById('previewName'),
                details: document.getElementById('previewDetails'),
                state: document.getElementById('previewState'),
                placeholder: document.getElementById('previewPlaceholder'),
                largeImg: document.getElementById('previewLargeImg'),
                smallImg: document.getElementById('previewSmallImg'),
                time: document.getElementById('previewTime'),

                tooltipLarge: document.getElementById('tooltipLarge'),
                tooltipSmall: document.getElementById('tooltipSmall'),
                party: document.getElementById('previewParty'),
                buttonsContainer: document.getElementById('previewButtonsContainer'),
                btn1: document.getElementById('previewBtn1'),
                btn2: document.getElementById('previewBtn2'),
                largeImgWrapper: document.getElementById('largeImgWrapper'),
                smallImgWrapper: document.getElementById('smallImgWrapper'),

                spotifyNoteTime: document.getElementById('spotifyNoteTime'),
                spotifyNoteText: document.getElementById('spotifyNoteText'),
                spotifyProgressBar: document.getElementById('spotifyProgressBar'),
                spotifyProgressFill: document.getElementById('spotifyProgressFill'),
                spotifyCurrentTimeText: document.getElementById('spotifyCurrentTimeText'),
                spotifyDurationTimeText: document.getElementById('spotifyDurationTimeText')
            },

            library: {
                input: document.getElementById('librarySearchInput'),
                results: document.getElementById('librarySearchResults')
            },

            locks: {
                builderMaster: document.getElementById('builderMasterLock'),
                builderRpc: document.getElementById('builderRpcLock'),
                builderSpotify: document.getElementById('builderSpotifyLock'),

                advancedMaster: document.getElementById('advancedMasterLock'),
                advancedRpc: document.getElementById('advancedRpcLock'),

                libraryMaster: document.getElementById('libraryMasterLock'),
                libraryRpc: document.getElementById('libraryRpcLock'),
                librarySpotify: document.getElementById('librarySpotifyLock')
            },

            editFocusTarget: document.getElementById('editFocusTarget'),
            discordCardMain: document.getElementById('discordCardMain'),
            serviceOfflineScreen: document.getElementById('serviceOfflineScreen'),
            offlineSleepWakeBadge: document.getElementById('offlineSleepWakeBadge'),
            offlineSleepWakeText: document.getElementById('offlineSleepWakeText'),
            rpcBody: document.getElementById('rpcBody'),
            toggleServiceBtn: document.getElementById('toggleServiceBtn'),
            saveBtn1: document.getElementById('saveBtn1'),
            saveBtn2: document.getElementById('saveBtn2'),

            profiles: {
                grid: document.getElementById('profilesGrid'),
                counter: document.getElementById('profilesCounter'),
                btnCreate: document.getElementById('btnCreateProfile')
            },

            automation: {
                rotatorActive: document.getElementById('inputRotatorActive'),
                rotatorEditWrapper: document.getElementById('rotatorEditWrapper'),
                rotatorLoopQueue: document.getElementById('inputRotatorLoopQueue'),
                rotatorSelect: document.getElementById('rotatorAddSelect'),
                btnAddRotator: document.getElementById('btnAddRotator'),
                rotatorQueue: document.getElementById('rotatorQueue'),
                sleepActive: document.getElementById('inputSleepActive'),
                sleepEditWrapper: document.getElementById('sleepEditWrapper'),
                sleepLiveStatusBadge: document.getElementById('sleepLiveStatusBadge'),
                inputUptime: document.getElementById('inputUptime'),
                inputDowntime: document.getElementById('inputDowntime'),
                inputScheduleLoop: document.getElementById('inputScheduleLoop'),
                saveBtn: document.getElementById('saveAutomationBtn')
            },

            modals: {
                overlay: document.getElementById('modalOverlay'),
                createProfile: document.getElementById('modalCreateProfile'),
                deleteProfile: document.getElementById('modalDeleteProfile'),
                inputProfileName: document.getElementById('inputProfileName'),
                btnConfirmSaveProfile: document.getElementById('btnConfirmSaveProfile'),
                btnConfirmDeleteProfile: document.getElementById('btnConfirmDeleteProfile'),
                deleteTargetName: document.getElementById('deleteProfileTargetName')
            }
        };

        const statusColors = {
            online: '#23a559',
            idle: '#f0b232',
            dnd: '#f23f43',
            invisible: '#80848e'
        };

        const deviceBadges = {
            desktop: '💻',
            mobile: '📱',
            browser: '🌐',
            vr: '🥽',
            playstation: '🎮 PS5',
            xbox: '🎮 Xbox',
            console: '🎮 PS5'
        };

        function normalizeClientDevice(dev) {
            if (!dev || typeof dev !== 'string') {
                return 'desktop';
            }
            const lower = dev.toLowerCase().trim();
            if (lower === 'console' || lower === 'ps5') {
                return 'playstation';
            }
            return deviceBadges[lower] ? lower : 'desktop';
        }

        const defaultAvatarUrl = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcng9IjUwIiBmaWxsPSIjNTg2NUYyIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSIzOCIgcj0iMTgiIGZpbGw9IiNmMmYzZjUiLz48cGF0aCBkPSJNMjIgODRjMC0xNiAxMi0yNiAyOC0yNnMyOCAxMCAyOCAyNiIgZmlsbD0iI2YyZjNmNSIvPjwvc3ZnPg==';
        const defaultQuestionMarkBase64 = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzJiMmQzMSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSI1MCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiNiNWJhYzEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj4/PC90ZXh0Pjwvc3ZnPg==';
        const defaultSpotifyLogo = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzFEQjk1NCIgZD0iTTEyIDBDNS4zNzMgMCAwIDUuMzczIDAgMTJzNS4zNzMgMTIgMTIgMTIgMTItNS4zNzMgMTItMTJTMTguNjI3IDAgMTIgMHptNS41MTYgMTcuMzljLS4yMTUuMzUyLS42OC40NjQtMS4wMzIuMjQ4LTIuODI0LTEuNzI3LTYuMzc5LTIuMTE3LTEwLjU2NC0xLjE2LS40MS4wOTUtLjgyLS4xNjMtLjkyLS41NzctLjA5NS0uNDE0LjE2My0uODIuNTc3LS45MiA0LjY0NS0xLjA2OCA4LjYwMi0uNjI4IDExLjczMiAxLjI4LjM1NS4yMTUuNDYzLjY4LjI0OCAxLjAzM3ptMS40OC0zLjMyYy0uMjcyLjQ0LS44NS41OC0xLjI4NC4zMTUtMy4yMjMtMS45ODUtOC4xNDItMi41OTQtMTEuOTc2LTEuNDI2LS41MDUuMTUzLTEuMDMzLS4xMy0xLjE4Ny0uNjM1LS4xNTItLjUwNS4xMy0xLjAzMy42MzUtMS4xODYgNC4zNzItMS4zMjkgOS45MjgtLjY2IDEzLjU5NiAxLjU5My40My4yNjguNTY5Ljg0NS4zMDMgMS4yODY2em0uMTU2LTMuNDhjLTMuODc1LTIuMzA2LTkuNzUtMi41MTYtMTIuOTExLTEuMzk2LS42MTYuMjEtMS4yOC0uMTE4LTEuNDkxLS43MzMtLjIxLS42MTYuMTE4LTEuMjguNzMzLTEuNDkgMy42OTgtMS4zMSA1LjhgMTIuMjk1IDEuMDc0IDEuNDY0IDIuODI0LjU0NC4zMi43Mi45NC40LjExLjEuMS4xLjEuMS4xaSIvPjwvc3ZnPg==';

        let isServiceEnabled = true;
        let fetchedAppIcon = null;
        let latestAppIconReqId = 0;
        let defaultClientId = '';

        let serverStartTimestamp = null;
        let serverSpotifyStartTimestamp = null;

        let liveTimerInterval = null;
        let lastSavedConfig = null;
        let userProfiles = [];
        let rotatorItems = [];
        let profileToDeleteId = null;
        const storedLang = localStorage.getItem('cloud_rpc_lang');
        let currentLang = storedLang === 'ar' || storedLang === 'en' ? storedLang : 'en';

        // Escaping and URL sanitization
        function escapeHTML(str) {
            if (str === null || str === undefined) {
                return '';
            }
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        const TRUSTED_DEFAULT_DATA_IMAGES = new Set([
            defaultAvatarUrl,
            defaultQuestionMarkBase64,
            defaultSpotifyLogo
        ]);

        function sanitizeImageUrl(urlStr, fallbackUrl = defaultQuestionMarkBase64) {
            if (!urlStr || typeof urlStr !== 'string') {
                return fallbackUrl;
            }
            const trimmed = urlStr.trim();
            if (TRUSTED_DEFAULT_DATA_IMAGES.has(trimmed)) {
                return trimmed;
            }
            try {
                const parsed = new URL(trimmed);
                if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
                    return parsed.toString();
                }
                return fallbackUrl;
            } catch (e) {
                return fallbackUrl;
            }
        }

        function normalizeSafeClickableUrl(urlStr) {
            if (!urlStr || typeof urlStr !== 'string') {
                return '';
            }
            let cleaned = urlStr.trim();
            if (!cleaned) {
                return '';
            }
            if (!/^https?:\/\//i.test(cleaned) && /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(cleaned)) {
                cleaned = `https://${cleaned}`;
            }
            try {
                const parsed = new URL(cleaned);
                if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
                    return parsed.toString();
                }
                return '';
            } catch (e) {
                return '';
            }
        }

        function attachMiniPreviewImageFallbacks(rootElement) {
            if (!rootElement) {
                return;
            }
            rootElement.querySelectorAll('.mini-user-info img').forEach((img) => {
                img.addEventListener('error', () => {
                    if (img.src !== defaultAvatarUrl) {
                        img.src = defaultAvatarUrl;
                    }
                });
            });
            rootElement.querySelectorAll('.mini-preview-img-box img.large').forEach((img) => {
                img.addEventListener('error', () => {
                    if (img.src !== defaultQuestionMarkBase64) {
                        img.src = defaultQuestionMarkBase64;
                    }
                });
            });
            rootElement.querySelectorAll('.mini-preview-img-box img.small').forEach((img) => {
                img.addEventListener('error', () => {
                    img.style.display = 'none';
                });
            });
            rootElement.querySelectorAll('.mini-preview-btn').forEach((btn) => {
                btn.addEventListener('mousedown', (e) => {
                    e.stopPropagation();
                });
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const safeUrl = normalizeSafeClickableUrl(btn.getAttribute('data-url'));
                    if (safeUrl) {
                        window.open(safeUrl, '_blank', 'noopener,noreferrer');
                    } else {
                        showToast(
                            currentLang === 'ar'
                                ? 'هذا الزر لا يحتوي على رابط URL صالح.'
                                : 'This button does not have a valid URL configured.',
                            'warning'
                        );
                    }
                });
            });
        }

        function showToast(message, type = 'info') {
            if (!elements.toastContainer) {
                return;
            }
            const toast = document.createElement('div');
            toast.className = `toast-item ${type}`;
            toast.textContent = message;
            elements.toastContainer.appendChild(toast);

            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transition = 'opacity 0.25s ease';
                setTimeout(() => {
                    toast.remove();
                }, 250);
            }, 2800);
        }

        elements.previews.btn1?.addEventListener('click', () => {
            const safeUrl = normalizeSafeClickableUrl(elements.previews.btn1.dataset.url);
            if (safeUrl) {
                window.open(safeUrl, '_blank', 'noopener,noreferrer');
            } else {
                showToast(
                    currentLang === 'ar'
                        ? 'يرجى إدخال رابط URL صالح للزر الأول أولاً (مثال: https://discord.gg/...)'
                        : 'Please enter a valid URL for Button 1 first (e.g. https://discord.gg/...)',
                    'warning'
                );
            }
        });

        elements.previews.btn2?.addEventListener('click', () => {
            const safeUrl = normalizeSafeClickableUrl(elements.previews.btn2.dataset.url);
            if (safeUrl) {
                window.open(safeUrl, '_blank', 'noopener,noreferrer');
            } else {
                showToast(
                    currentLang === 'ar'
                        ? 'يرجى إدخال رابط URL صالح للزر الثاني أولاً (مثال: https://...)'
                        : 'Please enter a valid URL for Button 2 first (e.g. https://...)',
                    'warning'
                );
            }
        });

        // Localization (EN / AR)
        const i18nDictionary = {
            en: {
                dir: 'ltr',
                toggleLabel: 'AR',
                nav_builder: 'Presence Builder',
                nav_advanced: 'Advanced & Spotify',
                nav_profiles: 'Profiles Manager',
                nav_automation: 'Automation System',
                nav_library: 'Smart Game Library',
                logout: 'Logout',
                builder_title: 'Presence Builder ⚙️',
                builder_desc: 'Core settings for your rich presence.',
                lbl_account_status: 'Account Status',
                lbl_device_spoofer: 'Device Spoofer',
                opt_dev_desktop: '💻 Desktop (PC)',
                opt_dev_mobile: '📱 Mobile (Phone)',
                opt_dev_browser: '🌐 Browser (Web)',
                opt_dev_vr: '🥽 VR Headset (Meta Quest)',
                opt_dev_ps: '🎮 PlayStation (PS5)',
                opt_dev_xbox: '🎮 Xbox (Series X|S)',
                lbl_custom_emoji: 'Custom Status (Emoji)',
                lbl_custom_text: 'Custom Status (Text)',
                rpc_banner_title: '🎮 Rich Presence (RPC)',
                rpc_banner_desc: 'Display games, apps, or Spotify on your profile.',
                lock_rotator_title: 'Auto-Rotator is ENABLED!',
                lock_rotator_desc: 'Disable Auto-Rotator in Automation tab and Save to edit your RPC.',
                lock_rpc_title: 'Rich Presence is OFF',
                lock_rpc_desc: 'Toggle the switch above to enable Game/Spotify editing.',
                lock_rpc_adv_desc: 'Enable RPC in the Builder tab and Save to use these features.',
                lock_rpc_lib_desc: 'Enable RPC in the Builder tab and Save to search games.',
                lock_spotify_title: 'Spotify Spoofer is currently ENABLED!',
                lock_spotify_desc: 'Disable Spotify in the Advanced tab and Save to edit game details.',
                lock_spotify_lib_desc: 'Please disable Spotify in the Advanced tab and Save to search games.',
                lbl_activity_type: 'Activity Type',
                lbl_name: 'Name (Top Text)',
                lbl_state: 'State (Bottom Text)',
                lbl_details: 'Details (Middle Text)',
                lbl_app_id: 'App ID (Optional)',
                lbl_start_time: 'Start Time (HH:MM or Mins, Empty for 0)',
                lbl_large_img: 'Large Image (URL or ID)',
                lbl_small_img: 'Small Image (URL or ID)',
                advanced_title: 'Advanced & Spotify',
                advanced_desc: 'Enable Spotify spoofing or add rich presence buttons and hovers.',
                spotify_box_title: 'Spotify Spoofer',
                lbl_enable: 'Enable',
                lbl_spotify_track: 'Track Name (Top Text)',
                lbl_spotify_artist: 'Artist Name (Middle Text)',
                lbl_spotify_album: 'Album Name (Bottom Text)',
                lbl_spotify_image: 'Album Cover URL',
                lbl_spotify_current: 'Current Position (MM:SS)',
                lbl_spotify_duration: 'Total Duration (MM:SS)',
                lbl_spotify_loop: 'Loop Track (Auto-Restart)',
                sec_hover_texts: '🖼️ Hover Texts',
                lbl_large_text: 'Large Image Hover Text',
                lbl_small_text: 'Small Image Hover Text',
                sec_buttons: '🔗 Clickable Buttons',
                lbl_btn1_label: 'Button 1 Label',
                lbl_btn1_url: 'Button 1 URL',
                lbl_btn2_label: 'Button 2 Label',
                lbl_btn2_url: 'Button 2 URL',
                sec_party: '🎮 Party System',
                lbl_party_size: 'Party Size (Current)',
                lbl_party_max: 'Party Max',
                profiles_title: 'Profiles Manager 🗂️',
                profiles_desc: 'Save up to 10 custom presence profiles for quick loading.',
                btn_save_profile: 'Save Current as Profile',
                automation_title: 'Automation System 🤖',
                automation_desc: 'Configure Auto-Rotator and Smart Sleep schedules.',
                rotator_title: 'Auto-Rotator System',
                btn_add_queue: 'Add to Queue',
                lbl_queue_seq: 'Queue Sequence:',
                lbl_loop_queue: 'Loop Queue',
                sleep_title: 'Smart Sleep Scheduler',
                sleep_how_title: 'How Smart Sleep Works:',
                sleep_how_1: 'Auto Cycle: Set both Uptime and Downtime so your presence stays ON for Uptime, sleeps OFF for Downtime, and wakes back ON automatically.',
                sleep_how_2: 'Manual Sleep + Auto Wake-Up: Set Downtime, save, and click "Power Off Service" in the sidebar whenever you want to sleep — the timer will automatically power your account back ON once Downtime finishes!',
                lbl_uptime: 'Uptime (Time ON before auto-sleep) (HH:MM)',
                lbl_downtime: 'Downtime (Sleep duration until auto-wake) (HH:MM)',
                lbl_schedule_loop: 'Loop Schedule (Auto-Repeat Cycle)',
                library_title: 'Smart Game Library 📚',
                library_desc: 'Search Discord\'s official database. Selecting a game will autofill the Presence Builder.',
                search_prompt: 'Start typing to search...',
                live_preview: 'Live Preview 👀',
                service_offline_title: 'Service Offline',
                service_offline_desc: 'The bot is currently powered off. Click "Power On Service" to resume your presence.',
                modal_save_title: 'Save Profile',
                modal_save_desc: 'Enter a name for this profile preset.',
                modal_del_title: 'Delete Profile',
                btn_cancel: 'Cancel',
                btn_save: 'Save',
                btn_delete: 'Delete'
            },
            ar: {
                dir: 'rtl',
                toggleLabel: 'EN',
                nav_builder: 'مصمم الحالة (Builder)',
                nav_advanced: 'الإعدادات المتقدمة وسبوتيفاي',
                nav_profiles: 'إدارة الملفات المحفوظة',
                nav_automation: 'نظام الأتمتة والجدولة',
                nav_library: 'مكتبة الألعاب الذكية',
                logout: 'تسجيل الخروج',
                builder_title: 'مصمم الحالة الأساسي ⚙️',
                builder_desc: 'الإعدادات الأساسية لحالة الديسكورد (Rich Presence) الخاصة بك.',
                lbl_account_status: 'حالة الحساب (Status)',
                lbl_device_spoofer: 'محاكي الجهاز (Device)',
                opt_dev_desktop: '💻 كمبيوتر (Desktop)',
                opt_dev_mobile: '📱 جوال (Mobile)',
                opt_dev_browser: '🌐 متصفح ويب (Browser)',
                opt_dev_vr: '🥽 نظارة واقع افتراضي (VR)',
                opt_dev_ps: '🎮 بلايستيشن (PlayStation 5)',
                opt_dev_xbox: '🎮 إكس بوكس (Xbox Series X|S)',
                lbl_custom_emoji: 'إيموجي الحالة المخصصة',
                lbl_custom_text: 'نص الحالة المخصصة',
                rpc_banner_title: '🎮 حالة اللعب والنشاط (RPC)',
                rpc_banner_desc: 'عرض الألعاب أو التطبيقات أو سبوتيفاي في ملفك الشخصي.',
                lock_rotator_title: 'نظام التبديل التلقائي (Rotator) مفعل!',
                lock_rotator_desc: 'قم بإيقاف التبديل التلقائي من تبويب الأتمتة واضغط حفظ لتعديل الإعدادات.',
                lock_rpc_title: 'حالة الـ RPC متوقفة حالياً',
                lock_rpc_desc: 'قم بتفعيل الزر في الأعلى لتعديل الألعاب أو سبوتيفاي.',
                lock_rpc_adv_desc: 'قم بتفعيل الـ RPC من تبويب المصمم واضغط حفظ لاستخدام هذه المزايا.',
                lock_rpc_lib_desc: 'قم بتفعيل الـ RPC من تبويب المصمم واضغط حفظ للبحث عن الألعاب.',
                lock_spotify_title: 'محاكي سبوتيفاي مفعل حالياً!',
                lock_spotify_desc: 'قم بإيقاف سبوتيفاي من التبويب المتقدم واضغط حفظ لتعديل بيانات الألعاب.',
                lock_spotify_lib_desc: 'يرجى إيقاف سبوتيفاي من التبويب المتقدم واضغط حفظ للبحث عن الألعاب.',
                lbl_activity_type: 'نوع النشاط',
                lbl_name: 'اسم النشاط (النص العلوي)',
                lbl_state: 'الحالة (النص السفلي)',
                lbl_details: 'التفاصيل (النص الأوسط)',
                lbl_app_id: 'معرف التطبيق App ID (اختياري)',
                lbl_start_time: 'وقت البدء (HH:MM أو دقائق، اتركه فارغاً للصفر)',
                lbl_large_img: 'الصورة الكبيرة (رابط URL أو مفتاح)',
                lbl_small_img: 'الصورة الصغيرة (رابط URL أو مفتاح)',
                advanced_title: 'الإعدادات المتقدمة وسبوتيفاي',
                advanced_desc: 'تفعيل محاكي سبوتيفاي أو إضافة الأزرار التفاعلية ونصوص الصور.',
                spotify_box_title: 'محاكي سبوتيفاي (Spotify Spoofer)',
                lbl_enable: 'تفعيل',
                lbl_spotify_track: 'اسم الأغنية (النص العلوي)',
                lbl_spotify_artist: 'اسم الفنان (النص الأوسط)',
                lbl_spotify_album: 'اسم الألبوم (النص السفلي)',
                lbl_spotify_image: 'رابط صورة غلاف الألبوم (URL)',
                lbl_spotify_current: 'الوقت الحالي (MM:SS)',
                lbl_spotify_duration: 'المدة الكلية (MM:SS)',
                lbl_spotify_loop: 'تكرار الأغنية تلقائياً (Auto-Loop)',
                sec_hover_texts: '🖼️ نصوص تمرير الماوس على الصور',
                lbl_large_text: 'نص الصورة الكبيرة (Large Hover)',
                lbl_small_text: 'نص الصورة الصغيرة (Small Hover)',
                sec_buttons: '🔗 الأزرار التفاعلية (Buttons)',
                lbl_btn1_label: 'عنوان الزر الأول',
                lbl_btn1_url: 'رابط الزر الأول (URL)',
                lbl_btn2_label: 'عنوان الزر الثاني',
                lbl_btn2_url: 'رابط الزر الثاني (URL)',
                sec_party: '🎮 نظام البارتي والمجموعة (Party)',
                lbl_party_size: 'العدد الحالي (Party Size)',
                lbl_party_max: 'الحد الأقصى (Party Max)',
                profiles_title: 'إدارة الملفات المحفوظة 🗂️',
                profiles_desc: 'احفظ حتى 10 إعدادات مختلفة لتحميلها أو تدويرها بسرعة.',
                btn_save_profile: 'حفظ الإعداد الحالي كملف',
                automation_title: 'نظام الأتمتة والجدولة 🤖',
                automation_desc: 'ضبط التبديل التلقائي بين الملفات (Rotator) وجدولة النوم الذكية.',
                rotator_title: 'نظام التبديل التلقائي (Auto-Rotator)',
                btn_add_queue: 'إضافة للطابور',
                lbl_queue_seq: 'تسلسل الطابور:',
                lbl_loop_queue: 'تكرار الطابور',
                sleep_title: 'جدولة النوم الذكية (Smart Sleep)',
                sleep_how_title: 'كيف يعمل نظام النوم الذكي (Smart Sleep)؟',
                sleep_how_1: 'دورة تلقائية كاملة: ضع وقت التشغيل (Uptime) ووقت الإيقاف (Downtime) ليعمل الحساب مدة التشغيل ثم ينطفئ مدة النوم ويعود للعمل تلقائياً.',
                sleep_how_2: 'إيقاف يدوي + تشغيل تلقائي: ضع وقت الإيقاف (Downtime) واضغط حفظ، وعندما تطفي الحساب من زر "إيقاف الخدمة" بالجانب سيبدأ العد التنازلي ويعيد تشغيل حسابك تلقائياً بعد انتهاء الوقت!',
                lbl_uptime: 'مدة التشغيل قبل النوم التلقائي (Uptime) (HH:MM)',
                lbl_downtime: 'مدة النوم حتى إعادة التشغيل التلقائي (Downtime) (HH:MM)',
                lbl_schedule_loop: 'تكرار الجدولة تلقائياً (Auto-Repeat)',
                library_title: 'مكتبة الألعاب الذكية 📚',
                library_desc: 'ابحث في قاعدة بيانات ديسكورد الرسمية لتعبئة بيانات اللعبة وأيقونتها تلقائياً.',
                search_prompt: 'ابدأ بكتابة اسم اللعبة للبحث...',
                live_preview: 'معاينة حية 👀',
                service_offline_title: 'الخدمة متوقفة حالياً',
                service_offline_desc: 'البوت متوقف حالياً عن بث حالتك. اضغط على زر تشغيل الخدمة لاستئناف البث.',
                modal_save_title: 'حفظ الملف',
                modal_save_desc: 'أدخل اسماً مميزاً لهذا الملف:',
                modal_del_title: 'حذف الملف',
                btn_cancel: 'إلغاء',
                btn_save: 'حفظ',
                btn_delete: 'حذف'
            }
        };

        function applyLanguage(lang) {
            const dict = i18nDictionary[lang] || i18nDictionary.en;
            document.documentElement.lang = lang;
            document.documentElement.dir = dict.dir;

            if (elements.langToggleLabel) {
                elements.langToggleLabel.textContent = dict.toggleLabel;
            }

            document.querySelectorAll('[data-i18n]').forEach((el) => {
                const key = el.getAttribute('data-i18n');
                if (dict[key]) {
                    el.textContent = dict[key];
                }
            });

            updateToggleButtons();
            updateSleepStatusIndicators();
        }

        elements.langToggleBtn?.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            localStorage.setItem('cloud_rpc_lang', currentLang);
            applyLanguage(currentLang);
        });

        if (elements.userAvatar) {
            elements.userAvatar.addEventListener('error', () => {
                if (elements.userAvatar.src !== defaultAvatarUrl) {
                    elements.userAvatar.src = defaultAvatarUrl;
                }
            });
        }

        if (elements.cardAvatar) {
            elements.cardAvatar.addEventListener('error', () => {
                if (elements.cardAvatar.src !== defaultAvatarUrl) {
                    elements.cardAvatar.src = defaultAvatarUrl;
                }
            });
        }

        if (elements.previews.largeImg) {
            elements.previews.largeImg.addEventListener('error', () => {
                if (elements.previews.largeImg.src !== defaultQuestionMarkBase64) {
                    elements.previews.largeImg.src = defaultQuestionMarkBase64;
                }
            });
        }

        if (elements.previews.smallImg) {
            elements.previews.smallImg.addEventListener('error', () => {
                elements.previews.smallImgWrapper?.classList.add('hidden');
            });
        }

        // Time parsing and formatting
        function parseGameTime(val) {
            if (!val) {
                return 0;
            }
            val = String(val).trim();
            if (val === '' || val === '0') {
                return 0;
            }
            if (val.includes(':')) {
                const parts = val.split(':').map(Number);
                if (parts.length === 3) {
                    const h = Math.max(0, parts[0] || 0);
                    const m = Math.max(0, parts[1] || 0);
                    const s = Math.max(0, parts[2] || 0);
                    return (h * 3600000) + (m * 60000) + (s * 1000);
                }
                const h = Math.max(0, parts[0] || 0);
                const m = Math.max(0, parts[1] || 0);
                return (h * 3600000) + (m * 60000);
            } else {
                const mins = Math.max(0, parseInt(val, 10) || 0);
                return mins * 60000;
            }
        }

        function parseSpotifyTime(val) {
            if (!val) {
                return 0;
            }
            val = String(val).trim();
            if (val === '' || val === '0') {
                return 0;
            }
            if (val.includes(':')) {
                const parts = val.split(':').map(Number);
                if (parts.length === 3) {
                    const h = Math.max(0, parts[0] || 0);
                    const m = Math.max(0, parts[1] || 0);
                    const s = Math.max(0, parts[2] || 0);
                    return (h * 3600000) + (m * 60000) + (s * 1000);
                }
                const m = Math.max(0, parts[0] || 0);
                const s = Math.max(0, parts[1] || 0);
                return (m * 60000) + (s * 1000);
            } else {
                const mins = Math.max(0, parseInt(val, 10) || 0);
                return mins * 60000;
            }
        }

        function formatSmartTime(ms) {
            if (!ms || ms <= 0) {
                return '00:00';
            }
            const totalSeconds = Math.floor(ms / 1000);
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;

            const secStr = seconds.toString().padStart(2, '0');
            const minStr = minutes.toString().padStart(2, '0');

            if (hours > 0) {
                return `${hours}:${minStr}:${secStr}`;
            } else {
                return `${minStr}:${secStr}`;
            }
        }

        function formatSleepInputTime(ms) {
            if (!ms || ms <= 0) {
                return '';
            }
            const totalMinutes = Math.floor(ms / 60000);
            const hours = Math.floor(totalMinutes / 60);
            const minutes = totalMinutes % 60;
            const minStr = minutes.toString().padStart(2, '0');
            return `${hours}:${minStr}`;
        }

        function isSystemDefaultAppId(appId) {
            if (!appId) {
                return true;
            }
            const strId = String(appId).trim();
            return (
                strId === '' ||
                (defaultClientId && strId === String(defaultClientId)) ||
                !/^\d{17,20}$/.test(strId)
            );
        }

        // Profile mini preview builder
        function generateMiniPreviewHTML(cfg, avatarUrl, username) {
            const safeCfg = cfg || {};
            const isRpcDisabled = safeCfg.rpcEnabled === false;
            const safeAvatar = sanitizeImageUrl(avatarUrl, defaultAvatarUrl);
            const safeUsername = escapeHTML(username || 'User');
            const safeEmoji = escapeHTML(safeCfg.customStatusEmoji || '');
            const safeStatusText = escapeHTML(safeCfg.customStatusText || '');
            const normDev = normalizeClientDevice(safeCfg.device);
            const devIcon = deviceBadges[normDev] || '💻';

            let html = `<div class="mini-preview-card ${(!safeEmoji && !safeStatusText) ? 'no-status' : ''}">`;

            html += `<div class="mini-user-info">
                        <img src="${escapeHTML(safeAvatar)}" alt="Avatar">
                        <div class="mini-user-details">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
                                <span class="mini-username">${safeUsername}</span>
                                <span class="preview-device-badge" title="Device">${escapeHTML(devIcon)}</span>
                            </div>`;

            if (safeEmoji || safeStatusText) {
                html += `<div class="mini-custom-status">`;
                if (safeEmoji) {
                    html += `<span class="emoji">${safeEmoji}</span>`;
                }
                if (safeStatusText) {
                    html += `<span class="text">${safeStatusText}</span>`;
                }
                html += `</div>`;
            }
            html += `   </div>
                     </div>`;

            if (isRpcDisabled) {
                html += `</div>`;
                return html;
            }

            if (safeCfg.isSpotify) {
                html += `<div class="mini-preview-title spotify">LISTENING TO SPOTIFY</div>`;
                html += `<div class="mini-preview-content">`;

                const imgUrl = sanitizeImageUrl(safeCfg.spotifyImage, defaultSpotifyLogo);
                html += `<div class="mini-preview-img-box"><img src="${escapeHTML(imgUrl)}" class="large" alt="Cover"></div>`;

                const safeTrack = escapeHTML(safeCfg.spotifyTrack || 'Track Name');
                const safeArtist = escapeHTML(safeCfg.spotifyArtist || '');
                const safeAlbum = escapeHTML(safeCfg.spotifyAlbum || '');

                html += `<div class="mini-preview-text">
                            <strong>${safeTrack}</strong>`;
                if (safeArtist) {
                    html += `<p>${safeArtist}</p>`;
                }
                if (safeAlbum) {
                    html += `<p>${safeAlbum}</p>`;
                }

                const durMs = parseSpotifyTime(safeCfg.spotifyDurationInput);
                const curMs = parseSpotifyTime(safeCfg.spotifyCurrentInput);
                if (durMs > 0) {
                    const pct = Math.min(100, Math.max(0, (curMs / durMs) * 100));
                    html += `<div class="spotify-progress-container">
                                <div class="spotify-progress-bar">
                                    <div class="spotify-progress-fill" style="width: ${pct.toFixed(1)}%;"></div>
                                </div>
                                <div class="spotify-progress-times">
                                    <span>${formatSmartTime(curMs) || '0:00'}</span>
                                    <span>${formatSmartTime(durMs) || '0:00'}</span>
                                </div>
                            </div>`;
                } else {
                    html += `<div class="spotify-note-container">
                                <i class="fa-solid fa-music" style="color:#1DB954; font-size: 11px;"></i> 
                                <span style="color:#1DB954; font-weight:600; font-size:12px;">${formatSmartTime(curMs) || '0:00'}</span>
                             </div>`;
                }
                html += `</div></div>`;
            } else {
                let header = 'PLAYING';
                switch (String(safeCfg.activityType)) {
                    case '1':
                        header = 'STREAMING';
                        break;
                    case '2':
                        header = 'LISTENING TO';
                        break;
                    case '3':
                        header = 'WATCHING';
                        break;
                    case '5':
                        header = 'COMPETING IN';
                        break;
                }
                if (header === 'PLAYING') {
                    if (normDev === 'playstation') {
                        header = 'PLAYING ON PS5';
                    } else if (normDev === 'xbox') {
                        header = 'PLAYING ON XBOX';
                    }
                }
                html += `<div class="mini-preview-title">${escapeHTML(header)}</div>`;
                html += `<div class="mini-preview-content">`;

                const rawLargeImg = safeCfg.largeImage || safeCfg.resolvedIcon;
                const safeLargeImg = rawLargeImg ? sanitizeImageUrl(rawLargeImg, '') : '';
                const safeSmallImg = safeCfg.smallImage ? sanitizeImageUrl(safeCfg.smallImage, '') : '';

                html += `<div class="mini-preview-img-box">`;
                if (safeLargeImg) {
                    html += `<img src="${escapeHTML(safeLargeImg)}" class="large" alt="Large">`;
                } else {
                    html += `<div class="placeholder">?</div>`;
                }
                if (safeSmallImg) {
                    html += `<img src="${escapeHTML(safeSmallImg)}" class="small" alt="Small">`;
                }
                html += `</div>`;

                const safeGameName = escapeHTML(safeCfg.name || 'Unknown Game');
                const safeDetails = escapeHTML(safeCfg.details || '');
                const safeState = escapeHTML(safeCfg.state || '');
                const safePartySize = escapeHTML(safeCfg.partySize || '');
                const safePartyMax = escapeHTML(safeCfg.partyMax || '');

                html += `<div class="mini-preview-text">
                            <strong>${safeGameName}</strong>`;
                if (safeDetails) {
                    html += `<p>${safeDetails}</p>`;
                }
                if (safeState) {
                    html += `<p>${safeState}</p>`;
                }
                if (safePartySize && safePartyMax) {
                    html += `<p>(${safePartySize} of ${safePartyMax})</p>`;
                }

                const ms = Math.max(0, Number(safeCfg.savedElapsedMs) || 0);
                html += `<div class="mini-preview-time">${formatSmartTime(ms) || '00:00'} elapsed</div>`;

                html += `</div></div>`;

                const btn1Label = safeCfg.btn1Label ? String(safeCfg.btn1Label).trim() : '';
                const btn2Label = safeCfg.btn2Label ? String(safeCfg.btn2Label).trim() : '';
                const btn1ValidUrl = normalizeSafeClickableUrl(safeCfg.btn1Url);
                const btn2ValidUrl = normalizeSafeClickableUrl(safeCfg.btn2Url);

                if (btn1Label || btn2Label) {
                    html += `<div class="mini-preview-buttons">`;
                    if (btn1Label) {
                        if (btn1ValidUrl) {
                            html += `<button type="button" class="mini-preview-btn" data-url="${escapeHTML(btn1ValidUrl)}" title="${escapeHTML(btn1ValidUrl)}"><span>${escapeHTML(btn1Label)}</span> <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 10px; opacity: 0.75;"></i></button>`;
                        } else {
                            html += `<button type="button" class="mini-preview-btn disabled" data-url=""><span>${escapeHTML(btn1Label)}</span></button>`;
                        }
                    }
                    if (btn2Label) {
                        if (btn2ValidUrl) {
                            html += `<button type="button" class="mini-preview-btn" data-url="${escapeHTML(btn2ValidUrl)}" title="${escapeHTML(btn2ValidUrl)}"><span>${escapeHTML(btn2Label)}</span> <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 10px; opacity: 0.75;"></i></button>`;
                        } else {
                            html += `<button type="button" class="mini-preview-btn disabled" data-url=""><span>${escapeHTML(btn2Label)}</span></button>`;
                        }
                    }
                    html += `</div>`;
                }
            }
            html += `</div>`;
            return html;
        }

        // Unsaved toggle detection
        function hasUnsavedChangesInTab(sectionId) {
            if (!lastSavedConfig) {
                return false;
            }
            if (sectionId === 'automationSection') {
                const savedRotActive = Boolean(lastSavedConfig.rotatorActive);
                const curRotActive = Boolean(elements.automation.rotatorActive?.checked);
                if (savedRotActive !== curRotActive) {
                    return true;
                }
                const savedSleepActive = Boolean(lastSavedConfig.sleepData?.active);
                const curSleepActive = Boolean(elements.automation.sleepActive?.checked);
                if (savedSleepActive !== curSleepActive) {
                    return true;
                }
                const savedQueueStr = JSON.stringify(lastSavedConfig.rotatorQueue || []);
                const curQueueStr = JSON.stringify(rotatorItems || []);
                if (savedQueueStr !== curQueueStr) {
                    return true;
                }
            }
            if (sectionId === 'advancedSection') {
                const savedSp = Boolean(lastSavedConfig.isSpotify);
                const curSp = Boolean(elements.inputs.isSpotify?.checked);
                if (savedSp !== curSp) {
                    return true;
                }
            }
            if (sectionId === 'builderSection') {
                const savedRpc = lastSavedConfig.rpcEnabled !== false;
                const curRpc = Boolean(elements.inputs.rpcEnabled?.checked);
                if (savedRpc !== curRpc) {
                    return true;
                }
            }
            return false;
        }

        // Tab navigation and lock overlays
        elements.tabs.builderBtn?.addEventListener('click', () => switchTab('builder'));
        elements.tabs.advancedBtn?.addEventListener('click', () => switchTab('advanced'));
        elements.tabs.profilesBtn?.addEventListener('click', () => switchTab('profiles'));
        elements.tabs.automationBtn?.addEventListener('click', () => switchTab('automation'));
        elements.tabs.libraryBtn?.addEventListener('click', () => {
            switchTab('library');
            elements.library.input?.focus();
        });

        function switchTab(tab, preserveUnsaved = false) {
            const previousTabId = document.querySelector('.tab-section.active')?.id;

            ['builder', 'advanced', 'profiles', 'automation', 'library'].forEach((t) => {
                const btn = elements.tabs[`${t}Btn`];
                const sec = elements.tabs[`${t}Sec`];
                if (btn && sec) {
                    if (t === tab) {
                        btn.classList.add('active');
                        sec.classList.add('active');
                    } else {
                        btn.classList.remove('active');
                        sec.classList.remove('active');
                    }
                }
            });

            if (!preserveUnsaved && lastSavedConfig && previousTabId && previousTabId !== `${tab}Section`) {
                const hadUnsavedToggle = hasUnsavedChangesInTab(previousTabId);

                rotatorItems = Array.isArray(lastSavedConfig.rotatorQueue)
                    ? JSON.parse(JSON.stringify(lastSavedConfig.rotatorQueue))
                    : [];
                fetchedAppIcon = lastSavedConfig.resolvedIcon || null;

                applyConfigToInputs(lastSavedConfig);
                renderRotatorUI();

                if (hadUnsavedToggle) {
                    showToast(
                        currentLang === 'ar'
                            ? 'تم إرجاع الخيارات غير المحفوظة لمنع التعارض (يرجى الضغط على حفظ لتطبيقها).'
                            : 'Unsaved toggle changes were reset to prevent conflicts (click Save to apply).',
                        'info'
                    );
                }
            }

            updateLockScreens();
            updateLivePreview();
        }

        function updateLockScreens() {
            const isRotatorSaved = Boolean(lastSavedConfig?.rotatorActive);
            const isRpcEnabled = Boolean(elements.inputs.rpcEnabled?.checked);
            const isSpotify = Boolean(elements.inputs.isSpotify?.checked);

            if (isRotatorSaved) {
                elements.locks.builderMaster?.classList.remove('hidden');
                elements.locks.advancedMaster?.classList.remove('hidden');
                elements.locks.libraryMaster?.classList.remove('hidden');

                elements.locks.builderRpc?.classList.add('hidden');
                elements.locks.builderSpotify?.classList.add('hidden');
                elements.locks.advancedRpc?.classList.add('hidden');
                elements.locks.libraryRpc?.classList.add('hidden');
                elements.locks.librarySpotify?.classList.add('hidden');
            } else if (!isRpcEnabled) {
                elements.locks.builderMaster?.classList.add('hidden');
                elements.locks.advancedMaster?.classList.add('hidden');
                elements.locks.libraryMaster?.classList.add('hidden');

                elements.locks.builderRpc?.classList.remove('hidden');
                elements.locks.advancedRpc?.classList.remove('hidden');
                elements.locks.libraryRpc?.classList.remove('hidden');

                elements.locks.builderSpotify?.classList.add('hidden');
                elements.locks.librarySpotify?.classList.add('hidden');
            } else if (isSpotify) {
                elements.locks.builderMaster?.classList.add('hidden');
                elements.locks.advancedMaster?.classList.add('hidden');
                elements.locks.libraryMaster?.classList.add('hidden');
                elements.locks.builderRpc?.classList.add('hidden');
                elements.locks.advancedRpc?.classList.add('hidden');
                elements.locks.libraryRpc?.classList.add('hidden');

                elements.locks.builderSpotify?.classList.remove('hidden');
                elements.locks.librarySpotify?.classList.remove('hidden');
            } else {
                elements.locks.builderMaster?.classList.add('hidden');
                elements.locks.advancedMaster?.classList.add('hidden');
                elements.locks.libraryMaster?.classList.add('hidden');
                elements.locks.builderRpc?.classList.add('hidden');
                elements.locks.advancedRpc?.classList.add('hidden');
                elements.locks.libraryRpc?.classList.add('hidden');
                elements.locks.builderSpotify?.classList.add('hidden');
                elements.locks.librarySpotify?.classList.add('hidden');
            }
        }

        function toggleRotatorEditability() {
            if (elements.automation.rotatorActive?.checked) {
                elements.automation.rotatorEditWrapper?.classList.remove('disabled-queue-wrapper');
            } else {
                elements.automation.rotatorEditWrapper?.classList.add('disabled-queue-wrapper');
            }
        }

        function toggleSleepEditability() {
            if (elements.automation.sleepActive?.checked) {
                elements.automation.sleepEditWrapper?.classList.remove('disabled-queue-wrapper');
            } else {
                elements.automation.sleepEditWrapper?.classList.add('disabled-queue-wrapper');
            }
        }

        function updateSleepStatusIndicators() {
            const sd = lastSavedConfig?.sleepData;
            const badge = elements.automation.sleepLiveStatusBadge;
            const offlineWakeBadge = elements.offlineSleepWakeBadge;
            const offlineWakeText = elements.offlineSleepWakeText;
            const isAr = currentLang === 'ar';

            if (!sd || !sd.active || (sd.uptime <= 0 && sd.downtime <= 0)) {
                if (badge) {
                    badge.className = 'sleep-status-badge';
                    badge.textContent = isAr ? 'غير مفعل' : 'Disabled';
                }
                offlineWakeBadge?.classList.add('hidden');
                return;
            }

            const nowMs = Date.now();
            const lastSwitch = Number(sd.lastSwitch) || nowMs;

            if (!isServiceEnabled) {
                if (sd.downtime > 0) {
                    const remainingMs = Math.max(0, sd.downtime - (nowMs - lastSwitch));
                    const remFormatted = formatSmartTime(remainingMs);
                    if (badge) {
                        badge.className = 'sleep-status-badge active-sleep';
                        badge.textContent = isAr
                            ? `🌙 في وضع النوم — سيعمل تلقائياً بعد ${remFormatted}`
                            : `🌙 Sleeping — Auto-wakes in ${remFormatted}`;
                    }
                    if (offlineWakeBadge && offlineWakeText) {
                        offlineWakeBadge.classList.remove('hidden');
                        offlineWakeText.textContent = isAr
                            ? `النوم الذكي مفعل: سيعود الحساب للعمل تلقائياً بعد ${remFormatted}`
                            : `Smart Sleep Active: Account will wake ON in ${remFormatted}`;
                    }
                } else {
                    if (badge) {
                        badge.className = 'sleep-status-badge';
                        badge.textContent = isAr ? 'متوقف' : 'Paused (Offline)';
                    }
                    offlineWakeBadge?.classList.add('hidden');
                }
            } else {
                offlineWakeBadge?.classList.add('hidden');
                if (sd.uptime > 0) {
                    const remainingMs = Math.max(0, sd.uptime - (nowMs - lastSwitch));
                    const remFormatted = formatSmartTime(remainingMs);
                    if (badge) {
                        badge.className = 'sleep-status-badge active-on';
                        badge.textContent = isAr
                            ? `🟢 قيد التشغيل — سينام تلقائياً بعد ${remFormatted}`
                            : `🟢 Active Uptime — Will sleep in ${remFormatted}`;
                    }
                } else if (sd.downtime > 0) {
                    const downFormatted = formatSleepInputTime(sd.downtime);
                    if (badge) {
                        badge.className = 'sleep-status-badge standby';
                        badge.textContent = isAr
                            ? `⚡ جاهز: عند إيقاف الخدمة سيعيد تشغيلها بعد ${downFormatted}`
                            : `⚡ Standby: Power Off Service to sleep for ${downFormatted}`;
                    }
                }
            }
        }

        function applyConfigToInputs(cfg) {
            if (!cfg) {
                return;
            }

            if (elements.inputs.status) {
                elements.inputs.status.value = cfg.status || 'online';
            }
            if (elements.inputs.device) {
                elements.inputs.device.value = normalizeClientDevice(cfg.device);
            }
            if (elements.inputs.customText) {
                elements.inputs.customText.value = cfg.customStatusText || '';
            }
            if (elements.inputs.customEmoji) {
                elements.inputs.customEmoji.value = cfg.customStatusEmoji || '';
            }

            if (elements.inputs.rpcEnabled) {
                elements.inputs.rpcEnabled.checked = cfg.rpcEnabled !== false;
            }

            if (elements.inputs.type) {
                elements.inputs.type.value = String(cfg.activityType || '0');
            }
            if (elements.inputs.appId) {
                elements.inputs.appId.value = isSystemDefaultAppId(cfg.appId) ? '' : (cfg.appId || '');
            }
            if (elements.inputs.name) {
                elements.inputs.name.value = cfg.name || '';
            }
            if (elements.inputs.details) {
                elements.inputs.details.value = cfg.details || '';
            }
            if (elements.inputs.state) {
                elements.inputs.state.value = cfg.state || '';
            }
            if (elements.inputs.largeImg) {
                elements.inputs.largeImg.value = cfg.largeImage || '';
            }
            if (elements.inputs.smallImg) {
                elements.inputs.smallImg.value = cfg.smallImage || '';
            }

            if (elements.inputs.largeText) {
                elements.inputs.largeText.value = cfg.largeText || '';
            }
            if (elements.inputs.smallText) {
                elements.inputs.smallText.value = cfg.smallText || '';
            }
            if (elements.inputs.btn1Label) {
                elements.inputs.btn1Label.value = cfg.btn1Label || '';
            }
            if (elements.inputs.btn1Url) {
                elements.inputs.btn1Url.value = cfg.btn1Url || '';
            }
            if (elements.inputs.btn2Label) {
                elements.inputs.btn2Label.value = cfg.btn2Label || '';
            }
            if (elements.inputs.btn2Url) {
                elements.inputs.btn2Url.value = cfg.btn2Url || '';
            }
            if (elements.inputs.partySize) {
                elements.inputs.partySize.value = cfg.partySize || '';
            }
            if (elements.inputs.partyMax) {
                elements.inputs.partyMax.value = cfg.partyMax || '';
            }

            if (elements.inputs.isSpotify) {
                elements.inputs.isSpotify.checked = Boolean(cfg.isSpotify);
            }
            if (elements.inputs.spotifyTrack) {
                elements.inputs.spotifyTrack.value = cfg.spotifyTrack || '';
            }
            if (elements.inputs.spotifyArtist) {
                elements.inputs.spotifyArtist.value = cfg.spotifyArtist || '';
            }
            if (elements.inputs.spotifyAlbum) {
                elements.inputs.spotifyAlbum.value = cfg.spotifyAlbum || '';
            }
            if (elements.inputs.spotifyImage) {
                elements.inputs.spotifyImage.value = cfg.spotifyImage || '';
            }
            if (elements.inputs.spotifyLoop) {
                elements.inputs.spotifyLoop.checked = cfg.spotifyLoop !== false;
            }

            if (elements.automation.rotatorActive && cfg.rotatorActive !== undefined) {
                elements.automation.rotatorActive.checked = Boolean(cfg.rotatorActive);
            }
            if (elements.automation.rotatorLoopQueue && cfg.rotatorLoopQueue !== undefined) {
                elements.automation.rotatorLoopQueue.checked = cfg.rotatorLoopQueue !== false;
            }
            toggleRotatorEditability();

            if (cfg.sleepData) {
                if (elements.automation.sleepActive) {
                    elements.automation.sleepActive.checked = Boolean(cfg.sleepData.active);
                }
                if (elements.automation.inputUptime) {
                    elements.automation.inputUptime.value = formatSleepInputTime(cfg.sleepData.uptime);
                }
                if (elements.automation.inputDowntime) {
                    elements.automation.inputDowntime.value = formatSleepInputTime(cfg.sleepData.downtime);
                }
                if (elements.automation.inputScheduleLoop) {
                    elements.automation.inputScheduleLoop.checked = Boolean(cfg.sleepData.loop);
                }
            } else {
                if (elements.automation.sleepActive) {
                    elements.automation.sleepActive.checked = false;
                }
            }
            toggleSleepEditability();

            updateLockScreens();
            updateSleepStatusIndicators();

            if (cfg.isSpotify) {
                serverSpotifyStartTimestamp = Number(cfg.spotifyStartTimestamp) || Date.now();
                if (elements.inputs.spotifyDuration) {
                    elements.inputs.spotifyDuration.value = cfg.spotifyDurationInput || '0:00';
                }

                const durMs = parseSpotifyTime(cfg.spotifyDurationInput);
                let elapsedMs = Math.max(0, Date.now() - serverSpotifyStartTimestamp);

                if (durMs > 0 && cfg.spotifyLoop !== false) {
                    elapsedMs = elapsedMs % durMs;
                }

                if (elements.inputs.spotifyCurrent) {
                    elements.inputs.spotifyCurrent.value = formatSmartTime(elapsedMs) || '0:00';
                }
            } else {
                serverStartTimestamp = Number(cfg.startTimestamp) || Date.now();
                const elapsedMs = Math.max(0, Date.now() - serverStartTimestamp);

                if (elements.inputs.time) {
                    if (elapsedMs < 60000) {
                        elements.inputs.time.value = '';
                    } else {
                        elements.inputs.time.value = formatSmartTime(elapsedMs);
                    }
                }
            }
        }

        function fetchAllData() {
            fetch('/api/me')
                .then((res) => {
                    if (res.status === 401) {
                        window.location.href = '/';
                        throw new Error('Unauthorized');
                    }
                    return res.json();
                })
                .then((data) => {
                    if (!localStorage.getItem('cloud_rpc_lang') && (data.defaultLang === 'ar' || data.defaultLang === 'en')) {
                        currentLang = data.defaultLang;
                        applyLanguage(currentLang);
                    }
                    if (data.defaultAppId) {
                        defaultClientId = String(data.defaultAppId);
                    }

                    if (elements.userName) {
                        elements.userName.textContent = data.username || 'User';
                    }
                    if (elements.cardUsername) {
                        elements.cardUsername.textContent = data.username || 'User';
                    }

                    if (data.avatar) {
                        const avatarUrl = `https://cdn.discordapp.com/avatars/${encodeURIComponent(data.userId)}/${encodeURIComponent(data.avatar)}.png`;
                        if (elements.userAvatar) {
                            elements.userAvatar.src = avatarUrl;
                        }
                        if (elements.cardAvatar) {
                            elements.cardAvatar.src = avatarUrl;
                        }
                    } else {
                        if (elements.userAvatar) {
                            elements.userAvatar.src = defaultAvatarUrl;
                        }
                        if (elements.cardAvatar) {
                            elements.cardAvatar.src = defaultAvatarUrl;
                        }
                    }

                    if (data.config) {
                        lastSavedConfig = data.config;
                        isServiceEnabled = lastSavedConfig.serviceEnabled !== false;
                        fetchedAppIcon = lastSavedConfig.resolvedIcon || null;

                        userProfiles = Array.isArray(lastSavedConfig.profiles) ? lastSavedConfig.profiles : [];
                        rotatorItems = Array.isArray(lastSavedConfig.rotatorQueue)
                            ? JSON.parse(JSON.stringify(lastSavedConfig.rotatorQueue))
                            : [];

                        applyConfigToInputs(lastSavedConfig);
                        updateToggleButtons();
                        renderProfilesUI();
                        renderRotatorUI();

                        if (elements.inputs.appId?.value && !elements.inputs.isSpotify?.checked && !fetchedAppIcon) {
                            fetchAppIcon(elements.inputs.appId.value).then(updateLivePreview);
                        } else {
                            updateLivePreview();
                        }
                        startLiveTimer();
                    }
                })
                .catch((err) => {
                    if (err.message !== 'Unauthorized') {
                        console.error('Error loading profile:', err);
                    }
                });
        }

        applyLanguage(currentLang);
        fetchAllData();

        function renderLiveTime() {
            updateSleepStatusIndicators();

            if (!elements.inputs.rpcEnabled?.checked) {
                elements.previews.time?.classList.add('hidden');
                elements.previews.spotifyNoteTime?.classList.add('hidden');
                elements.previews.spotifyProgressBar?.classList.add('hidden');
                return;
            }

            if (!serverStartTimestamp && !elements.inputs.isSpotify?.checked) {
                elements.previews.time?.classList.add('hidden');
                elements.previews.spotifyNoteTime?.classList.add('hidden');
                elements.previews.spotifyProgressBar?.classList.add('hidden');
                return;
            }

            if (elements.inputs.isSpotify?.checked) {
                elements.previews.time?.classList.add('hidden');

                const durInput = elements.inputs.spotifyDuration?.value.trim() || '';
                const isDurationZero = !durInput || durInput === '0' || durInput === '0:00' || durInput === '00:00';

                if (!isDurationZero) {
                    elements.previews.spotifyProgressBar?.classList.remove('hidden');
                    elements.previews.spotifyNoteTime?.classList.add('hidden');

                    const totalMs = parseSpotifyTime(durInput);
                    const diff = Math.max(0, Date.now() - (serverSpotifyStartTimestamp || Date.now()));

                    let elapsed = diff;
                    if (elements.inputs.spotifyLoop?.checked && totalMs > 0) {
                        elapsed = diff % totalMs;
                    } else if (totalMs > 0 && diff > totalMs) {
                        elapsed = totalMs;
                    }

                    if (elements.previews.spotifyCurrentTimeText) {
                        elements.previews.spotifyCurrentTimeText.textContent = formatSmartTime(elapsed) || '0:00';
                    }
                    if (elements.previews.spotifyDurationTimeText) {
                        elements.previews.spotifyDurationTimeText.textContent = formatSmartTime(totalMs) || '0:00';
                    }

                    const pct = totalMs > 0 ? Math.min(100, Math.max(0, (elapsed / totalMs) * 100)) : 0;
                    if (elements.previews.spotifyProgressFill) {
                        elements.previews.spotifyProgressFill.style.width = `${pct}%`;
                    }
                } else {
                    elements.previews.spotifyProgressBar?.classList.add('hidden');
                    elements.previews.spotifyNoteTime?.classList.remove('hidden');
                    const diff = Math.max(0, Date.now() - (serverSpotifyStartTimestamp || Date.now()));
                    if (elements.previews.spotifyNoteText) {
                        elements.previews.spotifyNoteText.textContent = formatSmartTime(diff) || '0:00';
                    }
                }
            } else {
                if (!serverStartTimestamp) {
                    return;
                }
                elements.previews.spotifyProgressBar?.classList.add('hidden');
                elements.previews.spotifyNoteTime?.classList.add('hidden');
                elements.previews.time?.classList.remove('hidden');

                const diff = Math.max(0, Date.now() - serverStartTimestamp);
                const formattedTime = formatSmartTime(diff) || '00:00';
                if (elements.previews.time) {
                    elements.previews.time.innerHTML = `<span style="color: #23a559; font-weight: 600;">${escapeHTML(formattedTime)}</span> elapsed`;
                }
            }
        }

        function startLiveTimer() {
            if (liveTimerInterval) {
                clearInterval(liveTimerInterval);
            }
            renderLiveTime();
            liveTimerInterval = setInterval(renderLiveTime, 1000);
        }

        elements.inputs.rpcEnabled?.addEventListener('change', () => {
            updateLockScreens();
            updateLivePreview();
        });

        elements.inputs.time?.addEventListener('input', (e) => {
            if (elements.inputs.isSpotify?.checked) {
                return;
            }
            const val = e.target.value.trim();
            const ms = parseGameTime(val);
            if (ms === 0 && (val === '' || val === '0')) {
                serverStartTimestamp = Date.now();
            } else {
                serverStartTimestamp = Date.now() - ms;
            }
            startLiveTimer();
        });

        elements.inputs.spotifyCurrent?.addEventListener('input', (e) => {
            if (!elements.inputs.isSpotify?.checked) {
                return;
            }
            const val = e.target.value.trim();
            const ms = parseSpotifyTime(val);
            serverSpotifyStartTimestamp = Date.now() - ms;
            startLiveTimer();
        });

        elements.inputs.spotifyCurrent?.addEventListener('blur', (e) => {
            if (!elements.inputs.isSpotify?.checked) {
                return;
            }
            if (!e.target.value.trim()) {
                e.target.value = '0:00';
                serverSpotifyStartTimestamp = Date.now();
                renderLiveTime();
            }
        });

        elements.inputs.spotifyDuration?.addEventListener('input', () => {
            if (elements.inputs.isSpotify?.checked) {
                renderLiveTime();
            }
        });

        elements.inputs.spotifyLoop?.addEventListener('change', () => {
            if (elements.inputs.isSpotify?.checked) {
                renderLiveTime();
            }
        });

        elements.inputs.isSpotify?.addEventListener('change', () => {
            if (elements.inputs.isSpotify.checked) {
                const typedCurMs = parseSpotifyTime(elements.inputs.spotifyCurrent?.value || '0:00');
                if (!serverSpotifyStartTimestamp) {
                    serverSpotifyStartTimestamp = Date.now() - typedCurMs;
                }
                const durMs = parseSpotifyTime(elements.inputs.spotifyDuration?.value || '0:00');
                let elapsedMs = Math.max(0, Date.now() - serverSpotifyStartTimestamp);
                if (durMs > 0 && elements.inputs.spotifyLoop?.checked) {
                    elapsedMs = elapsedMs % durMs;
                }
                if (elements.inputs.spotifyCurrent) {
                    elements.inputs.spotifyCurrent.value = formatSmartTime(elapsedMs) || '0:00';
                }
            } else {
                if (!serverStartTimestamp) {
                    serverStartTimestamp = Date.now();
                }
            }
            updateLockScreens();
            updateLivePreview();
        });

        elements.automation.rotatorActive?.addEventListener('change', () => {
            toggleRotatorEditability();
        });

        elements.automation.sleepActive?.addEventListener('change', () => {
            toggleSleepEditability();
        });

        elements.automation.rotatorLoopQueue?.addEventListener('change', () => {
            renderRotatorUI();
        });

        async function fetchAppIcon(appId) {
            const reqId = ++latestAppIconReqId;
            const cleanedId = String(appId || '').trim();
            if (!cleanedId || isSystemDefaultAppId(cleanedId) || !/^\d{17,20}$/.test(cleanedId)) {
                fetchedAppIcon = null;
                return;
            }
            try {
                const res = await fetch(`/api/app-info/${encodeURIComponent(cleanedId)}`);
                if (reqId !== latestAppIconReqId) {
                    return;
                }
                if (!res.ok) {
                    fetchedAppIcon = null;
                    return;
                }
                const data = await res.json();
                if (reqId !== latestAppIconReqId) {
                    return;
                }
                const resolvedHash = data && (data.icon_hash || data.icon);
                if (resolvedHash) {
                    fetchedAppIcon = `https://cdn.discordapp.com/app-icons/${encodeURIComponent(cleanedId)}/${encodeURIComponent(resolvedHash)}.png?size=256`;
                } else {
                    fetchedAppIcon = null;
                }
            } catch (e) {
                if (reqId === latestAppIconReqId) {
                    fetchedAppIcon = null;
                }
            }
        }

        let searchTimeout;
        elements.library.input?.addEventListener('input', (e) => {
            if (elements.inputs.isSpotify?.checked || !elements.inputs.rpcEnabled?.checked) {
                return;
            }
            clearTimeout(searchTimeout);
            const query = e.target.value.trim();
            if (query.length < 2) {
                if (elements.library.results) {
                    elements.library.results.innerHTML = '<p style="text-align:center; color:#b5bac1; padding:20px;">Start typing to search...</p>';
                }
                return;
            }

            searchTimeout = setTimeout(async () => {
                if (elements.library.results) {
                    elements.library.results.innerHTML = '<p style="text-align:center; color:#b5bac1; padding:20px;">Searching Discord database <i class="fa-solid fa-spinner fa-spin"></i></p>';
                }
                try {
                    const res = await fetch(`/api/search-games?q=${encodeURIComponent(query)}`);
                    if (res.status === 401) {
                        window.location.href = '/';
                        return;
                    }
                    const apps = await res.json();
                    if (elements.library.results) {
                        elements.library.results.innerHTML = '';
                    }

                    if (!Array.isArray(apps) || apps.length === 0) {
                        if (elements.library.results) {
                            elements.library.results.innerHTML = '<p style="text-align:center; color:#da373c; padding:20px;">No games found. Try another name.</p>';
                        }
                        return;
                    }

                    apps.forEach((app) => {
                        const div = document.createElement('div');
                        div.className = 'search-item';
                        const iconHash = app.icon_hash || app.icon;
                        const iconUrl = iconHash
                            ? `https://cdn.discordapp.com/app-icons/${encodeURIComponent(app.id)}/${encodeURIComponent(iconHash)}.png?size=256`
                            : defaultQuestionMarkBase64;

                        const imgEl = document.createElement('img');
                        imgEl.src = iconUrl;
                        imgEl.alt = 'icon';
                        imgEl.addEventListener('error', () => {
                            imgEl.src = defaultQuestionMarkBase64;
                        });

                        const infoDiv = document.createElement('div');
                        infoDiv.className = 'game-info';

                        const titleSpan = document.createElement('span');
                        titleSpan.className = 'game-title';
                        titleSpan.textContent = app.name || 'Unknown Game';

                        const idSpan = document.createElement('span');
                        idSpan.className = 'game-id';
                        idSpan.textContent = `ID: ${app.id}`;

                        infoDiv.appendChild(titleSpan);
                        infoDiv.appendChild(idSpan);
                        div.appendChild(imgEl);
                        div.appendChild(infoDiv);

                        div.addEventListener('click', () => {
                            switchTab('builder', true);

                            if (elements.inputs.isSpotify) {
                                elements.inputs.isSpotify.checked = false;
                            }
                            if (elements.inputs.type) {
                                elements.inputs.type.value = '0';
                            }

                            if (elements.inputs.appId) {
                                elements.inputs.appId.value = app.id;
                            }
                            if (elements.inputs.name) {
                                elements.inputs.name.value = app.name;
                            }

                            if (elements.inputs.details) {
                                elements.inputs.details.value = '';
                            }
                            if (elements.inputs.state) {
                                elements.inputs.state.value = '';
                            }
                            if (elements.inputs.largeImg) {
                                elements.inputs.largeImg.value = '';
                            }
                            if (elements.inputs.smallImg) {
                                elements.inputs.smallImg.value = '';
                            }
                            if (elements.inputs.time) {
                                elements.inputs.time.value = '';
                            }
                            if (elements.inputs.largeText) {
                                elements.inputs.largeText.value = '';
                            }
                            if (elements.inputs.smallText) {
                                elements.inputs.smallText.value = '';
                            }
                            if (elements.inputs.btn1Label) {
                                elements.inputs.btn1Label.value = '';
                            }
                            if (elements.inputs.btn1Url) {
                                elements.inputs.btn1Url.value = '';
                            }
                            if (elements.inputs.btn2Label) {
                                elements.inputs.btn2Label.value = '';
                            }
                            if (elements.inputs.btn2Url) {
                                elements.inputs.btn2Url.value = '';
                            }
                            if (elements.inputs.partySize) {
                                elements.inputs.partySize.value = '';
                            }
                            if (elements.inputs.partyMax) {
                                elements.inputs.partyMax.value = '';
                            }

                            if (elements.inputs.spotifyTrack) {
                                elements.inputs.spotifyTrack.value = '';
                            }
                            if (elements.inputs.spotifyArtist) {
                                elements.inputs.spotifyArtist.value = '';
                            }
                            if (elements.inputs.spotifyAlbum) {
                                elements.inputs.spotifyAlbum.value = '';
                            }
                            if (elements.inputs.spotifyImage) {
                                elements.inputs.spotifyImage.value = '';
                            }
                            if (elements.inputs.spotifyDuration) {
                                elements.inputs.spotifyDuration.value = '';
                            }
                            if (elements.inputs.spotifyCurrent) {
                                elements.inputs.spotifyCurrent.value = '';
                            }

                            if (elements.library.input) {
                                elements.library.input.value = '';
                            }
                            if (elements.library.results) {
                                elements.library.results.innerHTML = '<p style="text-align:center; color:#b5bac1; padding:20px;">Start typing to search...</p>';
                            }

                            serverStartTimestamp = Date.now();
                            startLiveTimer();
                            updateLockScreens();
                            updateLivePreview();

                            fetchAppIcon(app.id).then(() => {
                                updateLivePreview();
                                elements.editFocusTarget?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            });
                        });

                        elements.library.results?.appendChild(div);
                    });
                } catch (err) {
                    if (elements.library.results) {
                        elements.library.results.innerHTML = '<p style="text-align:center; color:#da373c; padding:20px;">Search failed. API is not responding.</p>';
                    }
                }
            }, 400);
        });

        function updateLivePreview() {
            updateSleepStatusIndicators();

            if (!isServiceEnabled) {
                elements.discordCardMain?.classList.add('hidden');
                elements.serviceOfflineScreen?.classList.remove('hidden');
                return;
            } else {
                elements.discordCardMain?.classList.remove('hidden');
                elements.serviceOfflineScreen?.classList.add('hidden');
            }

            const statusVal = elements.inputs.status?.value || 'online';
            const dotColor = statusColors[statusVal] || statusColors.online;
            if (elements.statusDot) {
                elements.statusDot.style.backgroundColor = dotColor;
            }
            if (elements.cardStatusDot) {
                elements.cardStatusDot.style.backgroundColor = dotColor;
            }
            if (elements.statusText) {
                elements.statusText.textContent = statusVal.toUpperCase();
            }

            const deviceVal = normalizeClientDevice(elements.inputs.device?.value || 'desktop');
            if (elements.previewDeviceBadge) {
                elements.previewDeviceBadge.textContent = deviceBadges[deviceVal] || '💻';
            }

            const emojiText = elements.inputs.customEmoji?.value.trim();
            const textText = elements.inputs.customText?.value.trim();

            if (emojiText || textText) {
                elements.previews.customStatusBox?.classList.remove('hidden');
                elements.discordCardMain?.classList.remove('no-status');
                if (elements.previews.emoji) {
                    elements.previews.emoji.textContent = emojiText;
                }
                if (elements.previews.customText) {
                    elements.previews.customText.textContent = textText;
                }
            } else {
                elements.previews.customStatusBox?.classList.add('hidden');
                elements.discordCardMain?.classList.add('no-status');
            }

            const isRpcEnabled = elements.inputs.rpcEnabled?.checked;
            if (!isRpcEnabled) {
                elements.rpcBody?.classList.add('hidden');
                elements.previews.time?.classList.add('hidden');
                return;
            } else {
                elements.rpcBody?.classList.remove('hidden');
            }

            const isSpotify = elements.inputs.isSpotify?.checked || false;

            if (isSpotify) {
                elements.tabs.advancedBtn?.classList.add('spotify-active');
                if (elements.previews.activityTitle) {
                    elements.previews.activityTitle.textContent = 'LISTENING TO SPOTIFY';
                    elements.previews.activityTitle.classList.add('spotify');
                }

                const track = elements.inputs.spotifyTrack?.value.trim();
                const artist = elements.inputs.spotifyArtist?.value.trim();
                const album = elements.inputs.spotifyAlbum?.value.trim();

                if (elements.previews.name) {
                    elements.previews.name.textContent = track || 'Track Name';
                }

                if (artist && elements.previews.details) {
                    elements.previews.details.textContent = artist;
                    elements.previews.details.style.display = 'block';
                } else if (elements.previews.details) {
                    elements.previews.details.style.display = 'none';
                }

                if (album && elements.previews.state) {
                    elements.previews.state.textContent = album;
                    elements.previews.state.style.display = 'block';
                } else if (elements.previews.state) {
                    elements.previews.state.style.display = 'none';
                }

                const spImageRaw = elements.inputs.spotifyImage?.value.trim();
                const spImage = spImageRaw ? sanitizeImageUrl(spImageRaw, defaultSpotifyLogo) : defaultSpotifyLogo;
                if (elements.previews.largeImg) {
                    elements.previews.largeImg.src = spImage;
                    elements.previews.largeImg.classList.remove('hidden');
                    elements.previews.placeholder?.classList.add('hidden');
                }

                elements.previews.smallImgWrapper?.classList.add('hidden');
                elements.previews.tooltipLarge?.classList.add('hidden');
                elements.previews.tooltipSmall?.classList.add('hidden');
                elements.previews.party?.classList.add('hidden');
                elements.previews.buttonsContainer?.classList.add('hidden');

                renderLiveTime();
            } else {
                elements.tabs.advancedBtn?.classList.remove('spotify-active');
                elements.previews.activityTitle?.classList.remove('spotify');

                const type = elements.inputs.type?.value || '0';
                const topText = elements.inputs.name?.value;
                const midText = elements.inputs.details?.value;
                const botText = elements.inputs.state?.value;

                const rawTargetImage = elements.inputs.largeImg?.value.trim() || fetchedAppIcon;
                const targetImage = rawTargetImage ? sanitizeImageUrl(rawTargetImage, '') : '';
                const lText = elements.inputs.largeText?.value.trim();
                const sText = elements.inputs.smallText?.value.trim();

                if (targetImage && elements.previews.largeImg) {
                    elements.previews.largeImg.src = targetImage;
                    elements.previews.largeImg.classList.remove('hidden');
                    elements.previews.placeholder?.classList.add('hidden');
                    if (lText && elements.previews.tooltipLarge) {
                        elements.previews.tooltipLarge.textContent = lText;
                        elements.previews.tooltipLarge.classList.remove('hidden');
                    } else {
                        elements.previews.tooltipLarge?.classList.add('hidden');
                    }
                } else {
                    elements.previews.largeImg?.classList.add('hidden');
                    elements.previews.placeholder?.classList.remove('hidden');
                    elements.previews.tooltipLarge?.classList.add('hidden');
                }

                const rawSmallImgVal = elements.inputs.smallImg?.value.trim();
                const smallImgVal = rawSmallImgVal ? sanitizeImageUrl(rawSmallImgVal, '') : '';
                if (smallImgVal && elements.previews.smallImg) {
                    elements.previews.smallImg.src = smallImgVal;
                    elements.previews.smallImgWrapper?.classList.remove('hidden');
                    if (sText && elements.previews.tooltipSmall) {
                        elements.previews.tooltipSmall.textContent = sText;
                        elements.previews.tooltipSmall.classList.remove('hidden');
                    } else {
                        elements.previews.tooltipSmall?.classList.add('hidden');
                    }
                } else {
                    elements.previews.smallImgWrapper?.classList.add('hidden');
                    elements.previews.tooltipSmall?.classList.add('hidden');
                }

                const pSize = elements.inputs.partySize?.value.trim();
                const pMax = elements.inputs.partyMax?.value.trim();
                if (pSize && pMax && elements.previews.party) {
                    elements.previews.party.textContent = `(${pSize} of ${pMax})`;
                    elements.previews.party.classList.remove('hidden');
                } else {
                    elements.previews.party?.classList.add('hidden');
                }

                const btn1 = elements.inputs.btn1Label?.value.trim();
                const btn2 = elements.inputs.btn2Label?.value.trim();
                const btn1Url = normalizeSafeClickableUrl(elements.inputs.btn1Url?.value);
                const btn2Url = normalizeSafeClickableUrl(elements.inputs.btn2Url?.value);

                if ((btn1 || btn2) && elements.previews.buttonsContainer) {
                    elements.previews.buttonsContainer.classList.remove('hidden');
                    if (btn1 && elements.previews.btn1) {
                        elements.previews.btn1.innerHTML = `<span>${escapeHTML(btn1)}</span> <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 11px; opacity: 0.75;"></i>`;
                        elements.previews.btn1.dataset.url = btn1Url;
                        elements.previews.btn1.title = btn1Url || 'Click after entering a valid URL';
                        elements.previews.btn1.classList.remove('hidden');
                    } else {
                        elements.previews.btn1?.classList.add('hidden');
                    }
                    if (btn2 && elements.previews.btn2) {
                        elements.previews.btn2.innerHTML = `<span>${escapeHTML(btn2)}</span> <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 11px; opacity: 0.75;"></i>`;
                        elements.previews.btn2.dataset.url = btn2Url;
                        elements.previews.btn2.title = btn2Url || 'Click after entering a valid URL';
                        elements.previews.btn2.classList.remove('hidden');
                    } else {
                        elements.previews.btn2?.classList.add('hidden');
                    }
                } else {
                    elements.previews.buttonsContainer?.classList.add('hidden');
                }

                let header = '';
                let boldLine = '';
                let secondLine = '';
                let thirdLine = '';
                const hasMidOrBot = midText || botText || (pSize && pMax);

                switch (type) {
                    case '0':
                        if (deviceVal === 'playstation') {
                            header = 'PLAYING ON PS5';
                        } else if (deviceVal === 'xbox') {
                            header = 'PLAYING ON XBOX';
                        } else {
                            header = 'PLAYING';
                        }
                        boldLine = topText || 'Unknown Game';
                        secondLine = midText;
                        thirdLine = botText;
                        break;
                    case '1':
                        header = 'STREAMING';
                        boldLine = hasMidOrBot ? (midText || topText || 'Unknown Game') : (topText || 'Unknown Game');
                        secondLine = hasMidOrBot ? botText : '';
                        thirdLine = '';
                        break;
                    case '2':
                        header = hasMidOrBot && topText ? `LISTENING TO ${topText}`.toUpperCase() : 'LISTENING TO';
                        boldLine = hasMidOrBot ? (midText || topText || 'Unknown Game') : (topText || 'Unknown Game');
                        secondLine = hasMidOrBot ? botText : '';
                        break;
                    case '3':
                        header = hasMidOrBot && topText ? `WATCHING ${topText}`.toUpperCase() : 'WATCHING';
                        boldLine = hasMidOrBot ? (midText || topText || 'Unknown Game') : (topText || 'Unknown Game');
                        secondLine = hasMidOrBot ? botText : '';
                        break;
                    case '5':
                        header = hasMidOrBot && topText ? `COMPETING IN ${topText}`.toUpperCase() : 'COMPETING IN';
                        boldLine = hasMidOrBot ? (midText || topText || 'Unknown Game') : (topText || 'Unknown Game');
                        secondLine = hasMidOrBot ? botText : '';
                        break;
                }

                if (elements.previews.activityTitle) {
                    elements.previews.activityTitle.textContent = header;
                }
                if (elements.previews.name) {
                    elements.previews.name.textContent = boldLine;
                }
                if (elements.previews.details) {
                    elements.previews.details.textContent = secondLine;
                    elements.previews.details.style.display = secondLine ? 'block' : 'none';
                }
                if (elements.previews.state) {
                    elements.previews.state.textContent = thirdLine;
                    elements.previews.state.style.display = thirdLine ? 'block' : 'none';
                }

                renderLiveTime();
            }
        }

        Object.values(elements.inputs).forEach((input) => {
            if (input) {
                input.addEventListener('input', () => {
                    if (input.id === 'inputAppId' && !elements.inputs.isSpotify?.checked) {
                        fetchAppIcon(input.value).then(updateLivePreview);
                    } else {
                        updateLivePreview();
                    }
                });
                input.addEventListener('change', updateLivePreview);
            }
        });

        function updateToggleButtons() {
            const isAr = currentLang === 'ar';
            if (isServiceEnabled) {
                if (elements.toggleServiceBtn) {
                    elements.toggleServiceBtn.textContent = isAr ? '🔴 إيقاف الخدمة بالكامل' : '🔴 Power Off Service';
                    elements.toggleServiceBtn.style.backgroundColor = '#da373c';
                }
                elements.discordCardMain?.classList.remove('hidden');
                elements.serviceOfflineScreen?.classList.add('hidden');
            } else {
                if (elements.toggleServiceBtn) {
                    elements.toggleServiceBtn.textContent = isAr ? '🟢 تشغيل الخدمة' : '🟢 Power On Service';
                    elements.toggleServiceBtn.style.backgroundColor = '#23a559';
                }
                elements.discordCardMain?.classList.add('hidden');
                elements.serviceOfflineScreen?.classList.remove('hidden');
            }
        }

        elements.toggleServiceBtn?.addEventListener('click', async () => {
            const nextState = !isServiceEnabled;
            isServiceEnabled = nextState;
            updateToggleButtons();
            try {
                const res = await fetch('/api/toggle', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ type: 'service', state: nextState })
                });
                if (res.status === 401) {
                    window.location.href = '/';
                    return;
                }
                if (!res.ok) {
                    throw new Error(`HTTP ${res.status}`);
                }
                const data = await res.json();
                if (lastSavedConfig) {
                    lastSavedConfig.serviceEnabled = isServiceEnabled;
                    if (data && data.sleepData) {
                        lastSavedConfig.sleepData = data.sleepData;
                    } else if (lastSavedConfig.sleepData && lastSavedConfig.sleepData.active) {
                        lastSavedConfig.sleepData.state = isServiceEnabled ? 'ON' : 'OFF';
                        lastSavedConfig.sleepData.lastSwitch = Date.now();
                    }
                }
                updateLivePreview();
                updateSleepStatusIndicators();

                if (!isServiceEnabled && lastSavedConfig?.sleepData?.active && lastSavedConfig?.sleepData?.downtime > 0) {
                    const downStr = formatSleepInputTime(lastSavedConfig.sleepData.downtime);
                    showToast(
                        currentLang === 'ar'
                            ? `🌙 تم إيقاف الخدمة وبدء عداد النوم الذكي (سيعود للعمل بعد ${downStr})`
                            : `🌙 Service OFF — Smart Sleep timer started (will wake ON in ${downStr})`,
                        'warning'
                    );
                } else {
                    showToast(
                        isServiceEnabled
                            ? (currentLang === 'ar' ? 'تم تشغيل الخدمة بنجاح! 🟢' : 'Service powered ON! 🟢')
                            : (currentLang === 'ar' ? 'تم إيقاف الخدمة! 🔴' : 'Service powered OFF! 🔴'),
                        isServiceEnabled ? 'success' : 'warning'
                    );
                }
            } catch (e) {
                console.error('Toggle error:', e);
                isServiceEnabled = !nextState;
                updateToggleButtons();
                updateLivePreview();
                showToast(
                    currentLang === 'ar'
                        ? 'فشل تغيير حالة الخدمة، يرجى المحاولة مرة أخرى. ❌'
                        : 'Failed to toggle service state. Please try again. ❌',
                    'error'
                );
            }
        });

        function getSavePayload() {
            const isSpotify = Boolean(elements.inputs.isSpotify?.checked);
            const spCurInput = elements.inputs.spotifyCurrent?.value.trim() || '0:00';
            const spDurInput = elements.inputs.spotifyDuration?.value.trim() || '0:00';
            const spDurMs = parseSpotifyTime(spDurInput);

            if (isSpotify && !serverSpotifyStartTimestamp) {
                serverSpotifyStartTimestamp = Date.now() - parseSpotifyTime(spCurInput);
            }

            const spEndTs = (isSpotify && serverSpotifyStartTimestamp && spDurMs > 0)
                ? (serverSpotifyStartTimestamp + spDurMs)
                : null;

            return {
                status: elements.inputs.status?.value,
                device: normalizeClientDevice(elements.inputs.device?.value),
                customStatusText: elements.inputs.customText?.value,
                customStatusEmoji: elements.inputs.customEmoji?.value,
                rpcEnabled: elements.inputs.rpcEnabled?.checked,
                activityType: elements.inputs.type?.value,
                appId: elements.inputs.appId?.value.trim() || '',
                name: elements.inputs.name?.value,
                details: elements.inputs.details?.value,
                state: elements.inputs.state?.value,
                timeOffsetRaw: elements.inputs.time?.value.trim() || '0',
                startTimestamp: serverStartTimestamp || Date.now(),
                largeImage: elements.inputs.largeImg?.value.trim(),
                smallImage: elements.inputs.smallImg?.value.trim(),
                largeText: elements.inputs.largeText?.value,
                smallText: elements.inputs.smallText?.value,
                btn1Label: elements.inputs.btn1Label?.value,
                btn1Url: elements.inputs.btn1Url?.value.trim(),
                btn2Label: elements.inputs.btn2Label?.value,
                btn2Url: elements.inputs.btn2Url?.value.trim(),
                partySize: elements.inputs.partySize?.value,
                partyMax: elements.inputs.partyMax?.value,
                isSpotify: isSpotify,
                spotifyTrack: elements.inputs.spotifyTrack?.value,
                spotifyArtist: elements.inputs.spotifyArtist?.value,
                spotifyAlbum: elements.inputs.spotifyAlbum?.value,
                spotifyImage: elements.inputs.spotifyImage?.value.trim(),
                spotifyCurrentInput: spCurInput,
                spotifyDurationInput: spDurInput,
                spotifyStartTimestamp: serverSpotifyStartTimestamp,
                spotifyEndTimestamp: spEndTs,
                spotifyLoop: elements.inputs.spotifyLoop?.checked,
                resolvedIcon: fetchedAppIcon
            };
        }

        async function handleSave(btnElement, originalText) {
            if (!btnElement) {
                return;
            }
            btnElement.textContent = 'Saving...';
            btnElement.style.opacity = '0.7';
            try {
                const payload = getSavePayload();
                const response = await fetch('/api/save', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (response.status === 401) {
                    window.location.href = '/';
                    return;
                }
                if (!response.ok) {
                    throw new Error('Server error');
                }

                const res = await fetch('/api/me');
                if (res.ok) {
                    const data = await res.json();
                    lastSavedConfig = data.config;
                    applyConfigToInputs(lastSavedConfig);
                    updateLivePreview();
                }

                btnElement.textContent = 'Saved! ✅';
                btnElement.style.backgroundColor = '#23a559';
            } catch (error) {
                console.error('Save Error:', error);
                btnElement.textContent = 'Error ❌';
                btnElement.style.backgroundColor = '#da373c';
            }
            setTimeout(() => {
                btnElement.textContent = originalText;
                btnElement.style.backgroundColor = '#5865F2';
                btnElement.style.opacity = '1';
            }, 2000);
        }

        elements.saveBtn1?.addEventListener('click', () => handleSave(elements.saveBtn1, 'Save Core Settings ☁️'));
        elements.saveBtn2?.addEventListener('click', () => handleSave(elements.saveBtn2, 'Save Advanced Settings ☁️'));

        // Modals and profiles
        window.closeAllModals = function () {
            elements.modals.overlay?.classList.add('hidden');
            elements.modals.createProfile?.classList.add('hidden');
            elements.modals.deleteProfile?.classList.add('hidden');
        };

        document.getElementById('logoutBtn')?.addEventListener('click', async (e) => {
            const btn = e.currentTarget;
            if (btn) {
                btn.disabled = true;
            }
            try {
                const res = await fetch('/auth/logout', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' }
                });
                if (res.ok || res.status === 401) {
                    window.location.href = '/';
                    return;
                }
                throw new Error(`HTTP ${res.status}`);
            } catch (err) {
                console.error('Logout error:', err);
                if (btn) {
                    btn.disabled = false;
                }
                showToast(
                    currentLang === 'ar'
                        ? 'فشل تسجيل الخروج، يرجى المحاولة مرة أخرى. ❌'
                        : 'Failed to log out. Please try again. ❌',
                    'error'
                );
            }
        });

        document.querySelectorAll('.modal-cancel-btn').forEach((btn) => {
            btn.addEventListener('click', window.closeAllModals);
        });

        elements.modals.overlay?.addEventListener('click', (e) => {
            if (e.target === elements.modals.overlay) {
                window.closeAllModals();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && elements.modals.overlay && !elements.modals.overlay.classList.contains('hidden')) {
                window.closeAllModals();
            }
        });

        elements.profiles.btnCreate?.addEventListener('click', () => {
            if (userProfiles.length >= 10) {
                showToast('You have reached the maximum limit of 10 profiles.', 'warning');
                return;
            }
            if (elements.modals.inputProfileName) {
                elements.modals.inputProfileName.value = `Profile ${userProfiles.length + 1}`;
            }
            elements.modals.overlay?.classList.remove('hidden');
            elements.modals.createProfile?.classList.remove('hidden');
            elements.modals.inputProfileName?.focus();
        });

        elements.modals.btnConfirmSaveProfile?.addEventListener('click', async () => {
            const name = elements.modals.inputProfileName?.value.trim() || `Profile ${userProfiles.length + 1}`;
            elements.modals.btnConfirmSaveProfile.textContent = 'Saving...';

            try {
                const configSnapshot = getSavePayload();
                const nowMs = Date.now();

                if (configSnapshot.isSpotify) {
                    const durMs = parseSpotifyTime(configSnapshot.spotifyDurationInput);
                    let elapsedSp = Math.max(0, nowMs - (serverSpotifyStartTimestamp || nowMs));
                    if (durMs > 0 && configSnapshot.spotifyLoop) {
                        elapsedSp = elapsedSp % durMs;
                    }
                    configSnapshot.spotifyCurrentInput = formatSmartTime(elapsedSp) || '0:00';
                    configSnapshot.savedElapsedMs = elapsedSp;
                } else {
                    configSnapshot.savedElapsedMs = Math.max(0, nowMs - (serverStartTimestamp || nowMs));
                }

                const payload = {
                    name: name,
                    configData: configSnapshot
                };

                const res = await fetch('/api/save-profile', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (!res.ok) {
                    throw new Error('Failed to save profile');
                }
                window.closeAllModals();
                showToast(`Profile "${name}" saved! ✅`, 'success');
                fetchAllData();
            } catch (err) {
                console.error('Failed to save profile', err);
                showToast('Failed to save profile ❌', 'error');
            } finally {
                elements.modals.btnConfirmSaveProfile.textContent = 'Save';
            }
        });

        window.openDeleteProfileModal = function (id, name) {
            profileToDeleteId = id;
            if (elements.modals.deleteTargetName) {
                elements.modals.deleteTargetName.textContent = name;
            }
            elements.modals.overlay?.classList.remove('hidden');
            elements.modals.deleteProfile?.classList.remove('hidden');
        };

        elements.modals.btnConfirmDeleteProfile?.addEventListener('click', async () => {
            if (!profileToDeleteId) {
                return;
            }
            elements.modals.btnConfirmDeleteProfile.textContent = 'Deleting...';
            try {
                await fetch('/api/delete-profile', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id: profileToDeleteId })
                });
                window.closeAllModals();
                showToast('Profile deleted.', 'info');
                fetchAllData();
            } catch (err) {
                console.error('Failed to delete profile', err);
                showToast('Failed to delete profile ❌', 'error');
            } finally {
                elements.modals.btnConfirmDeleteProfile.textContent = 'Delete';
            }
        });

        window.loadProfile = function (id) {
            if (lastSavedConfig?.rotatorActive) {
                showToast(
                    currentLang === 'ar'
                        ? 'يرجى إيقاف التبديل التلقائي (Auto-Rotator) أولاً قبل تحميل ملف يدوياً.'
                        : 'Disable Auto-Rotator in Automation first before manually loading a profile.',
                    'warning'
                );
                return;
            }
            const profile = userProfiles.find((p) => p.id === id);
            if (profile && profile.configData) {
                const nowMs = Date.now();
                const clonedConfig = Object.assign({}, profile.configData);

                if (clonedConfig.isSpotify) {
                    const curMs = parseSpotifyTime(clonedConfig.spotifyCurrentInput || '0:00');
                    const durMs = parseSpotifyTime(clonedConfig.spotifyDurationInput || '0:00');
                    clonedConfig.spotifyStartTimestamp = nowMs - curMs;
                    clonedConfig.spotifyEndTimestamp = durMs > 0 ? (clonedConfig.spotifyStartTimestamp + durMs) : null;
                    serverSpotifyStartTimestamp = clonedConfig.spotifyStartTimestamp;
                } else {
                    const ms = Math.max(0, Number(clonedConfig.savedElapsedMs) || 0);
                    clonedConfig.startTimestamp = nowMs - ms;
                    serverStartTimestamp = clonedConfig.startTimestamp;
                }

                fetchedAppIcon = clonedConfig.resolvedIcon || null;
                applyConfigToInputs(clonedConfig);
                updateLivePreview();
                handleSave(elements.saveBtn1, 'Save Core Settings ☁️');
                showToast(`Profile "${profile.name}" Loaded! ✅`, 'success');
            }
        };

        function renderProfilesUI() {
            if (!elements.profiles.grid) {
                return;
            }

            if (elements.profiles.counter) {
                elements.profiles.counter.textContent = `${userProfiles.length} / 10 Saved`;
            }
            if (elements.profiles.btnCreate) {
                if (userProfiles.length >= 10) {
                    elements.profiles.btnCreate.disabled = true;
                    elements.profiles.btnCreate.style.backgroundColor = '#4f545c';
                } else {
                    elements.profiles.btnCreate.disabled = false;
                    elements.profiles.btnCreate.style.backgroundColor = '#23a559';
                }
            }

            elements.profiles.grid.innerHTML = '';

            if (userProfiles.length === 0) {
                elements.profiles.grid.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; color: #b5bac1; padding: 40px; background: #1e1f22; border-radius: 8px;">
                        <i class="fa-solid fa-ghost" style="font-size: 40px; margin-bottom: 10px;"></i>
                        <p>No profiles saved yet. Build your RPC and click "Save Current as Profile".</p>
                    </div>`;
            } else {
                const currentAvatarUrl = elements.userAvatar?.src || defaultAvatarUrl;
                const currentUserName = elements.userName?.textContent || 'User';

                userProfiles.forEach((prof) => {
                    const card = document.createElement('div');
                    card.className = 'profile-card';

                    const miniPreviewHTML = generateMiniPreviewHTML(prof.configData, currentAvatarUrl, currentUserName);

                    card.innerHTML = `
                        <div class="profile-header">
                            <h3>${escapeHTML(prof.name)}</h3>
                        </div>
                        ${miniPreviewHTML}
                        <div class="profile-footer">
                            <button type="button" class="btn-profile-action load"><i class="fa-solid fa-upload"></i> Load</button>
                            <button type="button" class="btn-profile-action delete"><i class="fa-solid fa-trash"></i> Delete</button>
                        </div>
                    `;

                    attachMiniPreviewImageFallbacks(card);

                    const loadBtn = card.querySelector('.btn-profile-action.load');
                    const deleteBtn = card.querySelector('.btn-profile-action.delete');

                    loadBtn?.addEventListener('click', () => {
                        window.loadProfile(prof.id);
                    });

                    deleteBtn?.addEventListener('click', () => {
                        window.openDeleteProfileModal(prof.id, prof.name);
                    });

                    elements.profiles.grid.appendChild(card);
                });
            }

            if (elements.automation.rotatorSelect) {
                elements.automation.rotatorSelect.innerHTML = '<option value="" disabled selected>Select a saved profile to add...</option>';
                userProfiles.forEach((prof) => {
                    const opt = document.createElement('option');
                    opt.value = prof.id;
                    opt.textContent = prof.name;
                    elements.automation.rotatorSelect.appendChild(opt);
                });
            }
        }

        // Auto-rotator and sleep schedule controls
        elements.automation.btnAddRotator?.addEventListener('click', () => {
            const id = elements.automation.rotatorSelect?.value;
            if (!id) {
                return;
            }

            const exists = rotatorItems.some((item) => item.profileId === id);
            if (exists) {
                showToast('⚠️ This profile is already in the Rotator Queue!', 'warning');
                return;
            }

            rotatorItems.push({
                profileId: id,
                delayMs: 300000
            });
            renderRotatorUI();
        });

        window.removeRotatorItem = function (index) {
            rotatorItems.splice(index, 1);
            renderRotatorUI();
        };

        window.updateRotatorDelay = function (index, type, val) {
            if (!rotatorItems[index]) {
                return;
            }
            let m = Math.floor(rotatorItems[index].delayMs / 60000);
            let s = Math.floor((rotatorItems[index].delayMs % 60000) / 1000);

            if (type === 'm') {
                m = Math.max(0, parseInt(val, 10) || 0);
            }
            if (type === 's') {
                s = Math.min(59, Math.max(0, parseInt(val, 10) || 0));
            }

            let ms = (m * 60000) + (s * 1000);
            if (ms < 20000) {
                ms = 20000;
                showToast('Minimum rotator delay is 20 seconds for Discord API safety.', 'warning');
            }
            rotatorItems[index].delayMs = ms;
            renderRotatorUI();
        };

        window.moveRotatorItem = function (index, direction) {
            if (direction === 'up' && index > 0) {
                const temp = rotatorItems[index];
                rotatorItems[index] = rotatorItems[index - 1];
                rotatorItems[index - 1] = temp;
            } else if (direction === 'down' && index < rotatorItems.length - 1) {
                const temp = rotatorItems[index];
                rotatorItems[index] = rotatorItems[index + 1];
                rotatorItems[index + 1] = temp;
            }
            renderRotatorUI();
        };

        function renderRotatorUI() {
            if (!elements.automation.rotatorQueue) {
                return;
            }
            elements.automation.rotatorQueue.innerHTML = '';

            if (rotatorItems.length === 0) {
                elements.automation.rotatorQueue.innerHTML = '<div style="text-align: center; color: #b5bac1; padding: 20px;">Queue is empty. Add profiles to start rotation.</div>';
                return;
            }

            const isLoop = elements.automation.rotatorLoopQueue?.checked;
            const currentAvatarUrl = elements.userAvatar?.src || defaultAvatarUrl;
            const currentUserName = elements.userName?.textContent || 'User';

            rotatorItems.forEach((item, index) => {
                const prof = userProfiles.find((p) => p.id === item.profileId);
                const profName = prof ? prof.name : 'Unknown Profile (Deleted?)';

                const container = document.createElement('div');
                container.className = 'rotator-item-container';
                container.dataset.index = index;

                const isLastItem = index === rotatorItems.length - 1;

                const box = document.createElement('div');
                box.className = 'rotator-item';
                box.draggable = true;

                let previewHTML = '';
                if (prof) {
                    previewHTML = generateMiniPreviewHTML(prof.configData, currentAvatarUrl, currentUserName);
                }

                box.innerHTML = `
                    <div class="rotator-item-header">
                        <div class="rotator-header-left">
                            <div class="rotator-order">${index + 1}</div>
                            <h4>${escapeHTML(profName)}</h4>
                        </div>
                        <div class="rotator-header-actions">
                            <div class="rotator-arrows">
                                <button type="button" class="btn-arrow move-up" title="Move Up"><i class="fa-solid fa-chevron-up"></i></button>
                                <button type="button" class="btn-arrow move-down" title="Move Down"><i class="fa-solid fa-chevron-down"></i></button>
                            </div>
                            <button type="button" class="btn-icon delete" title="Remove"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                    </div>
                    <div class="rotator-item-content">
                        ${previewHTML}
                    </div>
                `;

                attachMiniPreviewImageFallbacks(box);

                box.querySelector('.btn-arrow.move-up')?.addEventListener('click', () => {
                    window.moveRotatorItem(index, 'up');
                });
                box.querySelector('.btn-arrow.move-down')?.addEventListener('click', () => {
                    window.moveRotatorItem(index, 'down');
                });
                box.querySelector('.btn-icon.delete')?.addEventListener('click', () => {
                    window.removeRotatorItem(index);
                });

                box.addEventListener('dragstart', (e) => {
                    e.dataTransfer.setData('text/plain', String(index));
                    setTimeout(() => {
                        box.style.opacity = '0.5';
                    }, 0);
                });
                box.addEventListener('dragend', () => {
                    box.style.opacity = '1';
                });
                box.addEventListener('dragover', (e) => {
                    e.preventDefault();
                });
                box.addEventListener('drop', (e) => {
                    e.preventDefault();
                    const fromIndex = parseInt(e.dataTransfer.getData('text/plain'), 10);
                    if (Number.isFinite(fromIndex) && fromIndex !== index) {
                        const movedItem = rotatorItems.splice(fromIndex, 1)[0];
                        rotatorItems.splice(index, 0, movedItem);
                        renderRotatorUI();
                    }
                });

                container.appendChild(box);

                if (!isLastItem || isLoop) {
                    const connector = document.createElement('div');
                    connector.className = 'time-connector';

                    const safeDelay = Math.max(20000, Number(item.delayMs) || 300000);
                    const m = Math.floor(safeDelay / 60000);
                    const s = Math.floor((safeDelay % 60000) / 1000);

                    connector.innerHTML = `
                        <div class="connector-stem"></div>
                        <div class="time-input-box">
                            <i class="fa-solid fa-clock"></i> Wait
                            <input type="number" class="rotator-min-input" min="0" value="${m}" placeholder="0"> m
                            <input type="number" class="rotator-sec-input" min="0" max="59" value="${s}" placeholder="0"> s
                            then load next
                        </div>
                        <div class="connector-stem"></div>
                    `;

                    const minInput = connector.querySelector('.rotator-min-input');
                    const secInput = connector.querySelector('.rotator-sec-input');

                    minInput?.addEventListener('change', (e) => {
                        window.updateRotatorDelay(index, 'm', e.target.value);
                    });
                    secInput?.addEventListener('change', (e) => {
                        window.updateRotatorDelay(index, 's', e.target.value);
                    });

                    container.appendChild(connector);
                }

                elements.automation.rotatorQueue.appendChild(container);
            });
        }

        elements.automation.saveBtn?.addEventListener('click', async () => {
            const upMs = parseGameTime(elements.automation.inputUptime?.value || '');
            const downMs = parseGameTime(elements.automation.inputDowntime?.value || '');
            const isSleepActive = Boolean(elements.automation.sleepActive?.checked);
            const isSleepLoop = Boolean(elements.automation.inputScheduleLoop?.checked);

            const isRotatorActive = Boolean(elements.automation.rotatorActive?.checked);
            const isRotatorLoop = Boolean(elements.automation.rotatorLoopQueue?.checked);

            if (isRotatorActive && rotatorItems.length === 0) {
                showToast(
                    currentLang === 'ar'
                        ? '⚠️ يرجى إضافة ملف واحد على الأقل إلى طابور الروتيتر قبل تفعيله.'
                        : '⚠️ Please add at least one profile to the Rotator Queue before enabling it.',
                    'warning'
                );
                return;
            }

            if (isSleepActive && upMs === 0 && downMs === 0) {
                showToast(
                    currentLang === 'ar'
                        ? '⚠️ يرجى إدخال وقت التشغيل (Uptime) أو وقت النوم (Downtime) لتفعيل الجدولة الذكية.'
                        : '⚠️ Please enter Uptime or Downtime duration to enable Smart Sleep Scheduler.',
                    'warning'
                );
                return;
            }

            elements.automation.saveBtn.textContent = 'Saving...';
            elements.automation.saveBtn.style.opacity = '0.7';

            rotatorItems.forEach((item) => {
                if (!item.delayMs || item.delayMs < 20000) {
                    item.delayMs = 20000;
                }
            });

            const payload = {
                rotatorActive: isRotatorActive,
                rotatorLoopQueue: isRotatorLoop,
                rotatorQueue: rotatorItems,
                sleepData: {
                    uptime: upMs,
                    downtime: downMs,
                    loop: isSleepLoop,
                    state: isServiceEnabled ? 'ON' : 'OFF',
                    lastSwitch: Date.now(),
                    active: isSleepActive && (upMs > 0 || downMs > 0)
                }
            };

            try {
                const res = await fetch('/api/save-automation', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (!res.ok) {
                    throw new Error('Failed to save automation');
                }
                elements.automation.saveBtn.textContent = 'Saved! ✅';
                elements.automation.saveBtn.style.backgroundColor = '#23a559';

                fetchAllData();
            } catch (e) {
                elements.automation.saveBtn.textContent = 'Error ❌';
                elements.automation.saveBtn.style.backgroundColor = '#da373c';
            }

            setTimeout(() => {
                elements.automation.saveBtn.textContent = 'Save Automation Settings ⚡';
                elements.automation.saveBtn.style.backgroundColor = '#5865F2';
                elements.automation.saveBtn.style.opacity = '1';
            }, 2000);
        });

    } catch (criticalError) {
        console.error('CRITICAL JS ERROR PREVENTED UI CRASH:', criticalError);
    }
});
