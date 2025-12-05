# 🚀 GitHub Setup Guide

## Step 1: Initialize Git Repository

Open your terminal in the `poltergeist-qa` folder and run:

```bash
cd poltergeist-qa
git init
git add .
git commit -m "Initial commit: Poltergeist QA - Chaos Scanner"
```

## Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Repository name: `poltergeist-qa`
3. Description: `👻 Automated chaos testing for web apps - Find bugs before they haunt production`
4. Choose: **Public** (for hackathon visibility)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**

## Step 3: Connect and Push

GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/poltergeist-qa.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 4: Add Repository Topics

On your GitHub repository page:
1. Click the ⚙️ gear icon next to "About"
2. Add topics:
   - `chaos-engineering`
   - `testing`
   - `playwright`
   - `react`
   - `typescript`
   - `tailwindcss`
   - `vite`
   - `aws-amplify`
   - `qa-automation`
   - `hackathon`

## Step 5: Update README with Badges

Add these badges to the top of your README.md:

```markdown
# 👻 Poltergeist QA

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![AWS Amplify](https://img.shields.io/badge/AWS_Amplify-FF9900?style=for-the-badge&logo=aws-amplify&logoColor=white)](https://aws.amazon.com/amplify/)

**Summon chaos. Find bugs. Ship confidence.**
```

## Step 6: Create GitHub Actions (Optional)

Create `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: TypeScript check
      run: npx tsc -b
    
    - name: Build
      run: npm run build
    
    - name: Install Playwright
      run: npx playwright install chromium
    
    - name: Run tests
      run: TARGET_URL=https://example.com npm run haunt
```

## Step 7: Add Social Preview

1. Go to your repository settings
2. Scroll to "Social preview"
3. Upload a screenshot of your app (1280x640px recommended)
4. This will show when people share your repo

## Step 8: Create Releases

After pushing, create your first release:

1. Go to "Releases" on your repo
2. Click "Create a new release"
3. Tag: `v1.0.0`
4. Title: `🎃 Poltergeist QA v1.0.0 - Initial Release`
5. Description:
```markdown
## 👻 First Release - Chaos Scanner

### Features
- ✨ One-click chaos testing
- 🤖 Real Playwright automation
- 📊 Stability scoring (0-100)
- 🎨 Liquid glass UI design
- 🌈 Animated gradient dots background
- 🚀 AWS Amplify ready

### Tech Stack
React 18 • TypeScript • Vite • Tailwind CSS • Framer Motion • Playwright

**Tagline**: Summon chaos. Find bugs. Ship confidence.
```

## Useful Git Commands

### Check status
```bash
git status
```

### Add changes
```bash
git add .
```

### Commit changes
```bash
git commit -m "Your commit message"
```

### Push changes
```bash
git push
```

### Create new branch
```bash
git checkout -b feature/new-feature
```

### View commit history
```bash
git log --oneline
```

## Repository Settings Recommendations

### General
- ✅ Enable "Issues"
- ✅ Enable "Discussions" (for community)
- ✅ Enable "Projects" (for roadmap)

### Branches
- Set `main` as default branch
- Enable branch protection (optional):
  - Require pull request reviews
  - Require status checks to pass

### Pages (Optional)
- Enable GitHub Pages from `main` branch
- Use `/docs` folder for documentation site

## Troubleshooting

### If you get "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/poltergeist-qa.git
```

### If you need to force push (use carefully!)
```bash
git push -f origin main
```

### If you have large files
```bash
# Check file sizes
git ls-files | xargs ls -lh | sort -k5 -h

# Remove large files from history
git filter-branch --tree-filter 'rm -f path/to/large/file' HEAD
```

## Next Steps

1. ✅ Push to GitHub
2. ✅ Add topics and description
3. ✅ Create first release
4. 🚀 Deploy to AWS Amplify
5. 📢 Share on social media
6. 🏆 Submit to hackathon

## GitHub Repository URL

After setup, your repo will be at:
```
https://github.com/YOUR_USERNAME/poltergeist-qa
```

Share this link in your hackathon submission!

---

**Need help?** Check the [GitHub Docs](https://docs.github.com/en/get-started/quickstart/create-a-repo)
