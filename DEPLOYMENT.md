# 🚀 AWS Amplify Deployment Guide

## Prerequisites
- AWS Account
- GitHub repository

## Deployment Steps

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Poltergeist QA"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

### 2. Deploy to AWS Amplify

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Click "New app" → "Host web app"
3. Select "GitHub" and authorize
4. Choose your repository and branch (main)
5. Amplify will auto-detect `amplify.yml`
6. Review settings and click "Save and deploy"

### 3. Configuration Verified

The `amplify.yml` file is already configured:
- ✅ Build command: `npm run build`
- ✅ Output directory: `dist`
- ✅ Node modules caching enabled

### 4. Environment Variables (Optional)

If you add backend services later:
- Go to App Settings → Environment variables
- Add any API keys or endpoints

## Build Time
Expected: ~2-3 minutes

## Post-Deployment
Your app will be live at: `https://<branch>.<app-id>.amplifyapp.com`

## Continuous Deployment
Every push to `main` will trigger automatic redeployment.
