const {
    Client,
    GatewayIntentBits,
    REST,
    Routes,
    Events,
    MessageFlags
} = require('discord.js');

const express = require('express');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const axios = require('axios');
const crypto = require('crypto');
const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');
const util = require('util');
const WebSocket = require('ws');

function parseTrustProxy(val) {
    if (typeof val === 'boolean') {
        return val;
    }
    if (typeof val === 'number' && Number.isInteger(val) && val >= 0) {
        return val === 0 ? false : val;
    }
    if (typeof val === 'string') {
        const trimmed = val.trim().toLowerCase();
        if (!trimmed || trimmed === 'false' || trimmed === '0') {
            return false;
        }
        if (trimmed === 'true') {
            return true;
        }
        if (/^\d+$/.test(trimmed)) {
            const hops = parseInt(trimmed, 10);
            return hops === 0 ? false : hops;
        }
        if (['loopback', 'linklocal', 'uniquelocal'].includes(trimmed)) {
            return trimmed;
        }
    }
    return false;
}

function resolveDataDir(rawDir) {
    const trimmed = typeof rawDir === 'string' ? rawDir.trim() : '';
    return trimmed ? path.resolve(trimmed) : __dirname;
}

function loadAppConfig() {
    const configPath = path.join(__dirname, 'config.json');
    let fileConfig = {};
    if (fs.existsSync(configPath)) {
        try {
            fileConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
        } catch (err) {
            console.error(`[Config Error] Failed to parse config.json: ${err.message}`);
        }
    } else if (
        require.main === module &&
        !process.env.DISCORD_TOKEN &&
        !process.env.CLIENT_ID &&
        !process.env.CLIENT_SECRET
    ) {
        console.warn('[Config Warning] config.json not found. Copy config.example.json to config.json (or use environment variables).');
    }

    const rawTrustProxy = process.env.TRUST_PROXY !== undefined
        ? process.env.TRUST_PROXY
        : fileConfig.trustProxy;

    return {
        token: process.env.DISCORD_TOKEN || fileConfig.token || '',
        clientId: process.env.CLIENT_ID || fileConfig.clientId || '',
        clientSecret: process.env.CLIENT_SECRET || fileConfig.clientSecret || '',
        ownerId: process.env.OWNER_ID || fileConfig.ownerId || '',
        adminId: process.env.ADMIN_ID || fileConfig.adminId || '',
        cookieSecret: process.env.COOKIE_SECRET || fileConfig.cookieSecret || '',
        defaultLang: process.env.DEFAULT_LANG || fileConfig.defaultLang || 'en',
        port: process.env.PORT || fileConfig.port || 3000,
        redirectUri: process.env.REDIRECT_URI || fileConfig.redirectUri || 'http://localhost:3000/callback',
        trustProxy: parseTrustProxy(rawTrustProxy),
        dataDir: resolveDataDir(process.env.DATA_DIR || fileConfig.dataDir || '')
    };
}

const config = loadAppConfig();
const DATA_DIR = config.dataDir;
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Session file logger
const logsDir = path.join(DATA_DIR, 'logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
}

const now = new Date();
const dateStr = now.toISOString().replace(/T/, '_').replace(/:/g, '-').split('.')[0];
const logFilePath = path.join(logsDir, `session_${dateStr}.log`);

const logStream = fs.createWriteStream(logFilePath, { flags: 'a' });

const originalLog = console.log;
const originalError = console.error;
const originalWarn = console.warn;

logStream.on('error', (err) => {
    originalError.call(console, `[Logger Error] Failed writing to log stream: ${err.message}`);
});

function getTimestamp() {
    return new Date().toLocaleString('en-US', { hour12: false });
}

console.log = function (...args) {
    const message = util.format(...args);
    logStream.write(`[INFO] [${getTimestamp()}] ${message}\n`);
    originalLog.apply(console, args);
};

console.error = function (...args) {
    const message = util.format(...args);
    logStream.write(`[ERROR] [${getTimestamp()}] ${message}\n`);
    originalError.apply(console, args);
};

console.warn = function (...args) {
    const message = util.format(...args);
    logStream.write(`[WARN] [${getTimestamp()}] ${message}\n`);
    originalWarn.apply(console, args);
};

console.log(`[System] Advanced Logger Initialized. Saving session to: ${logFilePath}`);

// HTTP client and external asset cache
const apiClient = axios.create({
    timeout: 15000
});

const MAX_ASSET_CACHE_SIZE = 1000;
const assetCache = new Map();

function getAssetCache(key) {
    if (!assetCache.has(key)) {
        return undefined;
    }
    const val = assetCache.get(key);
    assetCache.delete(key);
    assetCache.set(key, val);
    return val;
}

function setAssetCache(key, value) {
    if (assetCache.has(key)) {
        assetCache.delete(key);
    } else if (assetCache.size >= MAX_ASSET_CACHE_SIZE) {
        const oldestKey = assetCache.keys().next().value;
        if (oldestKey !== undefined) {
            assetCache.delete(oldestKey);
        }
    }
    assetCache.set(key, value);
}

const cacheFlushTimer = setInterval(() => {
    assetCache.clear();
    console.log('[CACHE] Asset cache flushed for memory optimization.');
}, 1000 * 60 * 60 * 24);
cacheFlushTimer.unref();

// Detectable games cache
const GAMES_CACHE_FILE = path.join(DATA_DIR, 'detectable_games.json');
let detectableGamesCache = [];
let gamesFetchPromise = null;

async function fetchDetectableGames() {
    if (gamesFetchPromise) {
        return gamesFetchPromise;
    }

    gamesFetchPromise = (async () => {
        try {
            console.log('[System] Fetching detectable games database from Discord in the background...');

            const res = await apiClient.get('https://discord.com/api/v9/applications/detectable', {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                    'Accept': 'application/json'
                }
            });

            if (Array.isArray(res.data)) {
                detectableGamesCache = res.data;
                await fsPromises.mkdir(path.dirname(GAMES_CACHE_FILE), { recursive: true });
                const tempGamesFile = `${GAMES_CACHE_FILE}.tmp`;
                await fsPromises.writeFile(tempGamesFile, JSON.stringify(detectableGamesCache), 'utf8');
                await fsPromises.rename(tempGamesFile, GAMES_CACHE_FILE);
                console.log(`[System] Successfully fetched and saved ${detectableGamesCache.length} games to local file!`);
                return true;
            }
            return false;
        } catch (err) {
            console.error(`[System Error] Background fetch failed (Rate limit or network issue). Reason: ${err.message}`);
            return false;
        } finally {
            gamesFetchPromise = null;
        }
    })();

    return gamesFetchPromise;
}

async function loadGamesCache() {
    try {
        console.log('[System] Loading detectable games from local file...');
        const raw = await fsPromises.readFile(GAMES_CACHE_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            detectableGamesCache = parsed;
            console.log(`[System] Successfully loaded ${detectableGamesCache.length} games from local cache!`);
            return;
        }
        console.log('[System] Local games cache invalid. Initiating background download...');
        await fetchDetectableGames();
    } catch (err) {
        if (err && err.code === 'ENOENT') {
            console.log('[System] Local games cache not found. Initiating first background download...');
        } else {
            console.error(`[System Error] Error reading local games cache: ${err.message}. Fetching from Discord instead...`);
        }
        await fetchDetectableGames();
    }
}

const gamesRefreshTimer = setInterval(fetchDetectableGames, 12 * 60 * 60 * 1000);
gamesRefreshTimer.unref();

// Atomic JSON file store
class SafeStore {
    constructor(filePath) {
        this.filePath = path.isAbsolute(filePath) ? filePath : path.resolve(DATA_DIR, filePath);
        this.data = Object.create(null);
        this.writePromise = Promise.resolve();
        this.writeTimeout = null;
        this._init();
    }

    _init() {
        try {
            fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
            if (fs.existsSync(this.filePath)) {
                const raw = fs.readFileSync(this.filePath, 'utf8');
                let parsed = JSON.parse(raw || '{}');

                if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
                    console.warn(`[STORAGE Warning] Invalid JSON detected in (${this.filePath})! Recovering...`);
                    parsed = {};
                }

                this.data = Object.assign(Object.create(null), parsed);
            } else {
                this._queueSave();
            }
        } catch (err) {
            console.error(`[STORAGE Error] Error initializing ${this.filePath}:`, err.message);
            this.data = Object.create(null);
        }
    }

    get(key) {
        if (key) {
            if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
                return undefined;
            }
            return Object.prototype.hasOwnProperty.call(this.data, key) ? this.data[key] : undefined;
        } else {
            return this.data;
        }
    }

    set(key, val) {
        if (!key || key === '__proto__' || key === 'constructor' || key === 'prototype') {
            return;
        }
        this.data[key] = val;
        this._queueSave();
    }

    delete(key) {
        if (!key || key === '__proto__' || key === 'constructor' || key === 'prototype') {
            return;
        }
        delete this.data[key];
        this._queueSave();
    }

    _queueSave() {
        if (this.writeTimeout) {
            clearTimeout(this.writeTimeout);
        }

        this.writeTimeout = setTimeout(() => {
            this.writeTimeout = null;

            this.writePromise = this.writePromise.then(async () => {
                try {
                    await fsPromises.mkdir(path.dirname(this.filePath), { recursive: true });
                    const tempPath = `${this.filePath}.tmp`;
                    await fsPromises.writeFile(tempPath, JSON.stringify(this.data, null, 2), { encoding: 'utf8', mode: 0o600 });
                    await fsPromises.rename(tempPath, this.filePath);
                } catch (err) {
                    console.error(`[STORAGE Error] Save error on ${this.filePath}:`, err.message);
                }
            });
        }, 1000);

        if (this.writeTimeout && typeof this.writeTimeout.unref === 'function') {
            this.writeTimeout.unref();
        }
    }

    async flushNow() {
        if (this.writeTimeout) {
            clearTimeout(this.writeTimeout);
            this.writeTimeout = null;
        }
        this.writePromise = this.writePromise.then(async () => {
            try {
                await fsPromises.mkdir(path.dirname(this.filePath), { recursive: true });
                const tempPath = `${this.filePath}.tmp`;
                await fsPromises.writeFile(tempPath, JSON.stringify(this.data, null, 2), { encoding: 'utf8', mode: 0o600 });
                await fsPromises.rename(tempPath, this.filePath);
            } catch (err) {
                console.error(`[STORAGE Error] Flush error on ${this.filePath}:`, err.message);
            }
        });
        await this.writePromise;
    }
}

