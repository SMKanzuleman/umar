# Complete Portfolio Build Prompt (Reusable Template)

Copy this entire prompt, fill in the `[YOUR_*]` placeholders below, and give it to any coding agent to generate a **100/100/100/100 Lighthouse** Neo-Brutalist developer portfolio ready to publish.

---

## 0. Your Details (Fill In Before Sending)

```yaml
NAME: "[YOUR_NAME]"                         # e.g. Alex Rivera
BRAND_TAG: "[YOUR_BRAND_TAG]"               # e.g. ALEX.DEV
TITLE_ROLE: "[YOUR_ROLE]"                   # e.g. Full-Stack Developer
AVAILABILITY: "[YOUR_AVAILABILITY]"         # e.g. Open to Remote & On-Site roles
EMAIL: "[YOUR_EMAIL]"                       # e.g. alex@example.com
GITHUB_URL: "[YOUR_GITHUB_URL]"             # e.g. https://github.com/username
LINKEDIN_URL: "[YOUR_LINKEDIN_URL]"         # e.g. https://linkedin.com/in/username
RESUME_URL: "[YOUR_RESUME_URL]"             # e.g. resume.pdf or Google Drive share link
LIVE_DOMAIN: "[YOUR_LIVE_DOMAIN]"           # e.g. https://your-name.vercel.app/
PORTRAIT_IMAGE: "[YOUR_PORTRAIT_FILE]"      # e.g. portrait.webp (640x640, aspect 1:1)
WEB3FORMS_KEY: "[YOUR_WEB3FORMS_KEY]"       # Free key from https://web3forms.com
PROMPT_SECRET_PIN: "[YOUR_SECRET_PIN]"      # e.g. 711 (locks the Prompt page)
STORAGE_PREFIX: "[YOUR_KEY_PREFIX]"         # e.g. site_ (used for cookies/localStorage)

HERO_FLIP_WORDS: ["[STACK_1]", "[STACK_2]", "[STACK_3]", "[STACK_4]"]
HERO_INTRO: "[YOUR_2_LINE_HERO_INTRO]"

ABOUT_PARAGRAPH_1: "[YOUR_BACKGROUND_AND_FOCUS]"
ABOUT_PARAGRAPH_2: "[YOUR_TECH_AND_ENGINEERING_APPROACH]"
ABOUT_FACTS:
  - label: "[FACT_1_LABEL]"  value: "[FACT_1_VALUE]"   # e.g. Education / BS CS
  - label: "[FACT_2_LABEL]"  value: "[FACT_2_VALUE]"   # e.g. Focus / Full-Stack & Backend
  - label: "[FACT_3_LABEL]"  value: "[FACT_3_VALUE]"   # e.g. Location / Remote

STACK_GROUPS:
  - category: "Frontend"         items: ["[TECH_1]", "[TECH_2]", "[TECH_3]"]
  - category: "Backend"          items: ["[TECH_1]", "[TECH_2]", "[TECH_3]"]
  - category: "Database"         items: ["[TECH_1]", "[TECH_2]"]
  - category: "Tools & Workflow" items: ["[TOOL_1]", "[TOOL_2]", "[TOOL_3]"]

PROJECTS:
  - num: "01"
    title: "[PROJECT_1_TITLE]"
    status: "[STATUS_1]"                    # e.g. Live / In Progress
    desc: "[PROJECT_1_DESCRIPTION]"
    tags: ["[TAG_1]", "[TAG_2]", "[TAG_3]"]
    repo: "[PROJECT_1_REPO_URL]"
  - num: "02"
    title: "[PROJECT_2_TITLE]"
    status: "[STATUS_2]"
    desc: "[PROJECT_2_DESCRIPTION]"
    tags: ["[TAG_1]", "[TAG_2]", "[TAG_3]"]
    repo: "[PROJECT_2_REPO_URL]"
  - num: "03"
    title: "[PROJECT_3_TITLE]"
    status: "[STATUS_3]"                    # e.g. Ongoing / Archived
    desc: "[PROJECT_3_DESCRIPTION]"
    tags: ["[TAG_1]", "[TAG_2]", "[TAG_3]"]
    repo: "[PROJECT_3_REPO_URL]"
```

