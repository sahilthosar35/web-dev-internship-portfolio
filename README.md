# Personal Developer Portfolio Website

## Project Title
**Sahil Thosar — Personal Developer Portfolio Website** (6-Week Web Development Internship Final Project)

## Project Objective
The objective is to design, develop, and deploy a responsive, accessible, interactive personal developer portfolio using pure HTML5, CSS3, and vanilla JavaScript. The website serves as a digital resume for Sahil Thosar, showcasing academic background, technical skills, projects, and contact details without external frameworks or build tools.

## Project Overview
Built as the capstone submission for the 6-week web development internship, this portfolio presents a clean single-page layout structured with semantic HTML5 landmarks including header, navigation, main, sections, articles, and footer. It adapts smoothly across desktop, tablet, and mobile screens using CSS Grid, Flexbox, and targeted media queries while keeping asset paths relative and lowercase for GitHub Pages hosting.

## Technologies Used
- **HTML5:** Semantic structure, accessible forms, clean DOM hierarchy.
- **CSS3:** CSS variables, Box Model, Flexbox, CSS Grid, transitions, media queries (`<= 992px`, `<= 600px`).
- **JavaScript (ES6+):** Functions, arrays of objects, DOM manipulation, `addEventListener`, regex validation, `localStorage`.
- **Git & GitHub Pages:** Version control and static hosting.

## Main Features
- Sticky responsive navigation bar with mobile hamburger menu.
- Hero section introducing Sahil Thosar, B.Tech CSE student and former Google Student Ambassador.
- About and Core Skills sections organized with responsive cards.
- Dynamic project showcase featuring Techverse 2.0 Smart Education, Restaurant Billing System in Java, and Week 5 Expense Tracker.
- Live search bar and category filter buttons (`All`, `Web`, `Java`, `AI/Tools`).
- Add New Project modal persisted in `localStorage` with delete buttons.
- Contact form with real-time inline validation and confirmation banner.
- Dark and light theme toggle persisted across sessions.

## Website Screenshots
![Hero Section](assets/images/screenshot-hero.jpg)
![About Section](assets/images/screenshot-about.png)
![Core Skills Section](assets/images/screenshot-skills.jpg)
![Featured Projects Dark Mode](assets/images/screenshot-projects-dark.jpg)

## Links
- **GitHub Repository:** `https://github.com/sahilthosar35/web-dev-internship-portfolio`
- **Live Website:** `https://sahilthosar35.github.io/web-dev-internship-portfolio/`

## Challenges Faced
Maintaining clean separation between HTML, CSS, and JavaScript while keeping interactive features like modal state, theme persistence, and dynamic filtering synchronized was the primary challenge. Ensuring consistent spacing and readable contrast across both light and dark themes on small mobile viewports also required careful tuning.

## Solutions Implemented
I solved these issues by centralizing colors inside CSS custom properties toggled via a `data-theme` attribute, isolating all behavior inside `js/script.js` with zero inline scripts, and writing reusable validation and rendering functions backed by `localStorage`.

## Key Learnings
This internship project strengthened my understanding of semantic markup, responsive layout architecture, modular vanilla JavaScript, browser storage APIs, and disciplined Git workflows for production static hosting.

## Future Improvements
In future versions, I plan to add a real backend email endpoint for the contact form, downloadable PDF resume generation, project detail modals, and automated accessibility testing.