const tokensStore = new SafeStore(path.join(DATA_DIR, 'tokens.json'));
const configsStore = new SafeStore(path.join(DATA_DIR, 'rpc_configs.json'));

// Only Guilds intent is needed for slash commands; no privileged intents required
const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

const app = express();
const activeGateways = new Map();
const tokenRefreshLocks = new Map();
const gatewayReconnectAttempts = new Map();

function getDefaultLang() {
    return String(config.defaultLang || '').toLowerCase().trim() === 'ar' ? 'ar' : 'en';
}

function isOAuthConfigured() {
    const cid = String(config.clientId || '').trim();
    const csec = String(config.clientSecret || '').trim();
    const ruri = String(config.redirectUri || '').trim();
    return Boolean(
        cid && !cid.includes('YOUR_') &&
        csec && !csec.includes('YOUR_') &&
        ruri && !ruri.includes('YOUR_')
    );
}

function resolveCookieSecret() {
    const envSecret = process.env.COOKIE_SECRET;
    if (envSecret && envSecret.trim().length >= 16) {
        return envSecret.trim();
    }
    if (
        config.cookieSecret &&
        typeof config.cookieSecret === 'string' &&
        config.cookieSecret.trim().length >= 16 &&
        !config.cookieSecret.includes('YOUR_')
    ) {
        return config.cookieSecret.trim();
    }
    return crypto.randomBytes(32).toString('hex');
}

const COOKIE_SECRET = resolveCookieSecret();
const COOKIE_MAX_AGE = 1000 * 60 * 60 * 24 * 30;

app.set('trust proxy', config.trustProxy);
app.disable('x-powered-by');

// Security headers and request guards
const CSP_POLICY = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com https://fonts.googleapis.com",
    "font-src 'self' https://cdnjs.cloudflare.com https://fonts.gstatic.com",
    "img-src 'self' data: https: http:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
    "form-action 'self'"
].join('; ');

app.use((req, res, next) => {
    res.setHeader('Content-Security-Policy', CSP_POLICY);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    res.setHeader('Permissions-Policy', 'camera=(), geolocation=(), microphone=()');
    res.setHeader('X-XSS-Protection', '0');
    next();
});

app.use(cookieParser(COOKIE_SECRET));
app.use(express.json({ limit: '100kb' }));

// Reject cross-site browser requests on state-changing/API endpoints
function rejectCrossSiteBrowserRequest(req, res, next) {
    res.setHeader('Vary', 'Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site');
    const fetchSite = req.get('Sec-Fetch-Site');
    if (fetchSite && fetchSite === 'cross-site') {
        return res.status(403).json({ error: 'Forbidden cross-site request' });
    }
    next();
}

app.use('/api', rejectCrossSiteBrowserRequest);

// Validation and sanitization helpers
const SNOWFLAKE_REGEX = /^\d{17,20}$/;
const ALLOWED_STATUSES = ['online', 'idle', 'dnd', 'invisible'];
const ALLOWED_DEVICES = ['desktop', 'mobile', 'browser', 'vr', 'playstation', 'xbox', 'console'];
const ALLOWED_ACTIVITY_TYPES = ['0', '1', '2', '3', '5'];

function normalizeDeviceName(device) {
    if (!device || typeof device !== 'string') {
        return 'desktop';
    }
    const lower = device.toLowerCase().trim();
    if (lower === 'console' || lower === 'ps5') {
        return 'playstation';
    }
    return ALLOWED_DEVICES.includes(lower) ? lower : 'desktop';
}

function getDeviceIdentityProps(device) {
    const normalized = normalizeDeviceName(device);
    switch (normalized) {
        case 'mobile':
            return {
                os: 'android',
                browser: 'Discord Android',
                device: 'Discord Android',
                platform: null
            };
        case 'browser':
            return {
                os: 'windows',
                browser: 'Discord Web',
                device: 'Discord Web',
                platform: null
            };
        case 'vr':
            return {
                os: 'android',
                browser: 'Discord VR',
                device: 'quest',
                platform: null
            };
        case 'playstation':
            return {
                os: 'linux',
                browser: 'Discord Embedded',
                device: 'PlayStation 5',
                platform: 'ps5'
            };
        case 'xbox':
            return {
                os: 'linux',
                browser: 'Discord Embedded',
                device: 'Xbox Series X',
                platform: 'xbox'
            };
        case 'desktop':
        default:
            return {
                os: 'linux',
                browser: 'Discord Client',
                device: 'Discord Client',
                platform: null
            };
    }
}

function cleanString(val, maxLength = 128) {
    if (typeof val !== 'string') {
        return '';
    }
    return val.replace(/\0/g, '').trim().slice(0, maxLength);
}

function isPrivateIpv4Tuple(a, b, c, d) {
    if ([a, b, c, d].some((oct) => !Number.isInteger(oct) || oct < 0 || oct > 255)) {
        return true;
    }
    if (
        a === 0 ||
        a === 10 ||
        a === 127 ||
        (a === 100 && b >= 64 && b <= 127) ||
        (a === 169 && b === 254) ||
        (a === 172 && b >= 16 && b <= 31) ||
        (a === 192 && b === 0 && (c === 0 || c === 2)) ||
        (a === 192 && b === 168) ||
        (a === 198 && (b === 18 || b === 19)) ||
        a >= 224
    ) {
        return true;
    }
    return false;
}

