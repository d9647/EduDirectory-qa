# Quick Start Guide

## First Time Setup

```bash
npm install
```

## Running Tests

### Quick Test Run
```bash
npm test                  # Run all tests
npm run test:smoke        # Run smoke tests only
npm run test:search       # Run search/filter tests only
```

### Debug Mode
```bash
npm run test:headed       # See browser while testing
npm run test:ui           # Interactive UI mode
```

### View Reports
```bash
npm run test:report       # Open HTML report
```

## Test Coverage

### Smoke Tests (10 tests)
- Homepage load and performance
- Navigation elements
- Core pages (About, Contact)
- 404 handling
- Logo functionality

### Search & Filter Tests (10 tests)
- Basic search
- Empty search handling
- Special characters
- Filter options
- Category and location filters
- Multiple filters
- Reset functionality

## Project Structure

```
EduDirectory-qa/
├── .github/
│   └── workflows/
│       ├── playwright.yml              # CI/CD workflow
│       └── lighthouse.yml.disabled     # Lighthouse (to be enabled)
├── tests/
│   ├── smoke/
│   │   ├── homepage.spec.ts
│   │   └── core-pages.spec.ts
│   └── search-filter/
│       ├── basic-search.spec.ts
│       └── filters.spec.ts
├── playwright.config.ts                # Main config
├── lighthouserc.js                     # Lighthouse config (future)
└── package.json
```

## Next Steps

1. Run tests locally to verify setup
2. Commit to repository
3. GitHub Actions will run automatically
4. Enable Lighthouse CI when ready

## Tips

- Tests are resilient and will skip unavailable features
- Screenshots/videos saved on failure
- All browsers tested in CI
- Daily scheduled runs catch regressions
