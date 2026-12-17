# Kõnele A2 — Duolingo-Style Estonian A2 App (iPhone PWA) 🇪🇪

An iPhone-optimized, offline-first Progressive Web App built to take you smoothly from **A1 → A2 Estonian** through bite-sized Duolingo-style lessons, listening practice, spaced-repetition flashcards, and clear A2 grammar guides — featuring **Pääsu**, your Estonian barn swallow (*suitsupääsuke*) study buddy.

## Features
- **10 Progressive CEFR A2 Units (40 Lessons, ~230 Exercises)**:
  1. **Eile ja nädalavahetus** — Simple Past (*lihtminevik* regular `-si-`, irregular stems, `ei + -nud`)
  2. **Kodu ja mööbel** — Short Illative (`tuppa`, `koju`, `kööki`, `poodi`), `-s` vs `-l`, Postpositions (`peal`, `all`, `kõrval`, `ees`, `taga`)
  3. **Tahan, pean ja oskan** — Mastering `-ma` vs `-da` Infinitives
  4. **Poes ja restoranis** — Total vs Partial Object (*sihitis*), Negation Partitive, Plural Partitive (`õunu`, `tomateid`, `kingi`)
  5. **Tervis ja arsti juures** — Symptoms (`Mul valutab...`), `juurde/juures/juurest`, Imperative & Advice
  6. **Reisimine ja transport** — `ni-na-ta-ga` cases (`-ga`, `-ni`, `-ta`), duration `-ks`, tickets & directions
  7. **Töö ja vaba aeg** — Essive `-na` (`õpetajana`), work schedules, `tegelema + -ga`, hobbies
  8. **Võrdlemine ja arvamused** — Comparatives (`-m`), Superlatives (`kõige ...`), `kui`, expressing opinions
  9. **Unistused ja viisakus** — Conditional Mood (`-ks`: `tahaksin`, `kas te saaksite...`, `kui mul oleks...`)
  10. **Elukogemused ja eesti elu** — Present Perfect (*täisminevik* `olen käinud`), conjunctions (`sest`, `kuigi`, `aga`), Estonian culture
- **6 Interactive Duolingo-Style Exercise Types**: Word Bank sentence builder (accepting natural Estonian word order!), Multiple Choice, Fill-in-the-Blank, Tap-to-Match Pairs, Estonian Listening drills (normal & slow 🐢 speed via iOS `et-EE` voice), and Focused Typing with an Estonian letter bar (`õ ä ö ü š ž`) and forgiving diacritic hints.
- **Practice Hub (`Korda`)**: Auto-saved **Mistakes Review**, **90 A2 Smart Flashcards** with spaced repetition, **A2 Quick Blitz**, and a **Targeted Grammar Trainer** for A2 trouble spots.
- **Gamification & Reference**: Hearts (with optional Unlimited Hearts toggle), Daily XP Goal, Streak + 28-Day Activity Calendar, Free Explore toggle (unlock all 10 units), Dark Mode, searchable A2 Grammar Sheets & 90-word Dictionary, and JSON Backup/Restore.

## Install on Your iPhone (2 Easy Options)

### Option A: Permanent HTTPS URL (Recommended — works anywhere, offline too!)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) in your browser on Windows (or host on GitHub Pages).
2. Drag and drop this entire `konele-a2` folder onto the page.
3. Open the generated `https://...` URL in **Safari** on your iPhone.
4. Tap **Share** → **Add to Home Screen** → **Add**.
5. Launch **Kõnele A2** from your Home Screen — runs full-screen with its custom Estonian swallow icon and works 100% offline!

### Option B: Test Locally Over Wi-Fi
1. Double-click `Start-KoneleA2.bat` (or run `powershell -ExecutionPolicy Bypass -File .\start-server.ps1`).
2. Open the displayed `http://<your-PC-IP>:8085` URL in Safari on your iPhone (same Wi-Fi).
3. Tap **Share** → **Add to Home Screen**.