function isPrivateHost(hostname) {
    if (!hostname || typeof hostname !== 'string') {
        return true;
    }
    let lower = hostname.toLowerCase().trim().replace(/\.+$/, '');
    if (lower.startsWith('[') && lower.endsWith(']')) {
        lower = lower.slice(1, -1);
    }
    const zoneIdx = lower.indexOf('%');
    if (zoneIdx !== -1) {
        lower = lower.slice(0, zoneIdx);
    }

    if (
        !lower ||
        lower === 'localhost' ||
        lower.endsWith('.localhost') ||
        lower === '0.0.0.0' ||
        lower === '::' ||
        lower === '::1' ||
        lower.endsWith('.local') ||
        lower.endsWith('.internal') ||
        lower.endsWith('.localdomain')
    ) {
        return true;
    }

    const ipv4Match = lower.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (ipv4Match) {
        return isPrivateIpv4Tuple(
            Number(ipv4Match[1]),
            Number(ipv4Match[2]),
            Number(ipv4Match[3]),
            Number(ipv4Match[4])
        );
    }

    // Block private, link-local, multicast, and IPv4-mapped IPv6 ranges
    if (lower.includes(':')) {
        const v4MappedDotted = lower.match(/^(?:0*:)*ffff:(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
        if (v4MappedDotted) {
            return isPrivateIpv4Tuple(
                Number(v4MappedDotted[1]),
                Number(v4MappedDotted[2]),
                Number(v4MappedDotted[3]),
                Number(v4MappedDotted[4])
            );
        }
        const v4MappedHex = lower.match(/^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
        if (v4MappedHex) {
            const hi = parseInt(v4MappedHex[1], 16);
            const lo = parseInt(v4MappedHex[2], 16);
            return isPrivateIpv4Tuple((hi >> 8) & 0xff, hi & 0xff, (lo >> 8) & 0xff, lo & 0xff);
        }
        const firstHextet = lower.split(':')[0] || '0';
        const firstNum = parseInt(firstHextet, 16);
        if (!Number.isNaN(firstNum)) {
            if ((firstNum & 0xfe00) === 0xfc00) { // fc00::/7 ULA
                return true;
            }
            if ((firstNum & 0xffc0) === 0xfe80) { // fe80::/10 link-local
                return true;
            }
            if ((firstNum & 0xff00) === 0xff00) { // ff00::/8 multicast
                return true;
            }
        }
        if (/^[0:]+1?$/.test(lower)) {
            return true;
        }
    }

    return false;
}

function isValidExternalUrl(urlStr, autoPrefixHttps = false) {
    if (typeof urlStr !== 'string') {
        return '';
    }
    if (/[\x00-\x1f\x7f]/.test(urlStr)) {
        return '';
    }
    let cleaned = urlStr.trim();
    if (!cleaned) {
        return '';
    }
    if (autoPrefixHttps && !/^https?:\/\//i.test(cleaned) && /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(cleaned)) {
        cleaned = `https://${cleaned}`;
    }
    if (cleaned.length > 512) {
        return '';
    }
    try {
        const parsed = new URL(cleaned);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            return '';
        }
        if (parsed.username || parsed.password) {
            return '';
        }
        if (isPrivateHost(parsed.hostname)) {
            return '';
        }
        return parsed.toString();
    } catch (err) {
        return '';
    }
}

function parseSmartTime(val) {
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

function sanitizeImageField(rawVal) {
    const img = cleanString(rawVal, 512);
    if (!img) {
        return '';
    }
    if (/^https?:/i.test(img)) {
        return isValidExternalUrl(img, false);
    }
    if (img.includes(':') && !img.toLowerCase().startsWith('mp:')) {
        return '';
    }
    return img.replace(/[<>"'`\s]/g, '').slice(0, 128);
}

function sanitizeConfigPayload(raw, existingConfig = {}) {
    if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
        return {};
    }

    const sanitized = {};

    if (raw.status !== undefined) {
        const st = String(raw.status).toLowerCase().trim();
        sanitized.status = ALLOWED_STATUSES.includes(st) ? st : (existingConfig.status || 'online');
    }

    if (raw.device !== undefined) {
        const dev = String(raw.device).toLowerCase().trim();
        if (ALLOWED_DEVICES.includes(dev)) {
            sanitized.device = normalizeDeviceName(dev);
        } else {
            sanitized.device = normalizeDeviceName(existingConfig.device || 'desktop');
        }
    }

    if (raw.customStatusText !== undefined) {
        sanitized.customStatusText = cleanString(raw.customStatusText, 128);
    }

    if (raw.customStatusEmoji !== undefined) {
        sanitized.customStatusEmoji = cleanString(raw.customStatusEmoji, 64);
    }

    if (raw.rpcEnabled !== undefined) {
        sanitized.rpcEnabled = Boolean(raw.rpcEnabled);
    }

    if (raw.activityType !== undefined) {
        const actType = String(raw.activityType).trim();
        sanitized.activityType = ALLOWED_ACTIVITY_TYPES.includes(actType) ? actType : '0';
    }

    if (raw.appId !== undefined) {
        const candidateAppId = String(raw.appId).trim();
        if (SNOWFLAKE_REGEX.test(candidateAppId)) {
            sanitized.appId = candidateAppId;
        } else {
            sanitized.appId = config.clientId;
        }
    }

    if (raw.name !== undefined) {
        sanitized.name = cleanString(raw.name, 128);
    }

    if (raw.details !== undefined) {
        sanitized.details = cleanString(raw.details, 128);
    }

    if (raw.state !== undefined) {
        sanitized.state = cleanString(raw.state, 128);
    }

    if (raw.timeOffsetRaw !== undefined) {
        sanitized.timeOffsetRaw = cleanString(String(raw.timeOffsetRaw), 32) || '0';
    }

    if (raw.startTimestamp !== undefined && raw.startTimestamp !== null) {
        const ts = Number(raw.startTimestamp);
        if (Number.isFinite(ts) && ts > 0) {
            sanitized.startTimestamp = Math.min(Date.now() + 60000, Math.floor(ts));
        } else {
            sanitized.startTimestamp = Date.now();
        }
    }

    if (raw.largeImage !== undefined) {
        sanitized.largeImage = sanitizeImageField(raw.largeImage);
    }

    if (raw.smallImage !== undefined) {
        sanitized.smallImage = sanitizeImageField(raw.smallImage);
    }

    if (raw.largeText !== undefined) {
        sanitized.largeText = cleanString(raw.largeText, 128);
    }

    if (raw.smallText !== undefined) {
        sanitized.smallText = cleanString(raw.smallText, 128);
    }

    if (raw.btn1Label !== undefined) {
        sanitized.btn1Label = cleanString(raw.btn1Label, 32);
    }

    if (raw.btn1Url !== undefined) {
        sanitized.btn1Url = isValidExternalUrl(raw.btn1Url, true);
    }

    if (raw.btn2Label !== undefined) {
        sanitized.btn2Label = cleanString(raw.btn2Label, 32);
    }

    if (raw.btn2Url !== undefined) {
        sanitized.btn2Url = isValidExternalUrl(raw.btn2Url, true);
    }

    if (raw.partySize !== undefined) {
        const ps = parseInt(raw.partySize, 10);
        sanitized.partySize = (Number.isFinite(ps) && ps > 0) ? String(Math.min(ps, 9999)) : '';
    }

    if (raw.partyMax !== undefined) {
        const pm = parseInt(raw.partyMax, 10);
        sanitized.partyMax = (Number.isFinite(pm) && pm > 0) ? String(Math.min(pm, 9999)) : '';
    }

    if (raw.isSpotify !== undefined) {
        sanitized.isSpotify = Boolean(raw.isSpotify);
    }

    if (raw.spotifyTrack !== undefined) {
        sanitized.spotifyTrack = cleanString(raw.spotifyTrack, 128);
    }

    if (raw.spotifyArtist !== undefined) {
        sanitized.spotifyArtist = cleanString(raw.spotifyArtist, 128);
    }

    if (raw.spotifyAlbum !== undefined) {
        sanitized.spotifyAlbum = cleanString(raw.spotifyAlbum, 128);
    }

    if (raw.spotifyImage !== undefined) {
        sanitized.spotifyImage = isValidExternalUrl(raw.spotifyImage, false);
    }

    if (raw.spotifyCurrentInput !== undefined) {
        sanitized.spotifyCurrentInput = cleanString(String(raw.spotifyCurrentInput), 32) || '0:00';
    }

    if (raw.spotifyDurationInput !== undefined) {
        sanitized.spotifyDurationInput = cleanString(String(raw.spotifyDurationInput), 32) || '0:00';
    }

    if (raw.spotifyLoop !== undefined) {
        sanitized.spotifyLoop = Boolean(raw.spotifyLoop);
    }

    if (raw.resolvedIcon !== undefined) {
        sanitized.resolvedIcon = raw.resolvedIcon ? isValidExternalUrl(String(raw.resolvedIcon), false) || null : null;
    }

    if (raw.savedElapsedMs !== undefined) {
        const elapsed = Number(raw.savedElapsedMs);
        sanitized.savedElapsedMs = (Number.isFinite(elapsed) && elapsed >= 0) ? Math.floor(elapsed) : 0;
    }

    const isSpotifyMode = sanitized.isSpotify !== undefined ? sanitized.isSpotify : Boolean(existingConfig.isSpotify);
    if (isSpotifyMode) {
        const curInput = sanitized.spotifyCurrentInput !== undefined ? sanitized.spotifyCurrentInput : (existingConfig.spotifyCurrentInput || '0:00');
        const durInput = sanitized.spotifyDurationInput !== undefined ? sanitized.spotifyDurationInput : (existingConfig.spotifyDurationInput || '0:00');
        const curMs = parseSpotifyTime(curInput);
        const durMs = parseSpotifyTime(durInput);

        let spStart = Number(raw.spotifyStartTimestamp);
        if (!Number.isFinite(spStart) || spStart <= 0) {
            spStart = Date.now() - curMs;
        }
        sanitized.spotifyStartTimestamp = Math.floor(spStart);

        if (durMs > 0) {
            sanitized.spotifyEndTimestamp = sanitized.spotifyStartTimestamp + durMs;
        } else {
            sanitized.spotifyEndTimestamp = null;
        }
    }

    return sanitized;
}

// Session auth and route guards
function isSecureRequest(req) {
    if (req && req.secure) {
        return true;
    }
    return typeof config.redirectUri === 'string' && config.redirectUri.trim().toLowerCase().startsWith('https://');
}

function getCookieOptions(req, maxAge) {
    const opts = {
        signed: true,
        httpOnly: true,
        sameSite: 'lax',
        secure: isSecureRequest(req),
        path: '/'
    };
    if (typeof maxAge === 'number') {
        opts.maxAge = maxAge;
    }
    return opts;
}

function getClearCookieOptions(req) {
    return {
        httpOnly: true,
        sameSite: 'lax',
        secure: isSecureRequest(req),
        path: '/'
    };
}

function getAuthenticatedSession(req) {
    const rawCookie = req.signedCookies ? req.signedCookies.userId : null;
    if (!rawCookie || typeof rawCookie !== 'string') {
        return null;
    }
    const dotIdx = rawCookie.indexOf('.');
    if (dotIdx <= 0) {
        return null;
    }
    const userId = rawCookie.slice(0, dotIdx);
    const sid = rawCookie.slice(dotIdx + 1);
    if (!SNOWFLAKE_REGEX.test(userId) || !/^[a-f0-9]{48}$/.test(sid)) {
        return null;
    }
    const tokenData = tokensStore.get(userId);
    if (!tokenData || !tokenData.access_token) {
        return null;
    }
    const sessions = Array.isArray(tokenData.sessions) ? tokenData.sessions : [];
    const matched = sessions.some((activeSid) => {
        if (typeof activeSid !== 'string' || activeSid.length !== sid.length) {
            return false;
        }
        return crypto.timingSafeEqual(Buffer.from(activeSid), Buffer.from(sid));
    });
    if (!matched) {
        return null;
    }
    return { userId, sid };
}

function getAuthenticatedUserId(req) {
    const session = getAuthenticatedSession(req);
    return session ? session.userId : null;
}

function requireAuth(req, res, next) {
    const userId = getAuthenticatedUserId(req);
    if (!userId) {
        if (req.signedCookies && req.signedCookies.userId) {
            res.clearCookie('userId', getClearCookieOptions(req));
        }
        return res.status(401).json({ error: 'Unauthorized' });
    }
    req.userId = userId;
    next();
}

app.get('/', (req, res, next) => {
    const userId = getAuthenticatedUserId(req);
    if (userId) {
        return res.redirect('/dashboard.html');
    }
    next();
});

app.get('/dashboard.html', (req, res, next) => {
    const userId = getAuthenticatedUserId(req);
    if (!userId) {
        if (req.signedCookies && req.signedCookies.userId) {
            res.clearCookie('userId', getClearCookieOptions(req));
        }
        return res.redirect('/');
    }
    next();
});

app.use(express.static(path.join(__dirname, 'public')));

function getProfileFieldDefaults() {
    return {
        rpcEnabled: true,
        device: 'desktop',
        appId: config.clientId,
        activityType: '0',
        name: '',
        details: '',
        state: '',
        customStatusText: '',
        customStatusEmoji: '',
        status: 'online',
        isSpotify: false,
        largeImage: '',
        smallImage: '',
        largeText: '',
        smallText: '',
        btn1Label: '',
        btn1Url: '',
        btn2Label: '',
        btn2Url: '',
        partySize: '',
        partyMax: '',
        spotifyTrack: '',
        spotifyArtist: '',
        spotifyAlbum: '',
        spotifyImage: '',
        spotifyCurrentInput: '0:00',
        spotifyDurationInput: '0:00',
        spotifyStartTimestamp: null,
        spotifyEndTimestamp: null,
        spotifyLoop: false,
        timeOffsetRaw: '0',
        resolvedIcon: null
    };
}

function getOrInitConfig(userId) {
    let cfg = configsStore.get(userId);

    if (!cfg) {
        cfg = Object.assign(
            {
                serviceEnabled: true,
                startTimestamp: Date.now(),
                profiles: [],
                rotatorActive: false,
                rotatorLoopQueue: false,
                rotatorQueue: [],
                rotatorIndex: 0,
                rotatorLastSwitch: 0,
                sleepData: {
                    active: false,
                    uptime: 0,
                    downtime: 0,
                    loop: false,
                    state: 'ON',
                    lastSwitch: Date.now()
                },
                loopToggle: false
            },
            getProfileFieldDefaults()
        );
        configsStore.set(userId, cfg);
    } else if (cfg.device === 'console') {
        cfg.device = 'playstation';
    }

    return cfg;
}

// OAuth2 token refresh
async function refreshUserToken(userId) {
    if (tokenRefreshLocks.has(userId)) {
        return tokenRefreshLocks.get(userId);
    }

    const refreshPromise = (async () => {
        const tokenData = tokensStore.get(userId);
        if (!tokenData || !tokenData.refresh_token) {
            return false;
        }

        const userName = tokenData.username || userId;
        try {
            console.log(`[Token Refresh] Attempting to refresh OAuth2 token for ${userName} (${userId})...`);
            const response = await apiClient.post(
                'https://discord.com/api/oauth2/token',
                new URLSearchParams({
                    client_id: config.clientId,
                    client_secret: config.clientSecret,
                    grant_type: 'refresh_token',
                    refresh_token: tokenData.refresh_token
                }).toString(),
                {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    }
                }
            );

            if (response.data && response.data.access_token) {
                const updatedTokenData = {
                    access_token: response.data.access_token,
                    refresh_token: response.data.refresh_token || tokenData.refresh_token,
                    username: tokenData.username,
                    avatar: tokenData.avatar,
                    sessions: Array.isArray(tokenData.sessions) ? tokenData.sessions : [],
                    expires_at: Date.now() + ((Number(response.data.expires_in) || 604800) * 1000),
                    last_refresh_at: Date.now(),
                    last_refresh_attempt_at: Date.now(),
                    refresh_permanent_fail: false
                };
                tokensStore.set(userId, updatedTokenData);
                console.log(`[Token Refresh] Successfully refreshed OAuth2 token for ${userName}.`);
                return true;
            }
            return false;
        } catch (err) {
            const status = err.response ? err.response.status : null;
            const errCode = err.response?.data?.error;
            const isPermanent = status === 400 || status === 401 || status === 403 || errCode === 'invalid_grant';
            const latest = tokensStore.get(userId);
            if (latest) {
                latest.last_refresh_attempt_at = Date.now();
                latest.refresh_permanent_fail = isPermanent;
                tokensStore.set(userId, latest);
            }
            console.error(`[Token Refresh Error] Failed to refresh token for ${userName} (HTTP ${status || 'Network'}):`, err.message);
            return false;
        } finally {
            tokenRefreshLocks.delete(userId);
        }
    })();

    tokenRefreshLocks.set(userId, refreshPromise);
    return refreshPromise;
}

// External asset proxy
async function getExternalAsset(token, imageUrl, userId = null, hasRetried = false) {
    if (!imageUrl || typeof imageUrl !== 'string') {
        return '';
    }
    if (!/^https?:/i.test(imageUrl)) {
        return imageUrl;
    }

    const validUrl = isValidExternalUrl(imageUrl, false);
    if (!validUrl) {
        console.warn(`[Asset Warning] Blocked invalid or private external asset URL: ${imageUrl}`);
        return '';
    }

    const cacheKey = `${userId || 'shared'}_${validUrl}`;
    const cachedAsset = getAssetCache(cacheKey);
    if (cachedAsset !== undefined) {
        return cachedAsset;
    }

    try {
        const response = await apiClient.post(
            `https://discord.com/api/v10/applications/${config.clientId}/external-assets`,
            {
                urls: [validUrl]
            },
            {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        if (response.data && response.data[0] && response.data[0].external_asset_path) {
            let proxiedUrl = response.data[0].external_asset_path;
            if (proxiedUrl.startsWith('external/')) {
                proxiedUrl = 'mp:' + proxiedUrl;
            }
            setAssetCache(cacheKey, proxiedUrl);
            return proxiedUrl;
        }
        return validUrl;
    } catch (e) {
        if (e.response && e.response.status === 401 && userId && !hasRetried) {
            const refreshed = await refreshUserToken(userId);
            if (refreshed) {
                const newTokenData = tokensStore.get(userId);
                if (newTokenData && newTokenData.access_token) {
                    return getExternalAsset(newTokenData.access_token, validUrl, userId, true);
                }
            }
        }
        console.error(`[Asset Error] Failed to proxy external asset: ${validUrl}`, e.message);
        return validUrl;
    }
}

// Discord Gateway WebSocket manager
function cleanupGateway(userId, reconnect = false, delayMs = null) {
    const gateway = activeGateways.get(userId);

    if (gateway) {
        gateway.destroyed = true;
        gateway.ready = false;
        gateway.connecting = false;

        if (gateway.heartbeatInterval) {
            clearInterval(gateway.heartbeatInterval);
            gateway.heartbeatInterval = null;
        }

        if (gateway.reconnectTimeout) {
            clearTimeout(gateway.reconnectTimeout);
            gateway.reconnectTimeout = null;
        }

        if (gateway.ws) {
            gateway.ws.removeAllListeners();
            gateway.ws.on('error', () => {});
            try {
                if (gateway.ws.readyState === WebSocket.OPEN) {
                    gateway.ws.close(1000);
                } else if (gateway.ws.readyState === WebSocket.CONNECTING) {
                    gateway.ws.terminate();
                }
            } catch (e) {
                console.error(`[Gateway Warning] Failed to cleanly close socket for user ${userId}:`, e.message);
            }
            gateway.ws = null;
        }
    }

    if (reconnect) {
        let safeDelay;
        if (typeof delayMs === 'number' && Number.isFinite(delayMs)) {
            safeDelay = Math.max(200, delayMs);
        } else {
            const attempts = gatewayReconnectAttempts.get(userId) || 0;
            safeDelay = Math.min(60000, 5000 * Math.pow(2, Math.min(attempts, 4)));
            gatewayReconnectAttempts.set(userId, attempts + 1);
        }
        console.log(`[Gateway] Queuing reconnect for user ${userId} in ${safeDelay}ms...`);
        const newTimeout = setTimeout(() => {
            connectUserGateway(userId);
        }, safeDelay);
        newTimeout.unref();

        activeGateways.set(userId, {
            ws: null,
            heartbeatInterval: null,
            reconnectTimeout: newTimeout,
            destroyed: false,
            connecting: false,
            ready: false,
            lastDevice: null,
            lastSeq: null,
            heartbeatAcked: true
        });
    } else {
        gatewayReconnectAttempts.delete(userId);
        if (gateway) {
            console.log(`[Gateway] Session terminated entirely for user ${userId}.`);
            activeGateways.delete(userId);
        }
    }
}

async function connectUserGateway(userId) {
    const tokenData = tokensStore.get(userId);
    const userConfig = getOrInitConfig(userId);

    if (!tokenData || !tokenData.access_token || userConfig.serviceEnabled === false) {
        cleanupGateway(userId, false);
        return;
    }

    let entry = activeGateways.get(userId);
    if (!entry) {
        entry = {
            ws: null,
            heartbeatInterval: null,
            reconnectTimeout: null,
            destroyed: false,
            connecting: false,
            ready: false,
            lastDevice: null,
            lastSeq: null,
            heartbeatAcked: true
        };
        activeGateways.set(userId, entry);
    }

    if (entry.connecting) {
        return;
    }

    if (entry.ws && entry.ws.readyState === WebSocket.OPEN) {
        if (entry.ready) {
            updateUserPresence(userId);
        }
        return;
    }

    if (entry.reconnectTimeout) {
        clearTimeout(entry.reconnectTimeout);
        entry.reconnectTimeout = null;
    }

    entry.connecting = true;
    entry.destroyed = false;
    entry.ready = false;
    entry.lastSeq = null;
    entry.heartbeatAcked = true;

    const userName = tokenData.username || userId;
    console.log(`[Gateway] Initiating WebSocket connection for user: ${userName} (${userId})`);

    let ws;
    try {
        ws = new WebSocket('wss://gateway.discord.gg/?v=10&encoding=json');
    } catch (err) {
        console.error(`[Gateway Error] WebSocket creation failed for ${userName}:`, err.message);
        entry.connecting = false;
        cleanupGateway(userId, true);
        return;
    }

    entry.ws = ws;

    ws.on('open', () => {
        console.log(`[Gateway] WebSocket successfully OPENED for user: ${userName}`);
    });

    ws.on('message', async (data) => {
        if (entry.destroyed) {
            return;
        }

        let payload;
        try {
            payload = JSON.parse(data);
        } catch (e) {
            console.error(`[Gateway Error] Failed to parse message for ${userName}:`, e.message);
            return;
        }

        const { t, op, d, s } = payload;
        if (s !== null && s !== undefined) {
            entry.lastSeq = s;
        }

        if (op === 11) {
            entry.heartbeatAcked = true;
            return;
        }

        if (op === 7) {
            console.log(`[Gateway] Opcode 7 (Reconnect requested by Discord) for ${userName}. Reconnecting...`);
            cleanupGateway(userId, true);
            return;
        }

        if (op === 9) {
            console.log(`[Gateway Error] Opcode 9 (Invalid Session) received for ${userName}. Forcing reconnect...`);
            cleanupGateway(userId, true);
            return;
        }

        if (op === 10) {
            console.log(`[Gateway] Opcode 10 (Hello) received for ${userName}. Starting heartbeat.`);
            const interval = (d && Number(d.heartbeat_interval) > 0) ? Number(d.heartbeat_interval) : 41250;

            if (entry.heartbeatInterval) {
                clearInterval(entry.heartbeatInterval);
            }

            entry.heartbeatAcked = true;
            entry.heartbeatInterval = setInterval(() => {
                if (ws.readyState === WebSocket.OPEN) {
                    if (!entry.heartbeatAcked) {
                        console.warn(`[Gateway Warning] Missed heartbeat ACK (zombie connection) for ${userName}. Reconnecting...`);
                        cleanupGateway(userId, true);
                        return;
                    }
                    entry.heartbeatAcked = false;
                    try {
                        ws.send(JSON.stringify({ op: 1, d: entry.lastSeq }));
                    } catch (e) {
                        console.error(`[Gateway Error] Heartbeat send failed for ${userName}:`, e.message);
                    }
                }
            }, interval);
            entry.heartbeatInterval.unref();

            const latestTokenData = tokensStore.get(userId) || tokenData;
            const currentConfig = getOrInitConfig(userId);
            const activeDevice = normalizeDeviceName(currentConfig.device);
            const deviceProps = getDeviceIdentityProps(activeDevice);
            entry.lastDevice = activeDevice;

            // Social SDK Bearer tokens must omit 'presence' in op: 2 Identify or Discord closes with 4000; push presence on READY via op: 3.
            const identifyPayload = {
                op: 2,
                d: {
                    token: `Bearer ${latestTokenData.access_token}`,
                    capabilities: 253,
                    properties: {
                        os: deviceProps.os,
                        browser: deviceProps.browser,
                        device: deviceProps.device
                    }
                }
            };

            try {
                console.log(`[Gateway] Sending Identify Payload for ${userName} (Device: ${activeDevice} -> ${deviceProps.browser})...`);
                ws.send(JSON.stringify(identifyPayload));
            } catch (e) {
                console.error(`[Gateway Error] Failed to send identify payload for ${userName}:`, e.message);
            }
        }

        if (t === 'READY') {
            entry.connecting = false;
            entry.ready = true;
            gatewayReconnectAttempts.set(userId, 0);
            console.log(`[Gateway] Event: READY for ${userName}. Account connected successfully!`);
            if (entry.reconnectTimeout) {
                clearTimeout(entry.reconnectTimeout);
                entry.reconnectTimeout = null;
            }
            updateUserPresence(userId);
        }
    });

    ws.on('close', async (code) => {
        entry.connecting = false;
        entry.ready = false;
        if (entry.destroyed) {
            return;
        }

        if (entry.heartbeatInterval) {
            clearInterval(entry.heartbeatInterval);
            entry.heartbeatInterval = null;
        }

        console.log(`[Gateway] WebSocket CLOSED for ${userName} with code: ${code}`);

        if (code === 4004) {
            const currentTokenData = tokensStore.get(userId);
            const recentlyRefreshed = currentTokenData && currentTokenData.last_refresh_at && (Date.now() - currentTokenData.last_refresh_at < 60000);

            if (currentTokenData && currentTokenData.refresh_token && !recentlyRefreshed) {
                console.warn(`[Gateway Warning] Code 4004 received for ${userName}. Attempting automatic OAuth2 token refresh...`);
                const refreshed = await refreshUserToken(userId);
                if (entry.destroyed || getOrInitConfig(userId).serviceEnabled === false) {
                    cleanupGateway(userId, false);
                    return;
                }
                if (refreshed) {
                    cleanupGateway(userId, true);
                    return;
                }
                const afterFailToken = tokensStore.get(userId);
                if (afterFailToken && !afterFailToken.refresh_permanent_fail) {
                    console.warn(`[Gateway Warning] Token refresh failed transiently for ${userName}; retrying with backoff.`);
                    cleanupGateway(userId, true);
                    return;
                }
            }

            console.error(`[Gateway Fatal] Token Revoked (4004) for ${userName}. Logging user out automatically.`);
            cleanupGateway(userId, false);
            tokensStore.delete(userId);
            const cfg = getOrInitConfig(userId);
            cfg.serviceEnabled = false;
            configsStore.set(userId, cfg);
            return;
        }

        const latestConfig = getOrInitConfig(userId);
        if (latestConfig.serviceEnabled !== false && code !== 1000) {
            cleanupGateway(userId, true);
        } else {
            cleanupGateway(userId, false);
        }
    });

    ws.on('error', (err) => {
        entry.connecting = false;
        console.error(`[Gateway Error] WebSocket error for ${userName}:`, err.message);
    });
}

function parseCustomStatusEmoji(emojiInput) {
    if (!emojiInput || typeof emojiInput !== 'string') {
        return null;
    }
    const trimmed = emojiInput.trim();
    if (!trimmed) {
        return null;
    }
    const customMatch = trimmed.match(/^<(a?):([a-zA-Z0-9_]{2,32}):(\d{17,20})>$/);
    if (customMatch) {
        return {
            animated: customMatch[1] === 'a',
            name: customMatch[2],
            id: customMatch[3]
        };
    }
    return {
        name: trimmed,
        id: null
    };
}

async function updateUserPresence(userId) {
    try {
        const gateway = activeGateways.get(userId);
        const tokenData = tokensStore.get(userId);
        const myConfig = getOrInitConfig(userId);
        const userName = tokenData?.username || userId;

        if (!gateway || !gateway.ws || gateway.ws.readyState !== WebSocket.OPEN || !gateway.ready) {
            return;
        }

        if (myConfig.serviceEnabled === false) {
            cleanupGateway(userId, false);
            return;
        }

        const desiredDevice = normalizeDeviceName(myConfig.device);
        const desiredStatus = ALLOWED_STATUSES.includes(myConfig.status) ? myConfig.status : 'online';

        if (gateway.lastDevice && gateway.lastDevice !== desiredDevice) {
            console.log(`[Gateway] Device changed (${gateway.lastDevice} -> ${desiredDevice}) for ${userName}. Re-identifying session...`);
            cleanupGateway(userId, true, 250);
            return;
        }

        console.log(`[Presence] Pushing new Rich Presence data to Discord for ${userName}...`);

        const activities = [];
        const deviceProps = getDeviceIdentityProps(desiredDevice);

        // Custom status (type 4)
        if (myConfig.customStatusText || myConfig.customStatusEmoji) {
            const customStatus = {
                type: 4,
                name: 'Custom Status'
            };
            if (myConfig.customStatusText && myConfig.customStatusText.trim() !== '') {
                customStatus.state = myConfig.customStatusText.trim();
            }
            const parsedEmoji = parseCustomStatusEmoji(myConfig.customStatusEmoji);
            if (parsedEmoji) {
                customStatus.emoji = parsedEmoji;
            }
            activities.push(customStatus);
        }

        // Primary activity (game, stream, or Spotify)
        if (myConfig.rpcEnabled !== false) {
            let rpcActivity = {};

            if (myConfig.isSpotify) {
                rpcActivity = {
                    name: 'Spotify',
                    type: 2,
                    application_id: config.clientId
                };

                let trackName = (myConfig.spotifyTrack && myConfig.spotifyTrack.trim() !== '') ? myConfig.spotifyTrack.trim() : 'Track Name';
                if (myConfig.loopToggle) {
                    trackName += '\u200B';
                }
                rpcActivity.details = trackName;

                if (myConfig.spotifyArtist && myConfig.spotifyArtist.trim() !== '') {
                    rpcActivity.state = myConfig.spotifyArtist.trim();
                }

                if (myConfig.spotifyStartTimestamp) {
                    rpcActivity.timestamps = {
                        start: Number(myConfig.spotifyStartTimestamp)
                    };
                    if (myConfig.spotifyEndTimestamp) {
                        rpcActivity.timestamps.end = Number(myConfig.spotifyEndTimestamp);
                    } else if (myConfig.spotifyDurationInput) {
                        const calcDurMs = parseSpotifyTime(myConfig.spotifyDurationInput);
                        if (calcDurMs > 0) {
                            rpcActivity.timestamps.end = Number(myConfig.spotifyStartTimestamp) + calcDurMs;
                        }
                    }
                }

                rpcActivity.party = {
                    id: `spotify_${userId}_${myConfig.spotifyStartTimestamp || Date.now()}`
                };

                if (myConfig.spotifyImage && tokenData?.access_token) {
                    const proxiedImg = await getExternalAsset(tokenData.access_token, myConfig.spotifyImage, userId);
                    if (proxiedImg) {
                        rpcActivity.assets = {
                            large_image: proxiedImg
                        };
                    }
                    if (myConfig.spotifyAlbum && myConfig.spotifyAlbum.trim() !== '') {
                        if (!rpcActivity.assets) {
                            rpcActivity.assets = {};
                        }
                        rpcActivity.assets.large_text = myConfig.spotifyAlbum.trim();
                    }
                } else if (myConfig.spotifyAlbum && myConfig.spotifyAlbum.trim() !== '') {
                    rpcActivity.assets = {
                        large_text: myConfig.spotifyAlbum.trim()
                    };
                }

                console.log(`[Presence Details] ${userName} -> Spotify: [${rpcActivity.details}]`);
            } else {
                let gameName = (myConfig.name && myConfig.name.trim() !== '') ? myConfig.name.trim() : 'Unknown Game';
                if (myConfig.loopToggle) {
                    gameName += '\u200B';
                }

                const validAppId = (myConfig.appId && SNOWFLAKE_REGEX.test(String(myConfig.appId))) ? String(myConfig.appId) : config.clientId;

                rpcActivity = {
                    name: gameName,
                    type: Number(myConfig.activityType) || 0,
                    application_id: validAppId
                };

                if (deviceProps.platform) {
                    rpcActivity.platform = deviceProps.platform;
                }

                if (myConfig.details && myConfig.details.trim() !== '') {
                    rpcActivity.details = myConfig.details.trim();
                }
                if (myConfig.state && myConfig.state.trim() !== '') {
                    rpcActivity.state = myConfig.state.trim();
                }
                if (rpcActivity.type === 1) {
                    rpcActivity.url = 'https://twitch.tv/discord';
                }

                if (myConfig.startTimestamp) {
                    rpcActivity.timestamps = {
                        start: Number(myConfig.startTimestamp)
                    };
                }

                if (myConfig.partySize && myConfig.partyMax) {
                    const pSize = Math.max(1, parseInt(myConfig.partySize, 10) || 1);
                    const pMax = Math.max(pSize, parseInt(myConfig.partyMax, 10) || pSize);
                    rpcActivity.party = {
                        id: `party_${userId}_${Date.now()}`,
                        size: [pSize, pMax]
                    };
                }

                if (myConfig.resolvedIcon || myConfig.largeImage || myConfig.smallImage || myConfig.largeText || myConfig.smallText) {
                    rpcActivity.assets = {};
                    const promises = [];
                    const primaryImage = myConfig.largeImage || myConfig.resolvedIcon;

                    if (primaryImage && tokenData?.access_token) {
                        promises.push(
                            getExternalAsset(tokenData.access_token, primaryImage, userId).then((url) => {
                                if (url) {
                                    rpcActivity.assets.large_image = url;
                                }
                                if (myConfig.largeText && myConfig.largeText.trim() !== '') {
                                    rpcActivity.assets.large_text = myConfig.largeText.trim();
                                }
                            })
                        );
                    } else if (myConfig.largeText && myConfig.largeText.trim() !== '') {
                        rpcActivity.assets.large_text = myConfig.largeText.trim();
                    }

                    if (myConfig.smallImage && tokenData?.access_token) {
                        promises.push(
                            getExternalAsset(tokenData.access_token, myConfig.smallImage, userId).then((url) => {
                                if (url) {
                                    rpcActivity.assets.small_image = url;
                                }
                                if (myConfig.smallText && myConfig.smallText.trim() !== '') {
                                    rpcActivity.assets.small_text = myConfig.smallText.trim();
                                }
                            })
                        );
                    } else if (myConfig.smallText && myConfig.smallText.trim() !== '') {
                        rpcActivity.assets.small_text = myConfig.smallText.trim();
                    }

                    await Promise.allSettled(promises);

                    if (Object.keys(rpcActivity.assets).length === 0) {
                        delete rpcActivity.assets;
                    }
                }

                const buttonsArray = [];
                const btn1ValidUrl = isValidExternalUrl(myConfig.btn1Url, true);
                const btn2ValidUrl = isValidExternalUrl(myConfig.btn2Url, true);

                if (myConfig.btn1Label && myConfig.btn1Label.trim() !== '' && btn1ValidUrl) {
                    buttonsArray.push({
                        label: myConfig.btn1Label.trim().slice(0, 32),
                        url: btn1ValidUrl
                    });
                }
                if (myConfig.btn2Label && myConfig.btn2Label.trim() !== '' && btn2ValidUrl) {
                    buttonsArray.push({
                        label: myConfig.btn2Label.trim().slice(0, 32),
                        url: btn2ValidUrl
                    });
                }
                if (buttonsArray.length > 0) {
                    rpcActivity.buttons = buttonsArray.map((b) => b.label);
                    rpcActivity.metadata = {
                        button_urls: buttonsArray.map((b) => b.url)
                    };
                }

                console.log(`[Presence Details] ${userName} -> Standard Game: [${rpcActivity.name}]`);
            }
            activities.push(rpcActivity);
        }

        const presenceUpdate = {
            op: 3,
            d: {
                since: null,
                activities: activities,
                status: desiredStatus,
                afk: false
            }
        };

        try {
            gateway.ws.send(JSON.stringify(presenceUpdate));
            console.log(`[Presence Success] Data successfully pushed for ${userName} (Status: ${desiredStatus}, Device: ${desiredDevice}).`);
        } catch (e) {
            console.error(`[Presence Error] Failed to send WebSocket payload for ${userName}:`, e.message);
        }
    } catch (err) {
        console.error(`[Presence Fatal] Unexpected error building presence for user ${userId}:`, err.message);
    }
}

function startAllGateways() {
    const tokens = tokensStore.get();
    for (const userId of Object.keys(tokens)) {
        const userConfig = getOrInitConfig(userId);
        if (userConfig.serviceEnabled !== false) {
            connectUserGateway(userId);
        }
    }
}

function applyProfileToUserConfig(configUser, targetProfile, now) {
    const temp = {
        serviceEnabled: configUser.serviceEnabled,
        profiles: configUser.profiles,
        rotatorActive: configUser.rotatorActive,
        rotatorLoopQueue: configUser.rotatorLoopQueue,
        rotatorQueue: configUser.rotatorQueue,
        rotatorIndex: configUser.rotatorIndex,
        rotatorLastSwitch: now,
        sleepData: configUser.sleepData,
        loopToggle: !(configUser.loopToggle || false)
    };

    const sanitizedProfileData = sanitizeConfigPayload(targetProfile.configData || {}, {});
    Object.assign(configUser, getProfileFieldDefaults(), sanitizedProfileData, temp);

    if (configUser.isSpotify) {
        const curMs = parseSpotifyTime(targetProfile.configData?.spotifyCurrentInput || '0:00');
        const durMs = parseSpotifyTime(targetProfile.configData?.spotifyDurationInput || '0:00');
        configUser.spotifyStartTimestamp = now - curMs;
        if (durMs > 0) {
            configUser.spotifyEndTimestamp = configUser.spotifyStartTimestamp + durMs;
        } else {
            configUser.spotifyEndTimestamp = null;
        }
    } else {
        const ms = Number(targetProfile.configData?.savedElapsedMs) || 0;
        configUser.startTimestamp = now - Math.max(0, ms);
    }
}

// OAuth2 routes and dashboard API
const callbackLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 30,
    standardHeaders: true,
    legacyHeaders: false,
    message: 'Too many requests, please try again later.'
});

const apiLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 120,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many API requests, please slow down.' }
});

app.use('/api', apiLimiter);

app.get('/api/config', (req, res) => {
    res.json({ defaultLang: getDefaultLang() });
});

app.get('/auth/login', callbackLimiter, (req, res) => {
    if (!isOAuthConfigured()) {
        return res.status(503).send('<h2>Server OAuth2 configuration is incomplete. Please configure config.json.</h2>');
    }

    const state = crypto.randomBytes(16).toString('hex');
    res.cookie('oauthState', state, getCookieOptions(req, 10 * 60 * 1000));

    const scopes = encodeURIComponent('identify sdk.social_layer_presence');
    const oauthUrl = `https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(config.clientId)}&response_type=code&redirect_uri=${encodeURIComponent(config.redirectUri)}&scope=${scopes}&state=${state}`;
    res.redirect(oauthUrl);
});

app.post('/auth/logout', rejectCrossSiteBrowserRequest, (req, res) => {
    const session = getAuthenticatedSession(req);
    if (session) {
        const tokenData = tokensStore.get(session.userId);
        if (tokenData && Array.isArray(tokenData.sessions)) {
            tokenData.sessions = tokenData.sessions.filter((s) => s !== session.sid);
            tokensStore.set(session.userId, tokenData);
        }
        console.log(`[Web Action] User ${tokenData?.username || session.userId} explicitly logged out.`);
    }
    res.clearCookie('userId', getClearCookieOptions(req));
    res.clearCookie('oauthState', getClearCookieOptions(req));
    res.json({ success: true, redirect: '/' });
});

app.get('/callback', callbackLimiter, async (req, res) => {
    const code = req.query.code;
    const state = req.query.state;
    const oauthError = req.query.error;
    const expectedState = req.signedCookies ? req.signedCookies.oauthState : null;

    res.clearCookie('oauthState', getClearCookieOptions(req));

    if (oauthError) {
        console.warn(`[Web Auth Warning] Discord OAuth returned error: ${String(oauthError).slice(0, 64)}`);
        return res.redirect('/?error=oauth_denied');
    }

    if (!code || typeof code !== 'string') {
        if (getAuthenticatedUserId(req)) {
            return res.redirect('/dashboard.html');
        }
        return res.redirect('/');
    }

    // Require both signed oauthState cookie and matching query state
    if (
        !expectedState ||
        typeof expectedState !== 'string' ||
        !state ||
        typeof state !== 'string' ||
        expectedState.length !== state.length ||
        !crypto.timingSafeEqual(Buffer.from(expectedState), Buffer.from(state))
    ) {
        console.warn('[Web Auth Warning] OAuth2 state missing or mismatched. Rejecting callback.');
        return res.redirect('/?error=invalid_state');
    }

    if (!isOAuthConfigured()) {
        return res.status(503).send('<h2>Server OAuth2 configuration is incomplete.</h2>');
    }

    try {
        console.log('[Web Auth] Exchanging OAuth code for token...');
        const tokenResponse = await apiClient.post(
            'https://discord.com/api/oauth2/token',
            new URLSearchParams({
                client_id: config.clientId,
                client_secret: config.clientSecret,
                grant_type: 'authorization_code',
                code: code,
                redirect_uri: config.redirectUri
            }).toString(),
            {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            }
        );

        const tokenData = tokenResponse.data;
        const userResponse = await apiClient.get('https://discord.com/api/users/@me', {
            headers: {
                authorization: `Bearer ${tokenData.access_token}`
            }
        });

        const userId = String(userResponse.data?.id || '');
        if (!SNOWFLAKE_REGEX.test(userId)) {
            throw new Error('Invalid Discord user ID returned from @me');
        }
        const username = String(userResponse.data.username || 'User');
        const avatar = userResponse.data.avatar || null;

        console.log(`[Web Auth Success] User ${username} (${userId}) successfully authorized.`);

        const existingTokenRecord = tokensStore.get(userId);
        const existingSessions = Array.isArray(existingTokenRecord?.sessions)
            ? existingTokenRecord.sessions.filter((s) => typeof s === 'string' && /^[a-f0-9]{48}$/.test(s))
            : [];
        const newSid = crypto.randomBytes(24).toString('hex');
        const updatedSessions = [...existingSessions.slice(-9), newSid];

        tokensStore.set(userId, {
            access_token: tokenData.access_token,
            refresh_token: tokenData.refresh_token,
            username: username,
            avatar: avatar,
            sessions: updatedSessions,
            expires_at: Date.now() + ((Number(tokenData.expires_in) || 604800) * 1000),
            last_refresh_at: Date.now(),
            last_refresh_attempt_at: Date.now(),
            refresh_permanent_fail: false
        });

        const userConfig = getOrInitConfig(userId);
        if (userConfig.serviceEnabled === false) {
            userConfig.serviceEnabled = true;
            if (userConfig.sleepData && userConfig.sleepData.active) {
                userConfig.sleepData.state = 'ON';
                userConfig.sleepData.lastSwitch = Date.now();
            }
            configsStore.set(userId, userConfig);
        }

        connectUserGateway(userId);

        res.cookie('userId', `${userId}.${newSid}`, getCookieOptions(req, COOKIE_MAX_AGE));
        res.redirect('/dashboard.html');
    } catch (error) {
        if (error.response && error.response.status === 429) {
            console.warn('[Web Auth Warning] Rate Limit (429) hit during OAuth callback.');
            return res.status(429).send(`
                <div style="background-color:#1e1f22; height:100vh; display:flex; justify-content:center; align-items:center; color:white; font-family:sans-serif;">
                    <div style="background:#2b2d31; padding:40px; border-radius:8px; text-align:center; box-shadow: 0 4px 15px rgba(0,0,0,0.3);">
                        <h2 style="color:#f23f43; margin-bottom:10px;">🛑 Rate Limited by Discord</h2>
                        <p style="color:#b5bac1;">You are logging in too fast.<br>Please wait 1-2 minutes before trying again.</p>
                        <a href="/" style="display:inline-block; margin-top:20px; padding:10px 20px; background:#5865F2; color:white; text-decoration:none; border-radius:4px;">Back to Home</a>
                    </div>
                </div>
            `);
        }
        console.error('[Web Auth Fatal] OAuth Callback Error:', error.message);
        res.status(500).send('<h2>System Error. Please try again.</h2>');
    }
});

app.get('/api/me', requireAuth, (req, res) => {
    const userId = req.userId;
    const tokenData = tokensStore.get(userId);
    const userConfig = getOrInitConfig(userId);

    res.json({
        userId: userId,
        username: tokenData.username,
        avatar: tokenData.avatar,
        defaultAppId: config.clientId,
        defaultLang: getDefaultLang(),
        config: userConfig
    });
});

app.get('/api/search-games', requireAuth, (req, res) => {
    const query = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    if (!query || query.length < 2 || query.length > 100) {
        return res.json([]);
    }

    const lowerQuery = query.toLowerCase();
    const results = detectableGamesCache
        .filter((appItem) => appItem && typeof appItem.name === 'string' && appItem.name.toLowerCase().includes(lowerQuery))
        .slice(0, 50)
        .map((appItem) => {
            const icon = appItem.icon_hash || appItem.icon || null;
            return {
                id: appItem.id,
                name: appItem.name,
                icon: icon,
                icon_hash: icon
            };
        });
    res.json(results);
});

app.get('/api/app-info/:id', requireAuth, async (req, res) => {
    const appId = String(req.params.id || '').trim();
    if (!SNOWFLAKE_REGEX.test(appId)) {
        return res.status(400).json({ id: appId, icon: null, error: 'Invalid Application ID format.' });
    }

    try {
        const localApp = detectableGamesCache.find((appItem) => appItem.id === appId);
        const localIcon = localApp ? (localApp.icon_hash || localApp.icon || null) : null;
        if (localApp && localIcon) {
            return res.json({
                id: localApp.id,
                icon: localIcon,
                icon_hash: localIcon,
                name: localApp.name
            });
        }

        const response = await apiClient.get(`https://discord.com/api/v10/applications/${appId}/rpc`);
        const remoteIcon = response.data?.icon_hash || response.data?.icon || null;
        res.json({
            id: response.data?.id || appId,
            icon: remoteIcon,
            icon_hash: remoteIcon,
            name: response.data?.name || null
        });
    } catch (err) {
        console.error(`[App Info Error] Failed to fetch icon for App ID ${appId}:`, err.message);
        res.json({ id: appId, icon: null });
    }
});

const ROTATOR_UNLOCKED_SAVE_FIELDS = [
    'status',
    'device',
    'customStatusText',
    'customStatusEmoji',
    'rpcEnabled'
];

const SPOTIFY_LOCKED_GAME_FIELDS = [
    'activityType',
    'appId',
    'name',
    'details',
    'state',
    'timeOffsetRaw',
    'startTimestamp',
    'largeImage',
    'smallImage',
    'resolvedIcon'
];

app.post('/api/save', requireAuth, (req, res) => {
    const userId = req.userId;

    try {
        const userConfig = getOrInitConfig(userId);
        const sanitizedData = sanitizeConfigPayload(req.body, userConfig);

        sanitizedData.loopToggle = !(userConfig.loopToggle || false);

        if (userConfig.rotatorActive) {
            // While Auto-Rotator owns the active profile, only unlocked top-level presence fields may change
            for (const key of ROTATOR_UNLOCKED_SAVE_FIELDS) {
                if (sanitizedData[key] !== undefined) {
                    userConfig[key] = sanitizedData[key];
                }
            }
            userConfig.loopToggle = sanitizedData.loopToggle;
        } else {
            if (userConfig.isSpotify && sanitizedData.isSpotify) {
                for (const lockedKey of SPOTIFY_LOCKED_GAME_FIELDS) {
                    delete sanitizedData[lockedKey];
                }
            }
            if (!sanitizedData.startTimestamp) {
                sanitizedData.startTimestamp = userConfig.startTimestamp || Date.now();
            }
            Object.assign(userConfig, sanitizedData);
        }

        configsStore.set(userId, userConfig);

        updateUserPresence(userId).catch((e) => {
            console.error(`[Safe Save] Could not update presence immediately, but data is saved: ${e.message}`);
        });

        res.json({ success: true });
    } catch (e) {
        console.error('[API Save Error]', e);
        res.status(500).json({ error: 'Failed to save configuration.' });
    }
});

app.post('/api/save-profile', requireAuth, (req, res) => {
    const userId = req.userId;
    const userConfig = getOrInitConfig(userId);

    if (!Array.isArray(userConfig.profiles)) {
        userConfig.profiles = [];
    }
    if (userConfig.profiles.length >= 10) {
        return res.status(400).json({ error: 'Max 10 profiles allowed.' });
    }

    const profileName = cleanString(req.body?.name, 64) || `Profile ${userConfig.profiles.length + 1}`;
    const sanitizedConfigData = sanitizeConfigPayload(req.body?.configData || {}, {});

    const newProfile = {
        id: 'prof_' + Date.now() + Math.floor(Math.random() * 1000),
        name: profileName,
        configData: sanitizedConfigData
    };

    userConfig.profiles.push(newProfile);
    configsStore.set(userId, userConfig);
    console.log(`[Profiles] User ${userId} saved new profile: ${newProfile.name}`);
    res.json({ success: true, profile: newProfile });
});

app.post('/api/delete-profile', requireAuth, (req, res) => {
    const userId = req.userId;
    const userConfig = getOrInitConfig(userId);

    if (!Array.isArray(userConfig.profiles)) {
        return res.json({ success: true });
    }

    const targetId = cleanString(req.body?.id, 64);
    userConfig.profiles = userConfig.profiles.filter((p) => p.id !== targetId);

    if (Array.isArray(userConfig.rotatorQueue)) {
        userConfig.rotatorQueue = userConfig.rotatorQueue.filter((item) => item.profileId !== targetId);
        if (userConfig.rotatorQueue.length === 0) {
            userConfig.rotatorActive = false;
            userConfig.rotatorIndex = 0;
        }
    }

    configsStore.set(userId, userConfig);
    console.log(`[Profiles] User ${userId} deleted a profile (${targetId}).`);
    res.json({ success: true });
});

app.post('/api/save-automation', requireAuth, (req, res) => {
    const userId = req.userId;
    const userConfig = getOrInitConfig(userId);
    const { rotatorActive, rotatorLoopQueue, rotatorQueue, sleepData } = req.body || {};

    const validProfileIds = new Set((userConfig.profiles || []).map((p) => p.id));
    const filteredQueue = Array.isArray(rotatorQueue)
        ? rotatorQueue
            .filter((item) => item && typeof item.profileId === 'string' && validProfileIds.has(item.profileId))
            .slice(0, 10)
            .map((item) => ({
                profileId: item.profileId,
                delayMs: Math.max(20000, parseInt(item.delayMs, 10) || 300000)
            }))
        : [];

    if (Boolean(rotatorActive) && filteredQueue.length === 0) {
        return res.status(400).json({ error: 'At least one valid profile is required to enable Auto-Rotator.' });
    }

    let nextSleepData = null;
    if (sleepData && typeof sleepData === 'object') {
        const uptimeMs = Math.max(0, parseInt(sleepData.uptime, 10) || 0);
        const downtimeMs = Math.max(0, parseInt(sleepData.downtime, 10) || 0);
        if (Boolean(sleepData.active) && uptimeMs === 0 && downtimeMs === 0) {
            return res.status(400).json({ error: 'Uptime or Downtime duration is required to enable Smart Sleep.' });
        }
        const isActive = Boolean(sleepData.active) && (uptimeMs > 0 || downtimeMs > 0);
        const currentState = userConfig.serviceEnabled === false ? 'OFF' : 'ON';

        nextSleepData = {
            uptime: uptimeMs,
            downtime: downtimeMs,
            loop: Boolean(sleepData.loop),
            state: currentState,
            lastSwitch: Date.now(),
            active: isActive
        };
    }

    userConfig.rotatorActive = Boolean(rotatorActive);
    userConfig.rotatorLoopQueue = Boolean(rotatorLoopQueue);
    userConfig.rotatorQueue = filteredQueue;
    userConfig.rotatorIndex = 0;
    userConfig.rotatorLastSwitch = Date.now();

    if (userConfig.rotatorActive && userConfig.rotatorQueue.length > 0) {
        const firstProfile = (userConfig.profiles || []).find((p) => p.id === userConfig.rotatorQueue[0].profileId);
        if (firstProfile) {
            applyProfileToUserConfig(userConfig, firstProfile, Date.now());
        }
    }

    if (nextSleepData) {
        userConfig.sleepData = nextSleepData;
    }

    configsStore.set(userId, userConfig);
    console.log(`[Automation] User ${userId} updated Rotator and Sleep settings.`);

    if (userConfig.serviceEnabled !== false) {
        try {
            updateUserPresence(userId);
        } catch (e) {
            console.error(`[Automation Warning] Presence update deferred: ${e.message}`);
        }
    }

    res.json({ success: true, config: userConfig });
});

app.post('/api/toggle', requireAuth, (req, res) => {
    const userId = req.userId;
    const userConfig = getOrInitConfig(userId);

    if (req.body && req.body.type === 'service') {
        userConfig.serviceEnabled = Boolean(req.body.state);

        if (userConfig.sleepData && userConfig.sleepData.active) {
            userConfig.sleepData.state = userConfig.serviceEnabled ? 'ON' : 'OFF';
            userConfig.sleepData.lastSwitch = Date.now();
        }

        if (userConfig.serviceEnabled && userConfig.rotatorActive) {
            userConfig.rotatorLastSwitch = Date.now();
        }

        configsStore.set(userId, userConfig);
        console.log(`[Web Action] User ${userId} toggled Full Service to: ${userConfig.serviceEnabled ? 'ON' : 'OFF'}.`);

        if (!userConfig.serviceEnabled) {
            cleanupGateway(userId, false);
        } else {
            connectUserGateway(userId);
        }
    }
    res.json({
        success: true,
        serviceEnabled: userConfig.serviceEnabled,
        sleepData: userConfig.sleepData
    });
});

// Discord bot slash commands
const commands = [
    {
        name: 'updategames',
        description: 'Force update the detectable games cache from Discord (Admin Only)'
    }
];

client.once(Events.ClientReady, async () => {
    console.log(`[System] Discord Client ${client.user.tag} is online and ready!`);
    const rest = new REST({ version: '10' }).setToken(config.token);

    try {
        await rest.put(Routes.applicationCommands(config.clientId), { body: commands });
        console.log('[System] Application commands successfully registered.');
    } catch (e) {
        console.error('[System Error] Failed to register slash commands:', e.message);
    }
});

client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) {
        return;
    }

    if (interaction.commandName === 'updategames') {
        const rawAdminId = String(config.adminId || '').trim();
        const rawOwnerId = String(config.ownerId || '').trim();
        const ownerOrAdminId = (rawAdminId && !rawAdminId.includes('YOUR_')) ? rawAdminId : rawOwnerId;
        if (!SNOWFLAKE_REGEX.test(ownerOrAdminId) || interaction.user.id !== ownerOrAdminId) {
            return interaction.reply({
                content: '❌ Only the Bot Owner/Admin can use this command.',
                flags: MessageFlags.Ephemeral
            });
        }

        await interaction.reply({
            content: '🔄 Fetching new games list from Discord... Please wait.',
            flags: MessageFlags.Ephemeral
        });
        const success = await fetchDetectableGames();

        if (success) {
            await interaction.editReply({
                content: `✅ Successfully updated! Currently holding ${detectableGamesCache.length} games in local cache.`
            });
        } else {
            await interaction.editReply({
                content: '❌ Failed to fetch games from Discord API. Check console for errors.'
            });
        }
    }
});

