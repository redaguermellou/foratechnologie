# Fora Technologie &mdash; 72-Hour B2B Enterprise Security Clearance Landing Page

A high-converting, authoritative, bilingual (EN / FR), and hardened production-grade single-page landing page built specifically for **Fora Technologie**, a specialized cybersecurity productized service.

Designed for CTOs, VPs of Engineering, and Founders at Seed-to-Series A B2B SaaS startups (10&ndash;75 employees) whose enterprise deals are stalled by 200-question vendor security assessments (SIG Core/Lite, CAIQ v4, VSA, custom spreadsheets).

---

## 🛡️ Production Security Architecture & Hardening

This site has been audited and hardened according to OWASP Top 10 client-side standards to protect prospective enterprise clients, the business, and site administrators:

### 1. Cross-Site Scripting (XSS) Prevention
- **Strict HTML Sanitization**: All dynamic user-submitted content (`company`, `email`, `fileName`, `plan`, `id`) is passed through `escapeHTML()` before rendering in the DOM or the Leads Vault table.
- **Safe DOM APIs**: Dynamic receipt elements strictly utilize `textContent` rather than `innerHTML` to eliminate DOM-based XSS vectors.

### 2. CSV / Spreadsheet Formula Injection Immunity (CWE-1236)
- When exporting leads to CSV, every cell is sanitized using `sanitizeCSVCell()`.
- Formula trigger characters (`=`, `+`, `-`, `@`, `\t`, `\r`, `%`) are automatically neutralized with a leading apostrophe (`'`), preventing malicious execution of DDE formulas or shell commands when opening the CSV in Microsoft Excel, LibreOffice, or Google Sheets.

### 3. Restricted Leads Vault & Owner Authentication Gate
- **Passcode-Gated Dashboard**: Inquiries stored in browser storage (`localStorage`) are protected behind an administrative authentication modal.
- **Default Master Passcode**: `fora2026!` (customizable directly inside the Leads Vault settings via "Change PIN").
- **Brute-Force Lockout**: Automatically triggers a 60-second security lockout after 3 consecutive failed authentication attempts.
- **Session-Based Access**: Uses isolated `sessionStorage` tokens with an instant "Lock & Exit" command.
- **Public Stealth Mode**: Enable "Public Stealth Mode" inside the vault to completely hide the "Owner Vault" button from public visitors. Authorized administrators can access the vault anytime using:
  - **Keyboard Shortcut**: `Ctrl + Shift + A` (or `Cmd + Shift + A` on macOS)
  - **URL Parameter**: Append `?admin=1` to the URL

### 4. Anti-Bot Honeypot & Submission Rate Limiting
- **Invisible Honeypot Field**: An inaccessible, styled-out input field (`_hp_security_check`) catches automated scrapers and spam bots; submissions with filled honeypots are dropped silently.
- **Cooldown Throttling**: A 5-second submission cooldown prevents rapid form-flooding and double-click submission duplicates.