---

## 1. Architecture & File Structure

Build a pure static website using vanilla HTML5, CSS3, and vanilla JavaScript (no frameworks, no build step):

```text
.
├── index.html          # Main page with ALL sections inlined (zero CLS, zero fetch waterfall)
├── styles.css          # Complete design system, 5 palettes (light + dark), animations, responsive & print
├── main.js             # Config hydration, cookie consent, theme/palette switcher, preloader, scrollspy, form
├── prompt.html         # Password-gated page that renders prompt.md with Copy Text & Copy .md buttons
├── prompt.js           # Password gate, Markdown-to-HTML renderer, clipboard helpers, theme/palette sync
├── prompt.md           # This prompt file
└── [YOUR_PORTRAIT_FILE]# 640x640 portrait image
```

**Important Performance Rule:** Inline all page sections (`navbar`, `hero`, `about`, `stack`, `projects`, `contact`, `footer`) directly inside `index.html`. Do **not** load sections dynamically via `fetch()` on initial page load, as injecting sections asynchronously causes huge Cumulative Layout Shift (`CLS`) and hurts Mobile LCP.

---

## 2. Design System & 5 Color Palettes (Light + Dark Modes)

### Fonts
Load Google Fonts (`Inter`: `400, 600, 700, 900`; `JetBrains Mono`: `400, 700`) **non-render-blocking** using `media="print" onload="this.media='all'"` + `<noscript>` fallback.

### Shared Tokens
- `--shadow-sm: 3px 3px 0 var(--shadow-color);`
- `--shadow-md: 5px 5px 0 var(--shadow-color);`
- `--shadow-lg: 8px 8px 0 var(--shadow-color);`
- `--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;`
- `--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- `--container-max: 960px;`
- `--ease-snap: cubic-bezier(0.22, 1, 0.36, 1);`
- `--ease-curtain: cubic-bezier(0.76, 0, 0.24, 1);`

### Palette Tokens (`html[data-palette="..."]` + `html[data-mode="dark"]`)
Default mode is **`light`**, default palette is **`classic`**. Implement all 5 palettes with exact Light and Dark token sets:

1. **Classic (Default)**
   - **Light (`:root`)**: `--bg: #FAF7F0; --surface: #FFFFFF; --ink: #0A0A0A; --ink-body: #333333; --muted: #5C5C5C; --accent: #FFE600; --accent-ink: #0A0A0A; --danger: #D9381E; --border: #0A0A0A; --shadow-color: #0A0A0A;`
   - **Dark (`html[data-mode="dark"]`)**: `--bg: #0D0D0D; --surface: #161616; --ink: #FAF7F0; --ink-body: #D6D2C9; --muted: #9A968E; --accent: #FFE600; --accent-ink: #0A0A0A; --danger: #FF6B57; --border: #FAF7F0; --shadow-color: #3A3A3A;`
2. **Architectural Blueprint (`data-palette="blueprint"`)**
   - **Light**: `--bg: #F2F6FA; --surface: #FFFFFF; --ink: #0A192F; --ink-body: #233857; --muted: #526A8A; --accent: #0057FF; --accent-ink: #FFFFFF; --danger: #E11D48; --border: #0A192F; --shadow-color: #0A192F;`
   - **Dark**: `--bg: #070F1C; --surface: #0E1B30; --ink: #E6F1FF; --ink-body: #C2D4EB; --muted: #8299B8; --accent: #3B82F6; --accent-ink: #070F1C; --danger: #FB7185; --border: #E6F1FF; --shadow-color: #1F3A60;`