// Background scheduler (token refresh, sleep, rotator, Spotify loop)
let isEngineTickRunning = false;

async function runEngineTick() {
    if (isEngineTickRunning) {
        return;
    }
    isEngineTickRunning = true;
    try {
        const allConfigs = configsStore.get();
        const currentTime = Date.now();

        for (const userId of Object.keys(allConfigs)) {
            const configUser = allConfigs[userId];
            if (!configUser) {
                continue;
            }
            const tokenData = tokensStore.get(userId);
            if (!tokenData || !tokenData.access_token) {
                continue;
            }
            let stateChanged = false;

            // Refresh OAuth2 tokens 1h before expiry with a 5m cooldown after failures
            if (tokenData.refresh_token && tokenData.expires_at && !tokenData.refresh_permanent_fail) {
                const lastAttempt = Number(tokenData.last_refresh_attempt_at) || 0;
                if (currentTime >= tokenData.expires_at - 3600000 && (currentTime - lastAttempt >= 300000)) {
                    refreshUserToken(userId).catch((err) => {
                        console.error(`[Engine Token Refresh] Error for ${userId}:`, err.message);
                    });
                }
            }

            if (configUser.sleepData && configUser.sleepData.active) {
                const sd = configUser.sleepData;

                if (sd.state === 'ON' && sd.uptime > 0 && (currentTime - sd.lastSwitch >= sd.uptime)) {
                    console.log(`[Engine Sleep] User ${userId} going to sleep (OFF).`);
                    sd.state = 'OFF';
                    sd.lastSwitch = currentTime;
                    configUser.serviceEnabled = false;
                    cleanupGateway(userId, false);
                    stateChanged = true;
                    if (sd.downtime <= 0) {
                        sd.active = false;
                    }
                } else if (sd.state === 'OFF' && sd.downtime > 0 && (currentTime - sd.lastSwitch >= sd.downtime)) {
                    console.log(`[Engine Sleep] User ${userId} waking up (ON).`);
                    sd.state = 'ON';
                    sd.lastSwitch = currentTime;
                    configUser.serviceEnabled = true;
                    if (configUser.rotatorActive) {
                        configUser.rotatorLastSwitch = currentTime;
                    }
                    connectUserGateway(userId);
                    stateChanged = true;
                    if (!sd.loop || sd.uptime <= 0) {
                        sd.active = false;
                    }
                }
            }

            if (configUser.serviceEnabled === false) {
                if (stateChanged) {
                    configsStore.set(userId, configUser);
                }
                continue;
            }

            // Auto-rotator (20s minimum delay enforced)
            if (configUser.rotatorActive && Array.isArray(configUser.rotatorQueue) && configUser.rotatorQueue.length > 0) {
                if (typeof configUser.rotatorIndex !== 'number' || configUser.rotatorIndex >= configUser.rotatorQueue.length || configUser.rotatorIndex < 0) {
                    configUser.rotatorIndex = 0;
                    configUser.rotatorLastSwitch = currentTime;
                }

                const currentItem = configUser.rotatorQueue[configUser.rotatorIndex];
                const safeDelayMs = Math.max(20000, Number(currentItem?.delayMs) || 300000);
                const isLastItem = configUser.rotatorIndex === configUser.rotatorQueue.length - 1;

                if (isLastItem && !configUser.rotatorLoopQueue) {
                    // Stop on final item when queue looping is disabled
                } else {
                    if (currentTime - configUser.rotatorLastSwitch >= safeDelayMs) {
                        configUser.rotatorIndex = (configUser.rotatorIndex + 1) % configUser.rotatorQueue.length;
                        const nextItem = configUser.rotatorQueue[configUser.rotatorIndex];
                        const targetProfile = configUser.profiles?.find((p) => p.id === nextItem.profileId);

                        if (targetProfile) {
                            console.log(`[Engine Rotator] User ${userId} switching to profile: ${targetProfile.name}`);
                            applyProfileToUserConfig(configUser, targetProfile, currentTime);
                            stateChanged = true;
                            updateUserPresence(userId);
                        } else {
                            configUser.rotatorLastSwitch = currentTime;
                        }
                    }
                }
            }

            if (configUser.isSpotify && configUser.spotifyStartTimestamp && configUser.spotifyEndTimestamp && configUser.spotifyLoop) {
                if (currentTime >= configUser.spotifyEndTimestamp) {
                    const durationMs = configUser.spotifyEndTimestamp - configUser.spotifyStartTimestamp;
                    if (durationMs > 0) {
                        console.log(`[Engine Spotify] Loop triggered for user ${userId}. Restarting track...`);
                        const excess = (currentTime - configUser.spotifyStartTimestamp) % durationMs;
                        configUser.spotifyStartTimestamp = currentTime - excess;
                        configUser.spotifyEndTimestamp = configUser.spotifyStartTimestamp + durationMs;
                        configUser.loopToggle = !(configUser.loopToggle || false);
                        stateChanged = true;
                        updateUserPresence(userId);
                    }
                }
            }

            if (stateChanged) {
                configsStore.set(userId, configUser);
            }
        }
    } catch (err) {
        console.error('[Engine Fatal Error] Background loop failed:', err.message);
    } finally {
        isEngineTickRunning = false;
    }
}

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: 'Invalid JSON payload' });
    }
    console.error('[Web Error]', err.message || 'Unexpected error');
    if (res.headersSent) {
        return next(err);
    }
    res.status(500).json({ error: 'Internal server error' });
});

