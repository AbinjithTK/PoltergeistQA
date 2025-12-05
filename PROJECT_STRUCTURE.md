# 📁 Project Structure

```
poltergeist-qa/
├── src/
│   ├── components/
│   │   ├── ErrorBoundary.tsx    # Catches runtime errors
│   │   ├── Layout.tsx           # Main layout with header/footer
│   │   ├── LoadingState.tsx     # Animated ghost loading screen
│   │   ├── ReportCard.tsx       # Displays chaos test results
│   │   └── Scanner.tsx          # URL input form
│   ├── engine/
│   │   └── chaos-script.ts      # Core chaos testing logic
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── App.tsx                  # Main app component
│   ├── index.css                # Tailwind imports
│   └── main.tsx                 # Entry point
├── amplify.yml                  # AWS Amplify config
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
├── tsconfig.json                # TypeScript config
├── vite.config.ts               # Vite bundler config
└── package.json                 # Dependencies

```

## Key Files

### `chaos-script.ts`
- Simulates 8 different chaos tests
- Returns stability score (0-100)
- Mock implementation (3-second delay)

### `App.tsx`
- State machine: idle → scanning → complete
- Error handling with try/catch
- Wrapped in ErrorBoundary

### `ErrorBoundary.tsx`
- Prevents white-screen crashes
- Shows user-friendly error UI
- Reload button for recovery

## Quality Standards Met

✅ Strict TypeScript (no `any`)  
✅ All functions have error handling  
✅ Error boundaries implemented  
✅ No console.logs in production  
✅ Type-only imports for verbatimModuleSyntax  
✅ Production build successful