3. **Brutalist Concrete (`data-palette="concrete"`)**
   - **Light**: `--bg: #EFEFEF; --surface: #FFFFFF; --ink: #121212; --ink-body: #333333; --muted: #5C5C5C; --accent: #C6FF00; --accent-ink: #121212; --danger: #E11D48; --border: #121212; --shadow-color: #121212;`
   - **Dark**: `--bg: #111111; --surface: #1C1C1C; --ink: #F2F2F2; --ink-body: #CFCFCF; --muted: #949494; --accent: #D4FF33; --accent-ink: #111111; --danger: #FB7185; --border: #F2F2F2; --shadow-color: #3D3D3D;`
4. **Marine Signal (`data-palette="marine"`)**
   - **Light**: `--bg: #F2F6F8; --surface: #FFFFFF; --ink: #0B1D26; --ink-body: #243E4A; --muted: #516D7A; --accent: #00A8E8; --accent-ink: #0B1D26; --danger: #E11D48; --border: #0B1D26; --shadow-color: #0B1D26;`
   - **Dark**: `--bg: #08141A; --surface: #10232D; --ink: #F2F6F8; --ink-body: #C2D4DD; --muted: #7F9AA6; --accent: #29B6F6; --accent-ink: #08141A; --danger: #FB7185; --border: #F2F6F8; --shadow-color: #1B3B4B;`
5. **Cobalt & Acid (`data-palette="cobalt-acid"`)**
   - **Light**: `--bg: #F5F7FA; --surface: #FFFFFF; --ink: #001B3E; --ink-body: #1E385C; --muted: #4E678A; --accent: #D4FF00; --accent-ink: #001B3E; --danger: #E11D48; --border: #001B3E; --shadow-color: #001B3E;`
   - **Dark**: `--bg: #081026; --surface: #101D40; --ink: #F5F7FA; --ink-body: #C5D1E8; --muted: #8295B8; --accent: #DEFF33; --accent-ink: #081026; --danger: #FB7185; --border: #F5F7FA; --shadow-color: #1E3266;`

Include `--border-soft`, `--border-dashed`, and `--dot-color` using `rgba(...)` of the active `--ink` color (`0.16`, `0.24`, `0.22` in light; `0.18`, `0.26`, `0.18` in dark).

---

## 3. `<head>` Setup, Zero-Flash Theme Init & Cookie Persistence

In `<head>` of `index.html` and `prompt.html`:
1. Set SEO `<title>`, `<meta name="description">`, `<meta name="theme-color">`, canonical, Open Graph, Twitter tags, and an inline SVG favicon using `[YOUR_NAME]` initial.
2. Preload the hero LCP image in `index.html`: `<link rel="preload" as="image" href="[YOUR_PORTRAIT_FILE]" fetchpriority="high" />`.
3. Run a synchronous inline `<script>` before `styles.css`:
   - Read `[YOUR_KEY_PREFIX]cookie_consent` cookie. If `'accepted'`, read `[YOUR_KEY_PREFIX]theme` (`'light'|'dark'`) and `[YOUR_KEY_PREFIX]palette` (`'classic'|'blueprint'|'concrete'|'marine'|'cobalt-acid'`) from cookies; otherwise fall back to `localStorage` (unless declined), defaulting to `'light'` + `'classic'`.
   - Set `data-mode="dark"` and `data-palette="..."` on `<html>`, and update `meta[name="theme-color"]` to the active palette's `--bg`.
   - In `index.html`, check `prefers-reduced-motion: reduce`; if not reduced, add `nb-anim` to `<html>`, check `sessionStorage.getItem('[YOUR_KEY_PREFIX]booted') === '1'` (add `hero-ready skip-preloader` if true, else add `is-loading` with a `2200ms` fail-safe timeout).

### Cookie Consent Banner (`#cookie-banner`)
- Fixed bottom-right card (`z-index: 95`, `border: 2.5px solid var(--border)`, `--shadow-lg`), hidden by default (`hidden`).
- Shown if `[YOUR_KEY_PREFIX]cookie_consent` cookie is not `'accepted'` and `sessionStorage.[YOUR_KEY_PREFIX]cookie_declined` is not `'1'`.
- **Accept**: sets `[YOUR_KEY_PREFIX]cookie_consent=accepted`, `[YOUR_KEY_PREFIX]theme`, and `[YOUR_KEY_PREFIX]palette` cookies (`max-age=31536000; path=/; SameSite=Lax`) plus `localStorage`, then hides banner.
- **Decline**: deletes those cookies & `localStorage` keys, sets `sessionStorage.[YOUR_KEY_PREFIX]cookie_declined='1'`, and hides banner.

