# SK Rahamatulla — Personal Portfolio

A modern, responsive personal portfolio for **SK Rahamatulla**, AI Automation Intern at **FOSSYNC (FOSS Andhra)**. It highlights the internship journey, the tools being built with OpenCode and Python, and a practical skill set — all in a single static page with no build step.

Built with plain **HTML, CSS, and JavaScript**. Open `index.html` in a browser and it works.

> **Note:** The email address, GitHub, and LinkedIn links are placeholders. See [Customization](#customization) to replace them.

---

## Features

- **Single-page layout** with sticky glass navigation and a mobile hamburger menu.
- **Hero section** with a monogram profile card, animated avatar ring, floating tech chips, and a small terminal window.
- **About Me** with a quick-facts card and three working principles.
- **Internship Journey** as a four-phase timeline covering FOSSYNC onboarding, OpenCode, AI automation, and Python tooling.
- **Skills** grouped into four cards, plus scroll-triggered proficiency meters.
- **Contact** with email/GitHub/LinkedIn/location cards, a one-click copy-email button, and a validated form that opens the visitor's email app.
- **Thoughtful details:** scroll progress bar, active nav highlighting, fade-up reveals, back-to-top button, auto-updating footer year.
- **Accessible & responsive:** semantic landmarks, skip link, keyboard-friendly navigation, visible focus states, `prefers-reduced-motion` support, and layouts from 360px to wide desktop.
- **Zero dependencies** beyond the optional Google Fonts stylesheet (with system font fallbacks).

---

## Preview locally

No installation, server, or build tools required.

1. Download or clone this folder.
2. Double-click **`index.html`** (or right-click → *Open with* → your browser).

Optional: serve it locally for a more realistic URL:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .
```

Then visit `http://localhost:8000`.

---

## Project structure

```text
Rahamatullaportfolio/
├─ index.html   # Page structure and content
├─ style.css    # Theme, layout, animations, responsive rules
├─ script.js    # Navigation, reveals, meters, form validation, copy email
└─ README.md    # This file
```

---

## Customization

### 1. Personal details and links

Open `index.html` and search for `hello@example.com` and `your-username`.

| What to change | Where |
| --- | --- |
| Name, role, tagline | Hero section (`#home`), navbar brand, footer |
| Email address | Hero social link, contact card, copy button `data-copy`, and form `action` |
| GitHub URL | Hero social link and the GitHub contact card |
| LinkedIn URL | Hero social link and the LinkedIn contact card |
| Location | Contact card (`Andhra Pradesh, India`) |
| Timeline phases | The four `<article class="timeline-item">` blocks under `#journey` |
| Skills & meters | `.skills-grid` cards and the `.meter-fill` elements (change `data-value` and text) |
| Profile monogram | Every `SR` (navbar, hero avatar, about card) |

The contact form reads the email address from the first `mailto:` link on the page, so updating the visible email also updates where the form sends. Remember to change the copy button's `data-copy` attribute too.

### 2. Colors and typography

All design tokens live at the top of `style.css` in `:root`:

```css
--bg: #070b14;        /* page background */
--cyan: #22d3ee;      /* primary accent */
--violet: #a78bfa;    /* secondary accent */
--text: #e8eefc;      /* main text */
--muted: #93a3b8;     /* secondary text */
--font-display: "Sora", ...;
--font-body: "Inter", ...;
--font-mono: "JetBrains Mono", ...;
```

Change `--cyan`, `--violet`, and the `--grad` gradient to re-theme the whole site. The fonts are loaded from Google Fonts; remove those `<link>` tags to rely fully on system fonts and work offline.

### 3. Adding your real projects

The Journey timeline is the natural place for real internship work. Replace each card's title and description with concrete outcomes — for example, the name of a Python tool, what it automates, and a link to its repository. Keep the tag lists short and honest.

If you later want a dedicated **Projects** section, duplicate a `.skill-card` block, give it an `id`, and add a matching link to both navigation lists.

### 4. Contact form behavior

This is a static site, so the form does **not** store data or send email from a server. On submit, JavaScript validates the fields and opens the visitor's default mail client with a pre-filled message (`mailto:`).

For a real inbox submission without a backend, swap the submit handler for a service such as:

- [Formspree](https://formspree.io/) — point the form `action` at your endpoint and remove the custom submit handler.
- [Netlify Forms](https://docs.netlify.com/forms/setup/) — add `data-netlify="true"` and deploy on Netlify.
- [Web3Forms](https://web3forms.com/) — a free access-key based option.

---

## Deployment

Because everything is static, any static host works.

**GitHub Pages**

1. Create a repository and push these files to the `main` branch.
2. Go to **Settings → Pages** and set the source to `Deploy from a branch → main → / (root)`.
3. Your site becomes available at `https://<username>.github.io/<repository>/`.

**Netlify** — drag the folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

**Vercel** — import the repository and deploy with the default settings.

No environment variables or build commands are needed.

---

## Accessibility notes

- Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` landmarks.
- “Skip to content” link for keyboard users.
- All icon-only links and buttons have `aria-label` text.
- Form errors are announced and linked visually to their fields; status updates use `aria-live`.
- Decorative visuals are hidden from assistive technology.
- Motion is reduced automatically when the visitor enables `prefers-reduced-motion`.

---

## License

This project is free to use and adapt for your own portfolio. Add an MIT license file if you plan to publish it as open source.

---

Made for **SK Rahamatulla** — AI Automation Intern at **FOSSYNC (FOSS Andhra)**.