### 5. File Upload Verification & Hardening
- **Strict File Extension Whitelist**: Only `.xlsx`, `.xls`, `.csv`, `.pdf`, `.doc`, and `.docx` are accepted.
- **Size Limitation**: 25 MB max limit is strictly enforced before storage.
- **Filename Sanitization**: Uploaded filenames are stripped of path separators (`/`, `\`), control characters, and special symbols before logging.

### 6. Strict Content Security Policy (CSP) & HTTP Security Headers
The page and deployment configurations include:
- `Content-Security-Policy`: Restricts scripts, styles, fonts, objects, and connect endpoints.
- `Strict-Transport-Security`: Enforces 1-year HSTS with preload (`max-age=31536000; includeSubDomains; preload`).
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY` (clickjacking defense)
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy`: Restricts camera, microphone, geolocation, and USB APIs.

### 7. Privacy & GDPR Compliance
- **Do Not Track (DNT) Support**: Respects `navigator.doNotTrack`. If enabled, external geo-IP lookups are bypassed completely.
- **Non-Blocking Geolocation**: Geo-IP queries use an `AbortController` timeout (2.5s) and silent failure boundaries.

---

## 📬 Form Submission Architecture & Email Dispatching

When a prospect submits the **"Book Your 72-Hour Security Sprint"** form:

1. **Multi-Layer Email Delivery**:
   - **Direct Background Dispatch**: Submissions automatically forward to `g.reda@foratechnologies.online` via zero-config FormSubmit AJAX integration or your custom Web3Forms / Formspree webhook endpoint.
   - **1-Click Native Email Action**: The confirmation receipt includes an instant prefilled `mailto:` link allowing prospects to immediately send a duplicate confirmation from their native mail client (Gmail, Outlook, Apple Mail) with their Reference ID, company name, selected plan, and cloud stack.
2. **Local Persistent Storage (`localStorage`)**:
   - The lead's details are safely sanitized and stored under `fora_leads` (max 100 entries to prevent storage overflow).
3. **Submission Receipt**:
   - The prospect sees an immediate confirmation receipt with their reference ID (e.g., `#FORA-849201`), selected plan, verified email, and dispatch status.
4. **Owner Dashboard / Leads Vault**:
   - Accessible via the footer button or `Ctrl+Shift+A` (Passcode: `fora2026!`).
   - One-click sanitized CSV download for CRM import.
   - Lead clearing with confirmation dialog.
   - Optional Web3Forms Access Key or Formspree webhook endpoint configuration.

---

## 🌐 Dynamic Country & Language Localization (FR / EN)

- **Automatic Locale Detection**: Inspects browser language (`navigator.languages`) and timezone heuristics (`Europe/Paris`, `Europe/Brussels`, `Europe/Monaco`, `Europe/Geneva`, `America/Montreal`).
- **Geo-IP Verification**: Queries `ipapi.co` with 2.5s timeout. Automatically activates French mode for Francophone countries.
- **Manual Pill Switcher**: Desktop and mobile `[ EN | FR ]` toggles with zero-reload dynamic DOM translation.
- **Pricing Format Sync**:
  - English: `$1,500` &bull; `$2,800` &bull; `$1,200/mo`
  - French: `1 500 €` &bull; `2 800 €` &bull; `1 200 € / mois`

---

## 🎨 Design System & Theme Engine

- **3 Curated Security Palettes**:
  - **Obsidian Cyan (Default)**: Deep obsidian (`#040711`), vivid cyan (`#0284C7`), mint emerald (`#10B981`).
  - **Cyber Indigo**: Midnight navy (`#03040B`), luminous violet/indigo (`#6366F1`), cyan (`#06B6D4`).
  - **Emerald Matrix**: Stealth black (`#020805`), matrix emerald (`#10B981`), sky blue accents.
- **Typography**: Google Fonts **Plus Jakarta Sans** and **JetBrains Mono**.
- **Micro-Interactions**: Animated shimmer gradient borders, glassmorphism (`backdrop-blur-xl`), and dark mode obsidian styling.

---

## 🔍 SEO, Social Sharing & Rich Snippets

- **High-Resolution Favicon**: Inline SVG favicon featuring the glowing cyber shield and `F>` brand monogram (no 404 console errors).
- **Social Graph Metadata**: Full Open Graph (`og:*`) and Twitter Card (`twitter:*`) tags for rich link previews in Slack, LinkedIn, Twitter, and iMessage.
- **Schema.org Structured Data**:
  - `ProfessionalService` schema specifying pricing tiers, SLA, and security offerings.
  - `FAQPage` schema enabling Google rich search results for all 5 technical FAQs.
- **Sitemap & Robots**: Pre-configured `sitemap.xml` (with `hreflang` alternates) and `robots.txt`.

---

## 🚀 Production Deployment Options

### Option 1: Netlify (Recommended - Zero Config)
The repository includes `netlify.toml` and `_headers`.
1. Drag and drop this folder into the [Netlify Dashboard](https://app.netlify.com/drop), or push to GitHub and link to Netlify.
2. Production security headers and HTTPS redirect apply automatically.

### Option 2: Vercel
The repository includes `vercel.json`.
```bash
npx vercel --prod
```

### Option 3: Cloudflare Pages
The repository includes `_headers` and `_redirects`.
1. Connect repository in Cloudflare Pages dashboard.
2. Build command: None (Static HTML).
3. Output directory: `/` (current root).

### Option 4: Docker & Container Platforms
The repository includes `Dockerfile` and `nginx.conf`.
```bash
# Build the production container
docker build -t fora-clearance-landing .

# Run on port 80
docker run -d -p 80:80 fora-clearance-landing
```

### Option 5: Self-Hosted Nginx / Apache
Use the provided `nginx.conf` for production SSL termination, HTTP/2, gzip compression, and security headers.

---

## 🏃 Viewing Locally

Launch directly in your web browser:
```powershell
Start-Process "C:\Users\hp\.gemini\antigravity\scratch\clearancesprint\index.html"
```
Or serve with Python's built-in HTTP server:
```powershell
python -m http.server 8080
```
Then navigate to `http://localhost:8080` in your browser.