let serverServer = null;
let isShuttingDown = false;

if (require.main === module) {
    const PORT = config.port || 3000;
    serverServer = app.listen(PORT, () => {
        console.log(`[Web] Express Server is listening cleanly on port ${PORT}`);
    });

    serverServer.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.error(`[Web Error] Port ${PORT} is already in use.`);
        } else {
            console.error('[Web Error] Server error:', err.message);
        }
    });

    // Decoupled from bot login so saved user gateways and game cache initialize even without a bot token
    startAllGateways();
    loadGamesCache().catch((err) => {
        console.error('[System Error] Initial games cache load failed:', err.message);
    });

    const engineInterval = setInterval(runEngineTick, 5000);
    engineInterval.unref();

    async function gracefulShutdown() {
        if (isShuttingDown) {
            return;
        }
        isShuttingDown = true;
        console.log('\n[System Graceful Exit] Shutting down Node.js process...');
        clearInterval(engineInterval);
        clearInterval(cacheFlushTimer);
        clearInterval(gamesRefreshTimer);
        if (serverServer) {
            serverServer.close();
        }
        for (const [userId] of activeGateways.entries()) {
            cleanupGateway(userId, false);
        }
        await tokensStore.flushNow();
        await configsStore.flushNow();
        client.destroy();
        logStream.end(() => {
            process.exit(0);
        });
        setTimeout(() => process.exit(0), 2000).unref();
    }

    process.on('SIGINT', gracefulShutdown);
    process.on('SIGTERM', gracefulShutdown);

    process.on('unhandledRejection', (reason) => {
        const safeMsg = reason instanceof Error ? reason.message : String(reason);
        console.error('[CRITICAL] Unhandled Rejection:', safeMsg);
    });

    process.on('uncaughtException', (err) => {
        console.error('[CRITICAL] Uncaught Exception:', err.message);
    });

    if (
        config.token &&
        typeof config.token === 'string' &&
        config.token.trim() !== '' &&
        !config.token.includes('YOUR_')
    ) {
        client.login(config.token).catch((err) => {
            console.error('[Discord Bot] Login failed:', err.message);
        });
    } else {
        console.warn('[Discord Bot] No valid bot token supplied in config.json. Discord bot client is offline; web interface active.');
    }
}

module.exports = {
    app,
    DATA_DIR,
    SafeStore,
    tokensStore,
    configsStore,
    parseTrustProxy,
    parseSmartTime,
    parseSpotifyTime,
    sanitizeConfigPayload,
    isValidExternalUrl,
    parseCustomStatusEmoji,
    normalizeDeviceName,
    getDeviceIdentityProps,
    getOrInitConfig,
    runEngineTick,
    updateUserPresence,
    connectUserGateway,
    cleanupGateway,
    refreshUserToken,
    loadGamesCache,
    fetchDetectableGames
};
