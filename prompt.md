# Complete Build Prompt — Umar Neo-Brutalist Portfolio Website

Use the following specification to build a **100% exact replica** of this static Neo-Brutalist portfolio website using vanilla HTML5, CSS3, and ES5/ES6-compatible vanilla JavaScript (no frameworks, no build step).

---

## 1. File Structure & Architecture

Create the following files in the project root:

```text
.
├── index.html
├── styles.css
├── main.js
├── umar.webp                 # 640x640 portrait image
└── sections/
    ├── navbar.html
    ├── hero.html
    ├── about.html
    ├── stack.html
    ├── projects.html
    ├── contact.html
    └── footer.html
```

- `index.html` must include placeholders `<div data-include="sections/<name>.html"></div>` for `navbar`, `hero`, `about`, `stack`, `projects`, `contact`, and `footer`.
- `main.js` fetches all `[data-include]` partials in parallel via `fetch()`, replaces `slot.outerHTML = html`, and then initializes all interactive features.
- If `fetch()` fails (e.g., opened over `file://`), remove `is-loading`, mark `#preloader` as `is-done`, and render a centered `.about-card` notice inside `#main-content` instructing the user to open with VS Code Live Server or `npx serve`.

---

## 2. Design System & CSS Tokens (`styles.css`)

### Fonts
Load Google Fonts in `index.html`:
- `Inter`: weights `400, 600, 700, 900`
- `JetBrains Mono`: weights `400, 700`

### Light Theme (`:root`)
- `--bg`: `#FAF7F0`
- `--surface`: `#FFFFFF`
- `--ink`: `#0A0A0A`
- `--ink-body`: `#333333`
- `--muted`: `#5C5C5C`
- `--accent`: `#FFE600`
- `--accent-ink`: `#0A0A0A`
- `--danger`: `#D9381E`
- `--border`: `#0A0A0A`
- `--border-soft`: `rgba(10, 10, 10, 0.16)`
- `--border-dashed`: `rgba(10, 10, 10, 0.24)`
- `--dot-color`: `rgba(10, 10, 10, 0.24)`
- `--shadow-color`: `#0A0A0A`

### Dark Theme (`html[data-theme="dark"]`)
- `--bg`: `#0D0D0D`
- `--surface`: `#161616`
- `--ink`: `#FAF7F0`
- `--ink-body`: `#D6D2C9`
- `--muted`: `#9A968E`
- `--accent`: `#FFE600`
- `--accent-ink`: `#0A0A0A`
- `--danger`: `#FF6B57`
- `--border`: `#FAF7F0`
- `--border-soft`: `rgba(250, 247, 240, 0.18)`
- `--border-dashed`: `rgba(250, 247, 240, 0.26)`
- `--dot-color`: `rgba(250, 247, 240, 0.18)`
- `--shadow-color`: `#3A3A3A`

### Shared Tokens
- `--shadow-sm`: `3px 3px 0 var(--shadow-color)`
- `--shadow-md`: `5px 5px 0 var(--shadow-color)`
- `--shadow-lg`: `8px 8px 0 var(--shadow-color)`
- `--font-sans`: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif`
- `--font-mono`: `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
- `--container-max`: `960px`
- `--ease-snap`: `cubic-bezier(0.22, 1, 0.36, 1)`
- `--ease-curtain`: `cubic-bezier(0.76, 0, 0.24, 1)`

