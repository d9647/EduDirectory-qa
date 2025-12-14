# EduYellowPages QA Automation

Automated testing suite for [eduyellowpages.org](https://eduyellowpages.org) using Playwright for UI and E2E testing.

## Features

- **Smoke Tests**: Core functionality and page availability tests
- **Search & Filter Tests**: Comprehensive search and filtering capabilities
- **Multi-Browser Support**: Tests run on Chromium, Firefox, and WebKit
- **Mobile Testing**: Includes mobile viewport testing
- **CI/CD Integration**: Automated testing via GitHub Actions
- **Detailed Reporting**: HTML reports with screenshots and videos on failure

## Prerequisites

- Node.js 18 or higher
- npm or yarn

## Installation

```bash
npm install
```

This will install Playwright and all necessary dependencies.

## Running Tests

### Run all tests
```bash
npm test
```

### Run specific test suites
```bash
npm run test:smoke        # Run smoke tests only
npm run test:search       # Run search/filter tests only
```

### Run tests in headed mode
```bash
npm run test:headed
```

### Run tests with UI mode
```bash
npm run test:ui
```

### View test report
```bash
npm run test:report
```

## Test Structure

```
tests/
├── smoke/
│   ├── homepage.spec.ts       # Homepage smoke tests
│   └── core-pages.spec.ts     # Core pages accessibility tests
└── search-filter/
    ├── basic-search.spec.ts   # Basic search functionality
    └── filters.spec.ts        # Filter and sorting tests
```

## Smoke Tests

The smoke test suite includes 10 critical tests:

1. Homepage loads successfully
2. Navigation elements are visible
3. Search functionality is present
4. Footer displays correctly
5. Page load time is acceptable
6. About page is accessible
7. Contact page is accessible
8. Directory/listings page works
9. 404 pages handled gracefully
10. Logo link returns to homepage

## Search & Filter Tests

The search and filter suite includes 10 comprehensive tests:

1. Basic search query execution
2. Search results display
3. Empty search handling
4. Special characters in search
5. Search term updates
6. Filter options visibility
7. Category filter application
8. Location filter application
9. Multiple filters simultaneously
10. Filter reset functionality

## CI/CD

GitHub Actions workflow runs tests:
- On every push to main/develop branches
- On pull requests
- Daily at midnight (scheduled)
- On manual trigger

Tests run across all three browsers (Chromium, Firefox, WebKit) in parallel.

## Configuration

The main configuration is in [playwright.config.ts](playwright.config.ts):

- Base URL: `https://eduyellowpages.org`
- Retries: 2 (in CI), 0 (locally)
- Screenshots: On failure
- Videos: On failure
- Trace: On first retry

## Browser Support

- Desktop Chrome
- Desktop Firefox
- Desktop Safari
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

## Reports and Artifacts

After test execution:
- HTML report: `playwright-report/`
- Test results: `test-results/`
- JSON results: `test-results/results.json`

## Future Enhancements

### Lighthouse CI Integration (Planned)

Performance, accessibility, and SEO audits will be added using Lighthouse CI:

```bash
# Future commands
npm run lighthouse          # Run Lighthouse audits
npm run lighthouse:ci       # Run in CI mode
```

This will include:
- Performance metrics
- Accessibility scores
- SEO analysis
- Best practices checks
- Progressive Web App validation

## Contributing

1. Create a new branch for your feature/fix
2. Write tests following existing patterns
3. Ensure all tests pass locally
4. Submit a pull request

## License

ISC
