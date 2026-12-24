# My Portfolio — Project Handoff Notes

Use this file to continue seamlessly on another PC (Office ↔ Home) with VS Code & Antigravity.  
At home, open the cloned folder and tell Antigravity: **"Read `PROJECT_NOTES.md` and continue from here."**

## Reference & Goal
- **Ideal / Reference Site:** https://portfolio.abhirai2006.workers.dev/ (Abhishek Rai A — dark-slate editorial chapter-based portfolio)
- **GitHub Repo:** https://github.com/itmdhabibullah/My_Portfolio
- **Deployment Target:**
  - **Now:** GitHub Pages (`main` branch, zero build step)
  - **Future Migration:** Must remain clean and easy to move to **cPanel** (`public_html`) or **WordPress** (convert `<header>`, `<main>`, `<footer>` into `header.php`, `front-page.php`, `footer.php` and enqueue CSS/JS)
- **Tech Stack:** Pure HTML5 + CSS3 + Vanilla JavaScript (zero build step, zero framework lock-in, relative paths)

## File Structure
- `index.html` — Semantic chapter layout (`Chapter 00` → `Chapter 07`), modals, floating bottom dock, `Ctrl+K` command palette
- `css/style.css` — Design system (`#0b1220` dark slate + `#3b9eff` blue / `#22c55e` emerald accents, `oklch` enhancement + light theme toggle, `Bebas Neue` / `Space Grotesk` / `Inter` / `JetBrains Mono` / `Caveat`, film grain, cursor glow, scroll progress, responsive breakpoints, `prefers-reduced-motion`)
- `js/data.js` — **Single source of truth** for ALL editable personal content (meta, profile, hero stats, origin story, skill tiers, projects, GitHub fallback, assistant, side quest shelf, terminal contact)
- `js/main.js` — Hydrates DOM from `js/data.js` + all interactive logic:
  - Dark/Light theme toggle with wipe animation & `localStorage` persistence
  - Live GitHub API sync for `itmdhabibullah` (10-min `localStorage` cache + refresh button + rate-limit fallback)
  - Projects category filter + featured banner + clickable Case Study modal
  - Local grounded Ask-Me assistant (offline, reads directly from `js/data.js`)
  - Side Quest 3D-tilt shelf with category filters
  - Interactive terminal contact (`cat contact.sh` decrypt + copy email + `./transmit.sh` mailto draft)
  - Floating bottom dock with active section highlighting via `IntersectionObserver`
  - `Ctrl+K` / `⌘K` Command Palette with keyboard navigation
- `assets/README.md` — Drop `profile.jpg`, `resume.pdf`, `og-cover.jpg`, and project screenshots here
- `gitcode/gitcode.txt` — Original starter git commands (left untouched)

## Current Status (Done)
- [x] Full portfolio UI & all interactive features built
- [x] Static validation passed: CSS brace balance (`289/289`), JS delimiter balance, zero duplicate HTML IDs, all asset paths exist, all `main.js` DOM `#id` selectors verified
- [ ] Not yet visually verified in a live browser (`chrome_devtools` and `node` were unavailable in the office session)
- [ ] Placeholder content still in `js/data.js` — ready to be replaced with real personal info

## Next Steps (TODO at Home)
1. **Preview in browser:**
   - Double-click `index.html` OR run `python -m http.server 8000` → open `http://localhost:8000`
   - Check desktop & mobile responsiveness, Dark/Light toggle, Case Study modal, Ask Assistant, Terminal decrypt, Dock, and `Ctrl+K`
2. **Optional XAMPP preview (keep separate from existing DB):**
   - Copy `index.html`, `css/`, `js/`, `assets/` into `C:\xampp\htdocs\my-portfolio\`
   - Start Apache → open `http://localhost/my-portfolio/` (does not touch any existing database)
3. **Personalize `js/data.js`:**
   - Real name, role, location, bio, languages, education/experience
   - S / A / B tier skills
   - Real projects (title, summary, problem/solution/trade-offs, metrics, GitHub/live URLs)
   - Email, LinkedIn, Facebook, Instagram, and Resume URL (or `assets/resume.pdf`)
   - Profile photo (`assets/profile.jpg`)
   - Side Quest shelf items (Anime / Books / Tools / or remove if unused)
4. **Optional upgrades:**
   - Connect contact form to Formspree / Web3Forms / PHP+MySQL / WordPress Contact Form 7
   - Convert to WordPress custom theme or upload straight to cPanel `public_html`
   - Enable GitHub Pages on `main` branch (`Settings → Pages`)

## Quick Sync Workflow (Office ↔ Home)
```powershell
# First time at home:
git clone https://github.com/itmdhabibullah/My_Portfolio.git

# Before starting work:
git pull

# After finishing work:
git add .
git commit -m "Update portfolio"
git push
```