### Global & Primitives
- `html`: `font-size: 16px; scroll-behavior: smooth;` with antialiased font smoothing.
- `::selection`: `background-color: var(--accent); color: var(--accent-ink);`
- Focus visible on `a` and `button`: `outline: 2.5px solid var(--ink); outline-offset: 3px;`
- `.skip-link`: `SKIP TO CONTENT` fixed off-screen (`left: -9999px`) until focused (`left: 16px; top: 12px`), yellow accent background, `2px solid var(--border)`, `--shadow-sm`.
- `.page-container`: `max-width: 960px; margin-inline: auto; padding-inline: 28px;` (`20px` on `<=760px`).
- `.nb-btn`: `padding: 11px 18px; border: 2.5px solid var(--border); box-shadow: 4px 4px 0 var(--shadow-color); font-weight: 700; font-size: 0.875rem;`
  - Hover (pointer devices `@media (hover: hover) and (pointer: fine)`): `translate(2px, 2px)`, `box-shadow: 2px 2px 0 var(--shadow-color)`.
  - Active: `translate(4px, 4px)`, `box-shadow: 0 0 0 var(--shadow-color)`.
  - `.nb-btn-primary`: `background-color: var(--accent); color: var(--accent-ink);`
  - `.nb-btn-secondary`: `background-color: var(--surface); color: var(--ink);`

---

## 3. `index.html` Head, Theme Init & Preloader

- **Title**: `Umar — Full-Stack Developer (MERN · PERN · ASP.NET · Next.js)`
- **Meta**: SEO description, `theme-color` (`#FAF7F0`), canonical URL, Open Graph & Twitter card tags, and an inline Neo-Brutalist SVG favicon (yellow rounded square with black offset shadow and bold `U`).
- **Inline `<head>` script** (runs synchronously before first paint):
  1. Reads `localStorage.getItem('umar_theme')` or falls back to `prefers-color-scheme: dark`. If dark, sets `data-theme="dark"` on `<html>` and updates `meta[name="theme-color"]` to `#0D0D0D`.
  2. Checks `prefers-reduced-motion: reduce`; if true, exits early.
  3. Adds `nb-anim` class to `<html>`.
  4. Checks `sessionStorage.getItem('umar_booted') === '1'`. If already booted, adds `hero-ready` and `skip-preloader` to `<html>`. Otherwise adds `is-loading` to `<html>` and sets a `2200ms` fail-safe timeout to remove `is-loading`, add `hero-ready`, and add `is-done` to `#preloader`.
- **Preloader (`#preloader`)**:
  - Full-screen overlay (`z-index: 9999`), shown only when `html.nb-anim:not(.skip-preloader)`.
  - `.preloader-box` (`max-width: 400px`, `--shadow-lg`) with:
    - Dark top bar (`--ink` bg, `--accent` text): `UMAR.DEV // LOADING` on left, `#preloader-percent` (`000%`, `tabular-nums`) on right.
    - Body: `UMAR` (`1.375rem`, weight `900`) + `#preloader-status` (`INITIALIZING...` -> `LOADING STACK...` at 45% -> `READY.` at 90%), and a `20px` tall progress track with `#preloader-fill` (`--accent` fill).
  - Animates over `700ms` using cubic ease-out (`1 - Math.pow(1 - raw, 3)`). `120ms` after reaching 100%, removes `is-loading`, adds `is-done` to `#preloader` (curtain slides up `translateY(-104%)` over `460ms`), sets `sessionStorage.setItem('umar_booted', '1')`, and adds `hero-ready` after `80ms`.
- Include `<div id="copy-announcement" class="sr-only" role="status" aria-live="polite"></div>` at the bottom of `<body>`.

---

## 4. Centralized Config (`main.js` -> `SITE_CONFIG`)

Hydrate all `[data-email-link]`, `[data-email-text]`, `[data-email-label]`, `[data-copy-email]`, `[data-github-link]`, `[data-linkedin-link]`, `[data-resume-link]`, and `[data-repo-index]` elements from `SITE_CONFIG`:
- `email`: `'umar@example.com'`
- `github`: `'https://github.com/umar'`
- `linkedin`: `'https://www.linkedin.com/in/umer-%E2%80%8E-0b61b7292/'`
- `resumeUrl`: `'https://drive.google.com/file/d/1nCW730J0juIX9MiNbRnl-KzfY89dXq5N/view?usp=drive_link'`
- `repos`: 3-item array of repo URLs (`01`, `02`, `03`)
- `web3formsKey`: `'1dad9bfb-a81c-4ee4-be6e-0850b4dc519f'`