---

## 4. Session-Only Preloader (Seismic Pendulum & Ratchet)

- Full-screen `#preloader` (`z-index: 9999`, shown only when `html.nb-anim:not(.skip-preloader)`).
- **Background**: `var(--bg)` with a subtle `36px x 36px` architectural blueprint grid (`linear-gradient` 1px lines in light & dark modes) so it stays distinct from the hero's dotted background.
- **Card-less floating layout** (`max-width: 320px`):
  - Inline SVG: top horizontal mount bracket, dashed swing arc, toothed escapement gear (`animation: preloader-ratchet 1s steps(2, end) infinite`), and swinging pendulum arm with `var(--accent)` bob (`animation: preloader-swing 1s ease-in-out infinite` from `-22deg` to `22deg`).
  - Meter header: `[YOUR_BRAND_TAG]` mono label on left, bold `#preloader-percent` (`Inter` `900`, `1.35rem`, `tabular-nums`, `00%`–`100%`) on right.
  - Progress track (`height: 22px`, `2.5px solid var(--border)`, `--shadow-sm`) with `#preloader-fill` animated via **GPU-composited `transform: scaleX(...)`** (`transform-origin: left center`).
- **Exit**: At `100%` (after `900ms` cubic ease-out + `140ms` pause), remove `is-loading`, add `is-done` (`transform: translateY(-104%)`, `transition: transform 0.65s var(--ease-curtain), visibility 0.65s var(--ease-curtain)`), store `sessionStorage.[YOUR_KEY_PREFIX]booted='1'`, and add `hero-ready` after `80ms`.

---

## 5. Sections & Interactive Features

### 1. Floating Navbar Dock
- Fixed top-centered pill (`.header-inner`, `border-radius: 999px`, `overflow: visible`, `--shadow-sm`).
- Left: `#nav-top-btn` up-arrow icon (expands from `width: 0` when `scrollY > 240`).
- Center: links `#about`, `#stack`, `#projects`, `#contact` (`data-nav-section`) with scrollspy `.is-active` yellow pill.
- Divider + Right (`.nav-right`):
  - GitHub & LinkedIn icon links.
  - **Palette Dropdown (`#palette-dropdown`)**: `#palette-toggle` button with a palette SVG icon + caret chevron opening `#palette-menu` (`Classic`, `Blueprint`, `Concrete`, `Marine Signal`, `Cobalt & Acid`), closing on outside click / Escape.
  - **Light/Dark Mode Toggle (`#theme-toggle`)**: moon/sun SVG button toggling `data-mode="dark"` for whichever palette is active.
- Bottom of dock: `.scroll-progress-track` (`2px` height) with `#scroll-progress-bar` animated via **GPU-composited `transform: scaleX(...)`** (`transform-origin: left center`).

### 2. Hero
- `.hero::before`: radial dot grid (`20px x 20px`) faded vertically via `mask-image`.
- 2-column grid (`minmax(0, 1fr) 312px`):
  - Left: `h1.hero-title` with `[YOUR_NAME] →` and 3D-flipping `#hero-stack-pill` cycling `HERO_FLIP_WORDS` every `3600ms` (pauses on hover, off-screen via `IntersectionObserver`, `document.hidden`, or `is-loading`). Intro paragraph, availability mono line, and `.hero-actions` (`Email: [YOUR_EMAIL]` / mobile `Email Me` + `Resume ↗`). On mobile (`<=760px`), `.hero-actions` is a `1fr 1fr` grid so `Email Me` and `Resume ↗` sit **side-by-side**.
  - Right: `figure.hero-portrait-card` (`border: 3px solid var(--border); box-shadow: var(--shadow-lg)`) with `[YOUR_PORTRAIT_FILE]` (`640x640`, `aspect-ratio: 1/1`) and caption `[YOUR_BRAND_TAG]` + `FULL-STACK` badge.

