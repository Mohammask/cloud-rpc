<div align="center">

# Cloud RPC

**24/7 Discord Rich Presence & Automation Dashboard**

[![License: MIT](https://img.shields.io/badge/License-MIT-5865F2.svg?style=for-the-badge)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-23a559?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![OAuth2 Powered](https://img.shields.io/badge/Auth-Discord%20OAuth2%20(No%20User%20Token)-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.com/developers/applications)
[![Languages](https://img.shields.io/badge/UI%20Languages-English%20%26%20Arabic-f0b232?style=for-the-badge)](#)

A self-hosted, multi-user 24/7 Discord Rich Presence (RPC) manager, Spotify presence spoofer, 6-platform device spoofer (`Desktop`, `Mobile`, `Web`, `VR`, `PlayStation 5`, `Xbox`), profile rotator, and sleep scheduler.

**OAuth2 Powered — No User Account Tokens Required.**  
Cloud RPC is **not** a traditional self-bot. It runs using a standard **Discord Bot Application**, and users sign in through Discord's official **OAuth2 Authorization Flow** using the Social SDK presence scope (`sdk.social_layer_presence`).

[Features](#features) • [Screenshots](#screenshots) • [Discord Portal Setup](#discord-developer-portal-setup) • [Installation & Configuration](#installation--configuration) • [Maintenance & Support](#maintenance--support) • [Disclaimer](#disclaimer--terms-of-service-notice)

</div>

https://github.com/user-attachments/assets/084ebdfc-eb74-440c-8199-b0d58a1c6866

---

## Disclaimer & Terms of Service Notice

> **Educational & Experimental Use Only:**  
> **Cloud RPC** was developed by **Mohammask** strictly for **educational, research, and experimental purposes** to demonstrate OAuth2 token lifecycle management, WebSocket Gateway communication, and real-time web dashboard engineering.
>
> **Important Policy Notice:**  
> Unlike traditional self-bots, this project **never requests, stores, or uses raw Discord user account tokens**—authentication is performed exclusively through Discord's official OAuth2 authorization flow (`identify` and `sdk.social_layer_presence`). However, using the Social SDK presence scope outside a dedicated game integration, spoofing client platforms (`VR`, `PlayStation`, `Xbox`, `Mobile`), spoofing third-party application IDs, or running automated presence rotators 24/7 may still violate [Discord's Terms of Service](https://discord.com/terms) and [Developer Policy](https://discord.com/developers/docs/policies-and-agreements/developer-policy). Misuse of these features may result in API rate-limiting, application restriction, or account action by Discord.
>
> **Waiver of Liability:**  
> The author (**Mohammask**) does not endorse violating platform policies and **disclaims all personal, legal, and technical responsibility or liability** for how anyone uses this software or for any consequences, restrictions, or bans resulting from its use. **You deploy and use this software entirely at your own risk.**

---

## Features

### 1. OAuth2 Authentication & Token Lifecycle
- **No Account Token Required:** Users never paste raw Discord account tokens. The server runs on a standard **Discord Bot Token**, and users authorize via **Login with Discord**.
- **Minimal OAuth2 Scopes:** Requests only the two scopes required for operation: `identify` (username and avatar for the dashboard) and `sdk.social_layer_presence` (Rich Presence broadcasting).
- **Automatic OAuth2 Token Rotation:** Built-in token manager (`refreshUserToken`) proactively refreshes OAuth2 `access_token` credentials 1 hour before expiration and recovers from expired sessions (`4004` / `401`) without interrupting 24/7 presence.
- **CSRF & Session Hardening:** Uses `crypto`-signed `httpOnly`, `sameSite=lax` cookies (automatically marked `secure` behind HTTPS / reverse proxies), per-session token tracking (`sid`) with revocation on logout, mandatory OAuth2 `state` verification, strict `Content-Security-Policy` headers, and `Sec-Fetch-Site` Fetch Metadata checks.

### 2. Rich Presence (RPC) Builder
- **Account Status Control:** Switch your Discord status between `Online`, `Idle (AFK)`, `Do Not Disturb (DND)`, and `Invisible`.
- **Custom Status & Emoji Support:** Set custom status text alongside any Unicode emoji or custom Discord server emoji (`<:name:id>` or animated `<a:name:id>`).
- **Master RPC Switch:** Toggle Rich Presence activity broadcasting on or off independently while keeping your Custom Status and Device Spoofer active.
- **5 Activity Types:**
  - `Playing` (Standard game/application presence)
  - `Streaming` (Automatically attaches a Twitch stream URL to display the **Live on Twitch** badge)
  - `Listening to`
  - `Watching`
  - `Competing in`
- **Custom Text & Party System:** Customize **Name** (top line), **Details** (middle line), **State** (bottom line), and **Party Size** (`Current` of `Max`, e.g., `(2 of 4)`).
- **Elapsed Time Parser:** Enter elapsed time in `HH:MM:SS`, `HH:MM`, or plain minutes (or leave empty to start from `00:00`).
- **External Image Proxy & Hover Texts:** Use any direct external image URL (proxied through Discord's `external-assets` endpoint with SSRF filtering and an LRU memory cache) or Discord Asset Key for **Large Image** and **Small Image**, with custom hover tooltips.
- **Clickable Buttons:** Add up to **2 interactive buttons** with custom labels and external URLs.

### 3. 6-Platform Device Spoofer
Spoof the platform identity sent during the Discord Gateway handshake across **6 platforms**:
- `Desktop (PC)` — `Discord Client` (`os: 'linux'`)
- `Mobile (Phone)` — `Discord Android` (`os: 'android'`)
- `Browser (Web)` — `Discord Web` (`os: 'windows'`)
- `VR Headset (Meta Quest)` — `Discord VR` / `device: 'quest'` (`os: 'android'`)
- `PlayStation (PS5)` — `Discord Embedded` + `platform: 'ps5'` (displays **`PLAYING ON PS5`**)
- `Xbox (Series X|S)` — `Discord Embedded` + `platform: 'xbox'` (displays **`PLAYING ON XBOX`**)
- **Automatic Re-Identification:** Because Discord reads device properties only during the Gateway `Identify` (`op: 2`) handshake, Cloud RPC detects device changes on save or profile rotation and re-identifies your WebSocket session within `250ms`.

### 4. Spotify Spoofer & Auto-Loop
- **Spotify Activity Card:** Broadcasts a `"Listening to Spotify"` presence with custom **Track Name**, **Artist Name**, **Album Name**, and **Album Cover URL**.
- **Progress Bar:** Set `Current Position (MM:SS)` and `Total Duration (MM:SS)` to render a synchronized progress bar on Discord and in the dashboard preview.
- **Track Auto-Loop:** Enable **Loop Track (Auto-Restart)** so the background engine resets the start and end timestamps automatically when the track ends.

### 5. Profiles Manager (Up to 10 Presets)
- **Preset Library:** Save up to **10 presence configurations** (including device type, status, images, buttons, elapsed time, or Spotify settings).
- **Mini Preview Cards:** Each saved profile renders as a Discord Mini Preview Card with working clickable buttons, one-click **Load**, and **Delete** confirmation modals.

### 6. Auto-Rotator
- **Rotation Queue:** Select saved profiles and build an automated rotation sequence (up to 10 queue entries).
- **Drag-and-Drop & Arrow Ordering:** Reorder profiles using drag-and-drop on desktop or Up/Down chevron buttons on mobile.
- **Per-Step Delay & Rate-Limit Guard:** Configure wait times (`Minutes` and `Seconds`) per transition, with a strict **20-second minimum delay** enforced on both frontend and backend.
- **Queue Loop Mode:** Loop the queue continuously or stop after the final profile in the sequence.

### 7. Sleep Scheduler (Smart Sleep)
- **Master Toggle & Countdown Badge:** Enable or disable Smart Sleep with a live status indicator showing the remaining countdown (`Active Uptime` or `Sleeping`).
- **Mode 1 — Auto Sleep & Wake Cycle:** Set both **Uptime** and **Downtime** so your presence stays online for Uptime, disconnects for Downtime, and reconnects automatically. Enable **Loop Schedule** to repeat the cycle.
- **Mode 2 — Manual Sleep + Auto Wake-Up:** Set a **Downtime** duration, save, and click **Power Off Service** in the sidebar when going offline. The scheduler automatically brings your presence back online after the Downtime countdown finishes.

### 8. Game Library (`24,000+` Discord Games)
- **Local Cache & Search:** Downloads and caches Discord's `/api/v9/applications/detectable` database locally (`detectable_games.json`) and refreshes it every 12 hours.
- **One-Click Autofill:** Search any game title and click to populate the **Application ID**, **Game Name**, and official **Game Icon**.
- **Admin Slash Command (`/updategames`):** The bot owner/admin can trigger an immediate cache sync from Discord using `/updategames`.

### 9. Live Preview, Conflict Locks & Localization
- **Interactive Button Testing:** Clicking configured RPC buttons inside the **Live Preview** or **Mini Preview Cards** opens their target URLs in a new tab.
- **Conflict Lock Overlays:** Locks manual editing tabs while **Auto-Rotator** or **Spotify Spoofer** is saved and active, and reverts unsaved toggle changes if you switch tabs without saving.
- **Bilingual UI (English & Arabic):** Supports **English (LTR)** and **Arabic (RTL)** across both the login page and dashboard.

---

## Screenshots

### Presence Builder Dashboard
![Cloud RPC Dashboard Preview](./assets/dashboard-preview.png)

### Login Page
![Cloud RPC Login Page](./assets/login-preview.png)

### Spotify Spoofer & Clickable Buttons
![Spotify Spoofer and Clickable Buttons](./assets/spotify-preview.png)

### Auto-Rotator & Sleep Scheduler
![Auto-Rotator and Smart Sleep Scheduler](./assets/automation-preview.png)

---

## Discord Developer Portal Setup

Follow these steps to create your Discord Application and enable the OAuth2 presence scope.

### Step 1: Create a Discord Application & Get Your `clientId`
1. Open the [Discord Developer Portal](https://discord.com/developers/applications) and log in.
2. Click **New Application**, enter a name (e.g., `Cloud RPC`), accept the terms, and click **Create**.
3. On **General Information**, copy the **Application ID** — this is your `clientId` in `config.json`.

### Step 2: Create the Bot & Get Your `token`
1. In the left sidebar, click **Bot**.
2. Under **Token**, click **Reset Token** (or **View Token**), confirm, and copy the token — this is your `token` in `config.json`.
3. **Permissions & Intents:** You do **not** need to enable any Privileged Gateway Intents (*Presence Intent*, *Server Members Intent*, or *Message Content Intent*). Cloud RPC only uses `GatewayIntentBits.Guilds` and registers the `/updategames` slash command.

### Step 3: Get Your `clientSecret` & Configure the OAuth2 Redirect URI
1. In the left sidebar, click **OAuth2**.
2. Under **Client information**, click **Reset Secret**, confirm, and copy the secret — this is your `clientSecret` in `config.json`.
3. Under **Redirects**, click **Add Redirect**.
4. Enter the exact callback URL where your Cloud RPC web server is hosted, ending with `/callback`:
   - **Local PC:**
     ```text
     http://localhost:3000/callback
     ```
   - **VPS / Pterodactyl / Custom Port (HTTP):**
     ```text
     http://YOUR_SERVER_IP_OR_DOMAIN:PORT/callback
     ```
     *(Example: `http://node1.examplehost.com:25636/callback`)*
   - **Reverse Proxy / Domain (HTTPS):**
     ```text
     https://your-domain.com/callback
     ```
5. Click **Save Changes**.
   > **CRITICAL:** The URL in **Discord Developer Portal -> OAuth2 -> Redirects** and the `redirectUri` field in `config.json` must match character-for-character (including `http://` vs `https://`, port number, and `/callback`).

### Step 4: Unlock the `sdk.social_layer_presence` Scope
To authorize Rich Presence updates via OAuth2 without a user token, enable **Social SDK** on your application:
1. Inside your application in the [Discord Developer Portal](https://discord.com/developers/applications), open **Games -> Social SDK** in the left sidebar:

<div align="center">
  <img src="./assets/social-sdk.jpg" alt="Discord Developer Portal - Games -> Social SDK" width="320">
</div>

2. Scroll down to the **"Tell us a bit about your game"** form.
3. Fill in the fields (*Company Name*, *Team Location*, *Full Name*, *Work Email*, and *Role*) and click **Submit**.
4. Access to the Social SDK and the `sdk.social_layer_presence` OAuth2 scope activates immediately upon submission.

### Step 5: Get Your Discord User ID (`ownerId` / `adminId`)
1. In Discord, open **User Settings -> Advanced** and enable **Developer Mode**.
2. Right-click your profile/username and click **Copy User ID**.
3. Paste this ID into `ownerId` and `adminId` in `config.json` (required for the `/updategames` slash command).

---

## Installation & Configuration

### Option A: Bare Node.js

#### 1. Prerequisites
- [Node.js](https://nodejs.org/) **v18.0.0** or newer.

#### 2. Clone the Repository & Install Packages
```bash
git clone https://github.com/Mohammask/cloud-rpc.git
cd cloud-rpc
npm install
```

#### 3. Configure `config.json`
Copy `config.example.json` to `config.json` (`config.json` is excluded by `.gitignore` so secrets are never committed) and fill in the values from the steps above:

```bash
cp config.example.json config.json
```

```json
{
  "token": "YOUR_DISCORD_BOT_TOKEN_HERE",
  "clientId": "YOUR_DISCORD_CLIENT_ID_HERE",
  "clientSecret": "YOUR_DISCORD_CLIENT_SECRET_HERE",
  "ownerId": "YOUR_DISCORD_USER_ID_HERE",
  "adminId": "YOUR_DISCORD_USER_ID_HERE",
  "cookieSecret": "YOUR_RANDOM_64_CHAR_HEX_COOKIE_SECRET_HERE",
  "defaultLang": "en",
  "port": 3000,
  "redirectUri": "http://localhost:3000/callback",
  "trustProxy": false
}
```

| Field | Description |
| :--- | :--- |
| `token` | Your Discord Bot Token from **Developer Portal -> Bot**. |
| `clientId` | Your Discord Application ID from **Developer Portal -> General Information**. |
| `clientSecret` | Your OAuth2 Client Secret from **Developer Portal -> OAuth2**. |
| `ownerId` / `adminId` | Your Discord User ID for the `/updategames` admin slash command (`adminId` takes precedence if set; falls back to `ownerId`). |
| `cookieSecret` | Secret key used to sign session cookies. If left as the placeholder, the server generates a random 256-bit secret on startup (browser sessions reset on restart). |
| `defaultLang` | Default UI language (`"en"` or `"ar"`) used before a user switches language in the browser. |
| `port` | Port number for the Express web dashboard (e.g., `3000` or your hosting panel port). |
| `redirectUri` | Must match the exact Redirect URI added in **Developer Portal -> OAuth2 -> Redirects**. |
| `trustProxy` | Express `trust proxy` setting (`false`, `true`, or hop count like `1`). Defaults to `false` for direct exposure; set to `1` when running behind a single reverse proxy (Nginx, Caddy, Traefik, Cloudflare Tunnel). |

> **Environment Variables:** All `config.json` fields can also be supplied or overridden via environment variables (`DISCORD_TOKEN`, `CLIENT_ID`, `CLIENT_SECRET`, `OWNER_ID`, `ADMIN_ID`, `COOKIE_SECRET`, `DEFAULT_LANG`, `PORT`, `REDIRECT_URI`, `TRUST_PROXY`). You can also set `DATA_DIR` (defaults to `.`) to store runtime files (`tokens.json`, `rpc_configs.json`, `detectable_games.json`, and `logs/`) in a dedicated directory.

#### 4. Start the Server
```bash
npm start
```
Open `http://localhost:3000` (or your configured server URL), click **Login with Discord**, click **Authorize**, and configure your Rich Presence from the dashboard.

### Option B: Docker Compose (Homelab / Self-Hosting)

The included [`Dockerfile`](./Dockerfile) runs as a non-root `node` user (`UID 1000`) on `node:22-alpine` with `DATA_DIR=/app/data` so all persistent state lives in a single mounted volume.

1. Create the data directory and a `.env` file (gitignored) in the repository root:
   ```bash
   mkdir -p data
   cat <<'EOF' > .env
   DISCORD_TOKEN=YOUR_DISCORD_BOT_TOKEN_HERE
   CLIENT_ID=YOUR_DISCORD_CLIENT_ID_HERE
   CLIENT_SECRET=YOUR_DISCORD_CLIENT_SECRET_HERE
   OWNER_ID=YOUR_DISCORD_USER_ID_HERE
   ADMIN_ID=YOUR_DISCORD_USER_ID_HERE
   COOKIE_SECRET=YOUR_RANDOM_64_CHAR_HEX_COOKIE_SECRET_HERE
   REDIRECT_URI=http://localhost:3000/callback
   DEFAULT_LANG=en
   TRUST_PROXY=false
   PORT=3000
   EOF
   ```
   > **Reverse Proxy Note:** If placing Cloud RPC behind Nginx, Caddy, or Traefik with HTTPS, set `REDIRECT_URI=https://your-domain.com/callback` and `TRUST_PROXY=1`.
2. Build and start the container:
   ```bash
   docker compose up -d --build
   ```
   *(If your host user is not UID `1000` on Linux, run `chown -R 1000:1000 data` before starting.)*

---

## Project Structure

```text
cloud-rpc/
├── assets/                  # Documentation & README screenshots
├── data/                    # Docker persistent volume mount for DATA_DIR=/app/data (gitignored)
├── logs/                    # Automatic timestamped session logs in bare Node mode (gitignored)
├── public/                  # Frontend Web Dashboard
│   ├── index.html           # OAuth2 Login landing page
│   ├── login.js             # Login page localization & OAuth error handler
│   ├── dashboard.html       # Main RPC Builder, Spotify, Profiles & Automation UI
│   ├── script.js            # Frontend state, live preview engine & API client
│   └── style.css            # Responsive Discord-themed dark mode stylesheet
├── bot.js                   # Express server, OAuth2 engine & WebSocket Gateway manager
├── config.example.json      # Example configuration template
├── config.json              # Local config (gitignored — copy from config.example.json)
├── Dockerfile               # Minimal non-root node:22-alpine container image
├── docker-compose.yml       # Single-volume Homelab Compose definition
├── .dockerignore            # Excludes secrets, runtime data, and local node_modules from image
├── tokens.json              # Atomic SafeStore for OAuth2 tokens (auto-managed, gitignored)
├── rpc_configs.json         # Atomic SafeStore for user RPC profiles & settings (gitignored)
├── detectable_games.json    # Local cache of Discord detectable games (gitignored)
├── package.json             # Project manifest & dependencies
├── package-lock.json        # Locked dependency tree
├── LICENSE                  # MIT License
└── README.md                # Project documentation
```

---

## Maintenance & Support

This project is released **as-is** for personal self-hosting and educational study, with **limited or no active technical support**. Feel free to fork or adapt it for your own setup, keep dependencies up to date, and verify Discord Developer Portal / Gateway compatibility in your own environment before deploying.

---

## License

Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for full details.

<div align="center">
  <strong>Made with ♥️ by Mohammask</strong>
</div>