---

## 5. Sections Content & Exact Behavior

### 1. Navbar (`sections/navbar.html`)
- Fixed top-centered floating pill dock (`.header-inner`, `border-radius: 999px`, `box-shadow: 4px 4px 0 var(--shadow-color)`, `overflow: hidden`).
- Left: `#nav-top-btn` (up-arrow SVG). Hidden by default (`width: 0; opacity: 0; tabindex="-1"`). Smoothly expands (`is-shown`, `width: 34px; tabindex="0"`) when `scrollY > 240`.
- Center (`nav.nav-center`): links to `#about` (`About`), `#stack` (`Stack`), `#projects` (`Projects`), `#contact` (`Contact`), each with `data-nav-section`. Active section (top `<= 160px`) gets `.is-active` (yellow pill with border).
- Divider: `1.5px x 18px` vertical line.
- Right (`.nav-right`): GitHub icon link, LinkedIn icon link, and `#theme-toggle` button (moon SVG in light mode, sun SVG in dark mode; updates `aria-pressed`, `aria-label`, `title`, `meta[name="theme-color"]`, and `localStorage.umar_theme`).
- Bottom of dock: `.scroll-progress-track` (`2px` height) with `#scroll-progress-bar` whose width updates on scroll/resize to `(scrollTop / (scrollHeight - innerHeight)) * 100%`.

### 2. Hero (`sections/hero.html`)
- Full-width `.hero` with subtle radial dot grid (`20px x 20px` dots faded vertically via `mask-image`).
- `.hero-grid`: 2 columns (`minmax(0, 1fr) 312px`, `gap: 48px`).
- Left (`.hero-copy`):
  - `h1.hero-title` (`data-hero-reveal`, `--delay: 90ms`): `Umar →` followed by `.hero-flip-stage` (`perspective: 900px`) containing `#hero-stack-pill.hero-mern-rect` (`MERN`).
  - **3D Flip Pill**: Cycles `['MERN', 'PERN', 'ASP.NET', 'Next.js']` every `3600ms` using `is-flip-out` (`rotateX(88deg)`, `140ms`) -> swap text & `is-flip-prep` (`rotateX(-88deg)`, `transition: none`) -> reflow -> remove `is-flip-prep`. Pauses when hovered, when `#hero` is off-screen (`IntersectionObserver`), when `document.hidden`, or while `is-loading`. Initial entrance uses `@keyframes nb-tilt-pop` (`460ms` at `180ms` delay). Tilted `-2.5deg`.
  - `.hero-intro` (`--delay: 160ms`): `"I build end-to-end web applications across MERN, PERN, Next.js, and ASP.NET Core, focusing on REST API design, relational and NoSQL schema modeling, authentication flows, and clean frontend interfaces."`
  - `.hero-meta` (`--delay: 195ms`): `"Open to Remote & On-Site roles"`
  - `.hero-actions` (`--delay: 230ms`):
    - Primary button (`mailto:`): Desktop label `Email: umar@example.com`, Mobile (`<=760px`) label `Email Me`.
    - Secondary button (`.nb-btn-resume`): `Resume ↗` (`target="_blank" rel="noopener noreferrer"`).
- Right (`--delay: 170ms`):
  - `figure.hero-portrait-card` (`border: 3px solid var(--border); box-shadow: var(--shadow-lg)`): `umar.webp` (`640x640`, `aspect-ratio: 1/1`, `object-fit: cover; object-position: center top`) + `figcaption` showing `UMAR.DEV` and yellow badge `FULL-STACK`. Hover lifts `-3px, -3px` with `11px 11px 0` shadow.