### 3. About
- `.section-header` (`data-reveal`) + `<div data-reveal style="--delay: 70ms;">` wrapping `.about-card` (`max-width: 780px`, `--shadow-md`, hover lift `-3px, -3px` matching `.timeline-card`):
  - `ABOUT_PARAGRAPH_1` and `ABOUT_PARAGRAPH_2`.
  - `<dl class="about-facts" data-reveal style="--delay: 140ms;">` 3-column grid (1-col on mobile) rendering `ABOUT_FACTS`.

### 4. Technical Stack
- `.sticker-groups` with 4 `.sticker-row` blocks (`data-reveal` staggered `40ms`, `90ms`, `140ms`, `190ms`), each showing a yellow `.sticker-category` badge and mono `.sticker-pill` tags.

### 5. Build Timeline / Projects
- `<ol class="timeline-list">` with vertical `3px` rail and horizontal ticks from numbered `.timeline-node` badges (`01`, `02`, `03`).
- Each `.timeline-item` (`data-reveal` staggered `40ms`, `110ms`, `180ms`) contains `.timeline-card` with title, status badge, description, tech tags, and `View Code ↗` link.

### 6. Contact (Web3Forms)
- Centered form (`max-width: 640px`, `--shadow-lg`) with `botcheck` honeypot, `Name*`, `Email*`, `Subject*`, `Message*` (`maxlength="500"` + live `0 / 500` counter, min 10 chars), inline validation, JSON `POST` to `https://api.web3forms.com/submit`, success summary panel with reset button, and `.contact-direct-bar` with `Copy` email button (`navigator.clipboard` + `textarea` fallback + `#copy-announcement` `aria-live`).

### 7. Footer & Password-Gated Prompt Page (`prompt.html` + `prompt.js`)
- Footer: `[YOUR_NAME] — [YOUR_ROLE]` on left; `GitHub`, `LinkedIn`, `Email`, `Prompt` (`data-prompt-link`), `Top ↑` on right.
- Clicking `Prompt` opens `#prompt-auth-modal` asking for `[YOUR_SECRET_PIN]` (also enforced by `#prompt-lock` on direct visits to `prompt.html`). On unlock (`sessionStorage.[YOUR_KEY_PREFIX]prompt_unlocked = '1'`), `prompt.html` fetches `prompt.md`, renders it to HTML, and provides **Copy Text** and **Copy .md** buttons with copy icons.

---

## 6. Performance & Lighthouse Verification Checklist

Target **100 Performance / 100 Accessibility / 100 Best Practices / 100 SEO**:
1. **Zero CLS (`0.000`)**: All page sections are inlined in `index.html`; fixed overlays (`.preloader`, `#cookie-banner`, `#prompt-auth-modal`) sit out of document flow; hero portrait has explicit `width="640" height="640"` and `aspect-ratio: 1 / 1`.
2. **Fast LCP**: `umar.webp` / `[YOUR_PORTRAIT_FILE]` is preloaded in `<head>` with `fetchpriority="high"`.
3. **Zero Render-Blocking JS/CSS**: Google Fonts uses `media="print" onload="this.media='all'"`; `main.js` uses `defer`.
4. **GPU-Composited Animations Only**: Animate `transform` (`scaleX`, `translateY`, `rotate`) and `opacity` instead of `width` or `top`/`left`.

### How to Test Locally
1. Serve the folder over HTTP (e.g., `npx serve` or VS Code Live Server).
2. Open `http://localhost:3000` in a **Chrome Incognito window** (`Ctrl + Shift + N`) so extensions don't skew results.
3. Open **DevTools (`F12`) → Lighthouse**, select **Mobile** (and **Desktop**), and run **Analyze page load** — or run `npx lighthouse http://localhost:3000 --view` from the terminal.
