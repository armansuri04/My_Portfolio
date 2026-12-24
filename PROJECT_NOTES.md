# My Portfolio — Project Handoff Notes

Use this file to continue seamlessly on another PC (Office ↔ Home) with VS Code & Antigravity.  
At home, open the cloned folder and tell Antigravity: **"Read `PROJECT_NOTES.md` and continue from here."**

## Reference & Goal
- **Ideal / Reference Site:** https://portfolio.abhirai2006.workers.dev/ (Abhishek Rai A — dark-slate editorial chapter-based portfolio)
- **GitHub Repo:** https://github.com/armansuri04/My_Portfolio *(moved from `itmdhabibullah/My_Portfolio`)*
- **Deployment Target:**
  - **Now:** GitHub Pages (`main` branch, zero build step)
  - **Future Migration:** Clean HTML5/CSS3/JS so it migrates easily to **cPanel** (`public_html`) or **WordPress** (`header.php`, `front-page.php`, `footer.php`)
- **Tech Stack:** Pure HTML5 + CSS3 + Vanilla JavaScript (zero build step, zero framework lock-in, relative paths)

## File Structure (Active Portfolio)
- `index.html` — Semantic chapter layout (`Chapter 00` → `Chapter 07`), modals, floating bottom dock, `Ctrl+K` command palette
- `css/style.css` — Design system (`#0b1220` dark slate + blue/emerald accents, `oklch` enhancement + light theme toggle, `Bebas Neue` / `Space Grotesk` / `Inter` / `JetBrains Mono` / `Caveat`, film grain, cursor glow, scroll progress, responsive breakpoints, `prefers-reduced-motion`)
- `js/data.js` — **Single source of truth**, already populated with **Arman Suri's** real profile, skills, education, projects, email, GitHub (`armansuri04`), and portrait (`photo.webp` / `photo.jpg` fallback)
- `js/main.js` — Hydrates DOM from `js/data.js` + all interactive logic (theme toggle, live GitHub API with 10m cache & fallback, project filters & case-study modal, offline Ask-Me assistant, 3D shelf, terminal email decrypt & mailto form, floating dock, `Ctrl+K` command palette)
- `photo.webp` / `photo.jpg` — Existing portrait images used by the Hero section
- `assets/README.md` — Drop `resume.pdf`, `og-cover.jpg`, or project screenshots here
- *Legacy files kept untouched in root:* `style.css`, `script.js`, `README.md`, `gitcode/gitcode.txt`

## Current Status (Done)
- [x] Full chapter-based portfolio UI & all interactive features built
- [x] Resolved merge conflict in `index.html` (from merging `c9fab3f` and `754be66`)
- [x] Populated `js/data.js` with real Arman Suri content from `754be66` (Smart Cradle, Office Router Build, PBX Migration, Pi-hole Docker, Active Directory, IST ECE education, Advance Group role, `ar016844@gmail.com`, `armansuri04`, `photo.webp`)
- [ ] Not yet visually verified in a live browser (`chrome_devtools` and `node` were unavailable in the office session)

## Next Steps (TODO at Home)
1. **Preview in browser:**
   - Double-click `index.html` OR run `python -m http.server 8000` → open `http://localhost:8000`
   - Verify portrait (`photo.webp`), desktop & mobile responsiveness, Dark/Light toggle, Case Study modal, Ask Assistant, Terminal decrypt, Dock, and `Ctrl+K`
2. **Optional XAMPP preview (separate from existing DB):**
   - Copy `index.html`, `photo.webp`, `photo.jpg`, `css/`, `js/`, `assets/` into `C:\xampp\htdocs\my-portfolio\`
   - Start Apache → open `http://localhost/my-portfolio/`
3. **Polish details in `js/data.js`:**
   - Add LinkedIn / Facebook / Instagram links if desired
   - Add Resume PDF (`assets/resume.pdf`) and update `resumeUrl`
   - Adjust Focus & Lab Notes cards (`sideQuest.items`) to personal favorites (books, anime, tools, labs)
   - Decide whether to remove old unused root `style.css` / `script.js` after previewing
4. **Update git remote URL (optional, stops redirect message):**
   ```powershell
   git remote set-url origin https://github.com/armansuri04/My_Portfolio.git
   ```
5. **Optional upgrades:**
   - Connect contact form to Formspree / Web3Forms / PHP+MySQL / WordPress Contact Form 7
   - Upload to cPanel `public_html` or convert to WordPress theme

## Quick Sync Workflow (Office ↔ Home)
```powershell
# First time at home:
git clone https://github.com/armansuri04/My_Portfolio.git

# Before starting work:
git pull

# After finishing work:
git add .
git commit -m "Update portfolio"
git push
```