### 3. About (`sections/about.html`)
- `.section-header` (`data-reveal`): Title `About`, Subtitle `Background, engineering focus, and what I bring to a team.`
- Wrapper `<div data-reveal style="--delay: 70ms;">` containing `.about-card` (`max-width: 780px; margin-inline: auto; padding: 34px 36px; border: 2.5px solid var(--border); box-shadow: var(--shadow-md)` and hover lift `-3px, -3px` / `8px 8px 0` shadow matching `.timeline-card`):
  - Two paragraphs in `.about-body`:
    1. `"I’m Umar, a 5th-semester Computer Science student focused on building practical, maintainable full-stack web applications—from database schema design and REST APIs to clean, responsive user interfaces."`
    2. `"I work across JavaScript and TypeScript stacks (MERN, PERN, Next.js) as well as ASP.NET Core with C# and SQL Server, prioritizing clear architecture, solid authentication flows, and code that is easy for a team to read and extend."`
  - `<dl class="about-facts" data-reveal style="--delay: 140ms;">` (3-column grid on desktop, 1-column on mobile, top border `2px solid var(--border-soft)`):
    - `Education`: `BS CS · 5th Semester`
    - `Focus`: `Full-Stack & Backend`
    - `CGPA`: `3.122`

### 4. Technical Stack (`sections/stack.html`)
- `.section-header` (`data-reveal`): Title `Technical Stack`, Subtitle `Languages, frameworks, databases, and tools I work with daily.`
- `.sticker-groups` (top & bottom `2px solid var(--border)`, rows separated by `1.5px dashed var(--border-dashed)`):
  - 4 `.sticker-row` items with staggered `data-reveal` (`40ms`, `90ms`, `140ms`, `190ms`), each a 2-column grid (`196px minmax(0, 1fr)` on desktop, `1fr` on mobile):
    1. **Frontend**: `React`, `Next.js`, `JavaScript (ES6+)`, `TypeScript`, `HTML5`, `CSS3`, `Tailwind CSS`
    2. **Backend**: `Node.js`, `Express.js`, `ASP.NET Core`, `C#`, `REST APIs`
    3. **Database**: `MongoDB`, `Mongoose`, `PostgreSQL`, `SQL Server`
    4. **Tools & Workflow**: `Git`, `GitHub`, `Postman`, `VS Code`, `Linux`
- `.sticker-category`: yellow badge (`--shadow-sm`); `.sticker-pill`: mono pill (`3px 3px 0` shadow, turns yellow and lifts `-2px, -2px` on hover).

### 5. Build Timeline / Projects (`sections/projects.html`)
- `.section-header` (`data-reveal`): Title `Build Timeline`, Subtitle `What I am actively building and practicing right now.`
- `<ol class="timeline-list">` with a continuous `3px` vertical line on the left (`left: 14px`) and horizontal connector ticks from each `.timeline-node` (`31x31px` square).
- 3 `.timeline-item` entries (`data-reveal` at `40ms`, `110ms`, `180ms`):
  1. Node `01` (yellow), Status `In Progress` (yellow), Title `Authentication & RBAC Boilerplate`, Desc: `"Implementing secure JWT access/refresh token rotation, password hashing with bcrypt, and role-based route protection in Express and React."`, Tags: `Express.js`, `JWT`, `bcrypt`, `React`, Link: `View Code ↗` (`data-repo-index="0"`).
  2. Node `02` (yellow), Status `In Progress` (yellow), Title `RESTful Inventory & Booking API`, Desc: `"Designing normalized MongoDB schemas with Mongoose validation, pagination, filtering, and centralized error middleware."`, Tags: `MongoDB`, `Mongoose`, `Express.js`, `REST APIs`, Link: `View Code ↗` (`data-repo-index="1"`).
  3. Node `03` (`.timeline-node-neutral`, surface bg), Status `Ongoing` (`.timeline-status-neutral`, bg color), Title `Full-Stack CRUD & State Synchronization`, Desc: `"Connecting React frontends to Express backends with optimistic UI updates, loading states, and clean form validation."`, Tags: `React`, `Next.js`, `Express.js`, `REST APIs`, Link: `View Code ↗` (`data-repo-index="2"`).
