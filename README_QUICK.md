# Playwright Enterprise Framework

[![CI/CD Tests](https://github.com/Ruban130/playwright-enterprise-framework/workflows/E2E%20Tests%20CI%2FCD/badge.svg)](https://github.com/Ruban130/playwright-enterprise-framework/actions)
[![Code Quality](https://github.com/Ruban130/playwright-enterprise-framework/workflows/Code%20Quality/badge.svg)](https://github.com/Ruban130/playwright-enterprise-framework/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js->=18.0.0-green)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5+-blue)](https://www.typescriptlang.org/)
[![Playwright](https://img.shields.io/badge/Playwright-1.45+-blue)](https://playwright.dev/)

## Overview

A production-ready, enterprise-grade automation framework built with [Playwright](https://playwright.dev/) and TypeScript. This framework demonstrates industry best practices for test automation, following SOLID principles, clean architecture, and design patterns.

Designed for interview showcasing at FAANG, Microsoft, Atlassian, Booking.com, Revolut, Stripe, and other leading global technology companies.

## Features

- **Architecture**: Page Object Model with Factory Pattern
- **Type-Safe**: Strict TypeScript with zero `any` types
- **Comprehensive Tests**: 10+ test scenarios covering core flows
- **Multi-Browser**: Chrome, Firefox, Safari, and mobile browsers
- **Rich Reporting**: HTML, Allure, JUnit XML, Trace Viewer, Video Recording
- **Parallel Execution**: Configurable worker threads for faster execution
- **Retry Logic**: Automatic retry for flaky tests
- **Visual Debugging**: Screenshots, videos, and trace recordings on failure
- **Docker Support**: Containerized test execution
- **CI/CD Ready**: GitHub Actions workflows included
- **Well Documented**: Comprehensive inline comments and architecture docs
- **SOLID Principles**: Clean, maintainable, scalable code

## Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

```bash
git clone https://github.com/Ruban130/playwright-enterprise-framework.git
cd playwright-enterprise-framework
npm install
npx playwright install
cp .env.example .env
```

### Run Tests

```bash
npm test                    # Run all tests
npm run test:smoke          # Run smoke tests
npm run test:regression     # Run regression tests
npm run test:ui             # Run with UI mode
npm run test:debug          # Debug mode
npm run test:headed         # Visible browser
```

### View Reports

```bash
npm run report              # HTML report
npm run allure:generate     # Generate Allure report
npm run allure:open         # Open Allure report
```

## Documentation

For detailed documentation, see [README.md](README.md)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines.

## License

MIT License - See [LICENSE](LICENSE) file for details.
