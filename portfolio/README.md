# Personal E-Portfolio Website

**Project Title:** Design and Development of a Responsive Personal Portfolio Website
**Owner:** Prince Errol Modimel M. Raymundo (Nickname: **B2**)
**Degree:** Bachelor of Science in Computer Engineering — Sultan Kudarat State University (SKSU), Isulan Campus
**Tagline:** *“Turning Ideas into Innovation, One Line of Code at a Time.”*

A complete, modern, professional, fully responsive **single-page personal e-portfolio** built with **HTML5, CSS3, and Vanilla JavaScript**. No frameworks, no build step, no unnecessary dependencies. (Optional: Font Awesome icons via CDN; the site still works offline, icons simply won't render without internet.)

---

## Folder Structure

```
portfolio/
│
├── index.html                  # Complete semantic HTML5 structure (all sections)
├── css/
│   └── style.css               # All styling, animations, responsive layouts, dark mode
├── js/
│   └── script.js               # All interactive JavaScript features
├── images/
│   ├── profile.jpg             # Profile photo placeholder (replace)
│   ├── taxcycle.jpg            # Project 1 screenshot placeholder (replace)
│   ├── logic-gates.jpg         # Project 2 screenshot placeholder (replace)
│   ├── birthday-website.jpg    # Project 3 screenshot placeholder (replace)
│   └── certificate-placeholder.svg  # Certificate image placeholder (replace)
├── documents/
│   └── resume.pdf              # Curriculum Vitae PDF (downloadable)
└── README.md                   # This file
```

---

## Sections

1. **Home / Hero** — name, circular profile photo, title, intro, tagline, **View My Portfolio** + **Download My Resume** CTAs, social icons, subtle animated background, **typing animation** (Computer Engineering Graduate / Aspiring Web Developer / Technology Enthusiast / Future IT Professional).
2. **About Me** — biography, education, internship, hobbies, career goals, personal mission; two-column layout with photo.
3. **My Skills** — **Technical** (HTML, CSS, JavaScript, PHP, MySQL, C++, Computer Hardware Troubleshooting, Computer System Servicing, Microsoft Office, Basic Networking) and **Soft** (Communication, Leadership, Teamwork, Problem-Solving, Time Management, Adaptability, Creativity, Critical Thinking) cards with icons + **animated progress bars**; levels are **editable** (`data-level`), conservative defaults, no expert claims.
4. **Educational Background** — vertical timeline: Esperanza Central School; Esperanza National High School (JHS); Esperanza National High School (SHS); BS Computer Engineering, SKSU Isulan Campus; placeholder years/dates.
5. **My Projects** — 3 project cards + **filtering by category** + **interactive details modal** + View Project / View Details:
   - TAXCYCLE – An Innovative Tricycle Metering System for Fair Fare Monitoring (ESP32, GPS NEO-M8N, C/C++, GLCD 128×64, DS3231 RTC)
   - Interactive Logic Gates Learning System (HTML, CSS, JavaScript)
   - Interactive Birthday Invitation Website (HTML, CSS, JavaScript)
6. **Achievements & Certifications** — certificate-style cards + editable image placeholders:
   - Civil Service Professional Eligibility – Passer
   - NC II Computer Systems Servicing
   - Computer Engineering Degree – Sultan Kudarat State University
   - Leadership: Former Grade 11 SSLG Representative; Former STEPP Club Vice President; Former Public Information Officer; Former ICpEP.SE Computer Engineering 4th Year Representative
7. **Professional Experience** — **Globe Telecom RSC – Davao**, Intern / On-the-Job Trainee; editable placeholder; no invented tasks.
8. **Resume / Curriculum Vitae** — profile, education, technical skills, internship, certifications, achievements, contact; **Download My Resume (PDF)**; downloadable Curriculum Vitae at `documents/resume.pdf`.
9. **Contact Me** — email, contact number, location (Municipality/City), Facebook, LinkedIn, GitHub; **form** (Full Name, Email Address, Subject, Message, Submit) with **JavaScript validation**; front-end demo message; **no false “email sent” claim**.

---

## Required JavaScript Features (all working)

1. Responsive **hamburger navigation menu**
2. **Dark Mode / Light Mode** toggle (persisted in `localStorage`, respects system preference)
3. **Animated skill progress bars** (scroll-triggered)
4. **Typing animation** in hero
5. **Smooth scrolling** navigation + active-link indicator
6. **Contact form validation**
7. **Scroll-to-top** button
8. **Project filtering by category**
9. **Interactive project details modal** (Esc to close, focus trap, overlay close)
10. **Scroll-triggered reveal animations** (respects `prefers-reduced-motion`)

No nonfunctional buttons; no unfinished JavaScript.

---

## Technical Requirements

- **HTML5** semantic structure
- **CSS3** styling, animations, responsive layouts (flexbox/grid, media queries, responsive typography)
- **Vanilla JavaScript** (no frameworks)
- **PHP / MySQL** not used (no backend needed; contact form is a front-end demonstration)
- Icons: **Font Awesome 6** (CDN) — *“Use Lucide icons or Font Awesome icons where appropriate.”*
- Responsive on **desktop, laptop, tablet, Android, iPhone**
- Performance: no frameworks, lazy-loaded images, clean reusable CSS, proper `<title>` + meta description, accessible colors/readable fonts, working nav links
- Skip link, ARIA labels, keyboard support, `prefers-reduced-motion`

---

## How to Run Locally (VS Code + Browser)

You do **not** need Node.js, PHP, MySQL, or any build tool. No internet is required except to load Font Awesome icons from a CDN.

### Option A — VS Code Live Server (recommended)

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Open this `portfolio/` folder in VS Code (**File → Open Folder**).
3. Install the **Live Server** extension (`ritwickdey.LiveServer`).
4. Right-click `index.html` → **Open with Live Server**, or click **Go Live** in the status bar.
5. The site opens in your browser at `http://127.0.0.1:5500`.

### Option B — Open file directly

1. Open `portfolio/index.html` in Chrome, Edge, Firefox, or Safari.
2. Works offline. (Font Awesome icons need internet; everything else still works.)

### Option C — Simple Python server (optional)

```bash
cd portfolio
python -m http.server 8000
# open http://localhost:8000
```

> **Why Live Server?** It auto-reloads on save and serves files over `http://`, avoiding `file://` restrictions. The site itself has no server-side requirements.

---

## Testing Checklist

- [ ] All nav links smooth-scroll to the correct section; active indicator updates
- [ ] Hamburger menu opens/closes on small screens; Escape closes; link click closes
- [ ] Dark / light toggle works and persists after refresh
- [ ] Skill bars animate when scrolled into view; `data-level` edits change them
- [ ] Typing animation cycles; disabled with reduced motion
- [ ] Project filters show/hide correctly; “No projects match” appears when appropriate
- [ ] View Details opens modal; Escape / overlay / ✕ closes; focus restored
- [ ] View Project opens external URL when `data-url` set; otherwise opens details (never a dead end)
- [ ] Contact form validates required fields + email; shows front-end-demo confirmation; does **not** claim email was sent
- [ ] **Download My Resume** downloads `documents/resume.pdf` (the Curriculum Vitae)
- [ ] Scroll-to-top appears after scrolling and returns to top
- [ ] Reveal animations trigger on scroll; reduced-motion respected
- [ ] Responsive at ~320px, tablet, laptop, desktop; no horizontal overflow
- [ ] Works offline (except Font Awesome CDN icons)

---

## Replacing Placeholders

Everything not provided is marked `[ … ]` or styled as `.placeholder`. No information is invented.

### Replace your **profile photo**
- Save your image as `images/profile.jpg` (square recommended, e.g. 800×800). Both Hero and About use it.
- Or change `src="images/profile.jpg"` on the `<img>` tags in `index.html`. Keep `alt` text accurate.

### Replace **project screenshots**
- `images/taxcycle.jpg`, `images/logic-gates.jpg`, `images/birthday-website.jpg` (16:9 recommended).
- Or edit each `.project-card` `src` and `data-image`, and `data-url` (real project link). Keep `alt` accurate.
- Placeholder images are generated; replace with real screenshots when available.

### Replace **certificate images**
- Replace `images/certificate-placeholder.svg` (or per-card `src`) with real scans; remove `onerror` if desired.

### Update the **resume / CV PDF**
- The downloadable document is `documents/resume.pdf` (your Curriculum Vitae). To update it, replace that file with a newer export.
- Buttons `download="Prince_Errol_Raymundo_Resume.pdf"` name the downloaded file.

### Edit **personal information**
Search `index.html` for `[ … ]` placeholders and `class="placeholder"`. Update:
- Email `princeerrolmodimel@gmail.com`, contact number `09054894541`, **Location: Municipality/City only** `[Municipality/City]`
- Facebook `[Facebook profile URL]`, LinkedIn `[LinkedIn profile URL]`, GitHub `https://github.com/B2raymundo29`
- Graduation/years `[YYYY]`, `[YYYY – YYYY]`
- Internship dates `[Month YYYY – Month YYYY]` and verified responsibilities (no invented tasks)
- Personal mission statement, hobbies, career details
- Leadership `[Add …]` details
- **Do not invent** personal info, employment history, awards, or certifications.

### Edit **skill levels**
Set `data-level="0-100"` on each `.progress-bar`. Conservative defaults; adjust to your honest proficiency. No expert-level claims by default.

### Edit **projects**
Add/edit `.project-card` `data-title`, `data-description`, `data-tech`, `data-contribution`, `data-image`, `data-url`, `data-category`. Update filter buttons in `#projectFilters` to match your categories.

### Edit **contact backend**
The form is a **front-end demonstration**. To actually receive messages, add a backend (PHP + MySQL, a serverless function, or a service like Formspree) and update `form` `action` / JS submit. The site currently does **not** claim emails were sent.

---

## Accessibility & Quality

Semantic landmarks, skip link, ARIA labels/roles, `aria-live`, keyboard-accessible modal with focus trap, visible focus, reduced-motion support, alt text, readable contrast in light & dark themes.

---

## Credits

Icons: Font Awesome (CDN). No other third-party runtime dependencies. Fonts use the system font stack. This project is beginner-friendly and well commented.

## License

Personal portfolio template for academic (CpE Elective 1 Final Project) and professional use. Replace placeholder content with your own verified information before publishing.
