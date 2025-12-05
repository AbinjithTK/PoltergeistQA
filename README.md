# 👻 Poltergeist QA - Chaos Scanner

A spooky chaos testing dashboard for automated web application stability testing.

## Features

- 🎯 **Chaos Testing Engine**: Simulates various failure scenarios
- 📊 **Stability Scoring**: 0-100 score based on test results
- 🎨 **Dark Spooky UI**: Ghost-green accents on dark void background
- ⚡ **Production Ready**: Strict TypeScript, Error Boundaries, Zero console logs
- 🚀 **AWS Amplify Ready**: Pre-configured deployment

## Tech Stack

- React 18 + TypeScript (Strict Mode)
- Vite
- Tailwind CSS
- Lucide React Icons
- Framer Motion

## Getting Started

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

## Run Chaos Tests

Install Playwright browsers first:
```bash
npx playwright install chromium
```

Haunt a target URL:
```bash
TARGET_URL=https://example.com npm run haunt
```

See `tests/README.md` for more testing options.

## Deploy to AWS Amplify

1. Push to GitHub
2. Connect repository to AWS Amplify
3. Amplify will auto-detect `amplify.yml` and deploy

## Architecture

- **Error Boundaries**: Prevents white-screen crashes
- **Type Safety**: No `any` types, strict TypeScript
- **Defensive Coding**: Try/catch blocks everywhere
- **Mock Data Pattern**: UI never breaks if backend is missing

## Quality Assurance

✅ Strict TypeScript  
✅ No unused variables  
✅ Error boundaries implemented  
✅ Production-ready code  
✅ Zero console.logs in production
