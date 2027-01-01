# Git Workflow & GitHub Pages Deployment Guide

This checklist covers **Tasks 1 & 5** for the 6-week Web Development Internship final project. Replace `sahilthosar35` with your actual GitHub username before running the remote commands.

## 1. Initial Git Configuration
Run these commands once to set your identity on your machine:

```bash
git config --global user.name "Sahil Thosar"
git config --global user.email "your-email@example.com"
git config --list
```

## 2. Initialize the Local Repository
Navigate to the project folder and initialize Git:

```bash
git init
git status
```

## 3. Suggested 5–6 Meaningful Commit Sequence
Follow this structured sequence to build a clean, professional commit history:

```bash
# Commit 1: Project structure and semantic HTML
git add index.html assets/images/.gitkeep
git commit -m "feat: add semantic HTML5 portfolio structure"

# Commit 2: SVG placeholder graphics
git add assets/images/*.svg
git commit -m "chore: add SVG avatar and project preview assets"

# Commit 3: Responsive CSS3 styling and themes
git add css/styles.css
git commit -m "style: implement responsive CSS Grid/Flexbox layout and dark theme"

# Commit 4: Vanilla JavaScript interactivity
git add js/script.js
git commit -m "feat: add dynamic projects, search, filter, modal, validation, and theme toggle"

# Commit 5: Final project documentation
git add README.md
git commit -m "docs: add internship final reflection and project documentation"

# Commit 6: Git workflow guide
git add GIT_WORKFLOW.md
git commit -m "docs: add Git workflow checklist and GitHub Pages deployment guide"
```

Verify your commit history and working tree:

```bash
git log --oneline --graph --decorate
git status
```

## 4. Connect to GitHub and Push
1. Create a new **public** repository on GitHub named `web-dev-internship-portfolio` (do not initialize it with a README or license).
2. Link the remote and push your `main` branch:

```bash
git branch -M main
git remote add origin https://github.com/sahilthosar35/web-dev-internship-portfolio.git
git push -u origin main
```

## 5. Deploy Live with GitHub Pages
1. Open your repository on GitHub: `https://github.com/sahilthosar35/web-dev-internship-portfolio`.
2. Click **Settings** in the top navigation bar.
3. In the left sidebar under *Code and automation*, click **Pages**.
4. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
5. Under **Branch**, choose **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes and refresh the **Pages** screen. Your live site will appear at:
   `https://sahilthosar35.github.io/web-dev-internship-portfolio/`
7. Update the placeholder links in `README.md` with your live URL and commit the update:

```bash
git add README.md
git commit -m "docs: update live GitHub Pages URL and repository link"
git push
```