- Hover on `.timeline-item` scales node (`1.06`) and inverts colors; `.timeline-card:hover` lifts `-3px, -3px` with `8px 8px 0` shadow.

### 6. Contact (`sections/contact.html`)
- Centered layout (`max-width: 640px`).
- `.contact-centered-head` (`data-reveal`): Title `Let’s build something.`, Desc `"Open to junior full-stack, backend, and internship opportunities. Send a message below or reach out directly."`
- `.contact-form-card` (`data-reveal style="--delay: 80ms;"`, `--shadow-lg`):
  - `#contact-form` (`novalidate`) with hidden Web3Forms honeypot `<input type="checkbox" name="botcheck" class="sr-only" ... />`.
  - Fields:
    - 2-column row: `Name*` (`#contact-name`, placeholder `Ali Khan`) and `Email*` (`#contact-email`, placeholder `you@company.com`).
    - `Subject*` (`#contact-subject`, placeholder `Junior Developer Opportunity`).
    - `Message*` (`#contact-message`, `maxlength="500"`, live `#message-counter` `0 / 500`, min 10 chars).
  - Validation on submit: highlights invalid fields with `.is-invalid` (`--danger` border & `3px 3px 0` shadow) and focuses first invalid field; clears on `input`.
  - Submits JSON `POST` to `https://api.web3forms.com/submit` with `access_key`, `from_name: 'Umar Portfolio'`, `name`, `email`, `subject`, `message`. Disables submit button (`Sending...`) during request.
  - On success: hides form (`.is-hidden`), shows `#contact-success` (`.is-visible`) with `MESSAGE SENT` badge, `Thanks for reaching out.`, `<pre id="success-summary">` showing sender/subject/message, and `Send Another Message` reset button.
  - On error: shows `#form-banner-error` with fallback `mailto:` link.
- `.contact-direct-bar` (`data-reveal style="--delay: 130ms;"`): email link + inline `Copy` button (`data-copy-email`, copies via `navigator.clipboard` with `textarea` `execCommand('copy')` fallback, toggles to `Copied!` for 2s and updates `#copy-announcement`) + `/` + `GitHub ↗` + `/` + `LinkedIn ↗`.

### 7. Footer (`sections/footer.html`)
- Top border `2px solid var(--border)`.
- Left: `Umar — Full-Stack Developer`
- Right: `GitHub`, `LinkedIn`, `Email`, `Top ↑` (`#top`).

---

## 6. Entrance Animations, Responsive & Print Rules

- **Scroll Reveals**: `html.nb-anim [data-reveal]` starts at `opacity: 0; transform: translateY(22px)` and transitions (`440ms var(--ease-snap)`, `transition-delay: var(--delay, 0ms)`) to `opacity: 1; transform: translateY(0)` when `.is-visible` is added by `IntersectionObserver` (`threshold: 0.12, rootMargin: '0px 0px -32px 0px'`). Hero elements use `[data-hero-reveal]` (`translateY(20px)`, `420ms`) triggered by `html.nb-anim.hero-ready`.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Disables smooth scroll and forces `transition-duration` and `animation-duration` to `0.01ms !important`.
- **Mobile (`@media (max-width: 760px)` & `360px`)**: Portrait moves above hero copy (`order: -1`, `210px` wide, caption hidden), hero buttons become a 2-column grid with Resume spanning full width, `.about-facts`, `.sticker-row`, and `.form-row-2` stack to 1 column, and timeline indentation tightens (`padding-left: 42px`).
- **Print (`@media print`)**: Hides navbar, preloader, skip link, hero actions, contact form card, inline copy button, and footer links; forces white background, black text, no shadows, and `opacity: 1` on all reveal targets.
