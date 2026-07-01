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

## ✨ Features

- **🏗️ Enterprise Architecture**: Page Object Model with Factory Pattern
- **📘 Type-Safe**: Strict TypeScript with zero `any` types
- **🧪 Comprehensive Tests**: 10+ test scenarios covering core flows
- **🌐 Multi-Browser**: Chrome, Firefox, Safari, and mobile browsers
- **📊 Rich Reporting**: HTML, Allure, JUnit XML, Trace Viewer, Video Recording
- **⚡ Parallel Execution**: Configurable worker threads for faster execution
- **🔄 Retry Logic**: Automatic retry for flaky tests
- **📸 Visual Debugging**: Screenshots, videos, and trace recordings on failure
- **🐳 Docker Support**: Containerized test execution
- **🚀 CI/CD Ready**: GitHub Actions workflows included
- **📝 Well Documented**: Comprehensive inline comments and architecture docs
- **🎯 SOLID Principles**: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion

## 🏛️ Architecture

```mermaid
graph TD
    A[Tests] -->|use| B[Test Fixtures]
    B -->|inject| C[Page Factory]
    C -->|creates| D[Page Objects]
    D -->|use| E[Base Page]
    E -->|uses| F[Utilities]
    F -->|includes| G[Logger]
    F -->|includes| H[Assertions]
    F -->|includes| I[Wait Strategies]
    F -->|includes| J[Data Generator]
    A -->|consume| K[Test Data Factory]
    A -->|read| L[Environment Config]
    L -->|loads| M[.env]
    
    style A fill:#e1f5ff
    style B fill:#fff3e0
    style C fill:#f3e5f5
    style D fill:#e8f5e9
    style E fill:#fce4ec
    style F fill:#f1f8e9
    style K fill:#fff3e0
    style L fill:#fff3e0
```

### Architecture Layers

#### 1. **Test Layer** (`src/tests/`)
- Test specifications using Playwright Test framework
- Tagged tests (smoke, regression, sanity)
- AAA pattern (Arrange, Act, Assert)
- Meaningful test names and descriptions

#### 2. **Page Object Layer** (`src/pages/`)
- Encapsulates page-specific interactions
- Single Responsibility Principle - each page handles one page
- Factory Pattern for centralized page object creation
- Base class for common functionality

#### 3. **Fixture Layer** (`src/fixtures/`)
- Custom Playwright fixtures
- Dependency injection pattern
- Test setup and teardown
- Page factory injection

#### 4. **Utility Layer** (`src/utils/`)
- Reusable helper functions
- Logger (structured logging)
- Assertions (custom assertion utilities)
- Wait strategies (various wait conditions)
- Data generator (Faker-based test data)
- Test tags (centralized tag constants)

#### 5. **Data Layer** (`src/data/`)
- Test data factories
- Predefined test data scenarios
- Random data generation

#### 6. **Configuration Layer** (`src/config/`)
- Environment variables loader
- Type-safe configuration access
- Support for multiple environments

#### 7. **Type Layer** (`src/types/`)
- TypeScript interfaces and enums
- Global type definitions
- Ensures type safety across the framework

## 📁 Folder Structure

```
playwright-enterprise-framework/
├── src/
│   ├── config/              # Configuration management
│   │   └── environment.ts   # Environment variables loader
│   │
│   ├── data/                # Test data
│   │   └── test-data.factory.ts  # Test data factory
│   │
│   ├── fixtures/            # Playwright fixtures
│   │   └── test.fixture.ts  # Custom test fixtures
│   │
│   ├── pages/               # Page Object Models
│   │   ├── base.page.ts     # Base page with common methods
│   │   ├── login.page.ts    # Login page
│   │   ├── products.page.ts # Products/Inventory page
│   │   ├── cart.page.ts     # Shopping cart page
│   │   ├── checkout.page.ts # Checkout page
│   │   └── page.factory.ts  # Page object factory
│   │
│   ├── tests/               # Test specifications
│   │   ├── auth.spec.ts     # Authentication tests
│   │   ├── products.spec.ts # Product inventory tests
│   │   ├── cart.spec.ts     # Cart functionality tests
│   │   └── checkout.spec.ts # Checkout flow tests
│   │
│   ├── types/               # TypeScript types
│   │   └── index.ts         # Global type definitions
│   │
│   └── utils/               # Utility functions
│       ├── logger.ts        # Structured logging
│       ├── assertions.ts    # Custom assertions
│       ├── wait-strategies.ts # Wait condition helpers
│       ├── data-generator.ts # Faker-based data generation
│       ├── allure.reporter.ts # Allure reporter utilities
│       └── test-tags.ts     # Test tag constants
│
├── .github/
│   ├── workflows/           # GitHub Actions workflows
│   │   ├── test.yml         # Test execution workflow
│   │   └── lint.yml         # Code quality workflow
│   │
│   └── ISSUE_TEMPLATE/      # Issue templates
│       ├── bug_report.md
│       └── feature_request.md
│
├── test-results/            # Test execution results (generated)
│   ├── screenshots/         # Failed test screenshots
│   ├── videos/              # Test videos
│   └── traces/              # Playwright traces
│
├── playwright-report/       # HTML test report (generated)
├── allure-results/          # Allure report data (generated)
├── allure-report/           # Allure report (generated)
│
├── .env.example             # Environment variables template
├── .eslintrc.json           # ESLint configuration
├── .prettierrc.json         # Prettier configuration
├── .gitignore               # Git ignore rules
├── Dockerfile               # Docker image definition
├── docker-compose.yml       # Docker compose configuration
├── playwright.config.ts     # Playwright configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # NPM dependencies
├── CHANGELOG.md             # Version history
├── CONTRIBUTING.md          # Contribution guidelines
├── LICENSE                  # MIT License
└── README.md                # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/Ruban130/playwright-enterprise-framework.git
cd playwright-enterprise-framework

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Setup Environment

```bash
# Copy environment template
cp .env.example .env

# Edit .env if needed (optional - defaults are provided)
```

## 🧪 Running Tests

### Run All Tests

```bash
npm test
```

### Run Specific Test Tags

```bash
# Smoke tests only
npm run test:smoke

# Regression tests only
npm run test:regression
```

### Run Tests in Specific Browser

```bash
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

### Run Tests with UI Mode

```bash
npm run test:ui
```

### Run Tests in Debug Mode

```bash
npm run test:debug
```

### Run Tests Headed (Visible Browser)

```bash
npm run test:headed
```

### Run Tests Serially (One at a Time)

```bash
npm run test:serial
```

### Run Tests in Parallel (Faster)

```bash
npm run test:parallel
```

## 📊 Reports

### HTML Report

```bash
npm run report
```

### Allure Report

```bash
# Generate Allure report
npm run allure:generate

# Open Allure report
npm run allure:open
```

## 🐳 Docker Execution

### Build Docker Image

```bash
npm run docker:build
```

### Run Tests in Docker

```bash
docker-compose up --abort-on-container-exit
```

## 📝 Code Quality

### Lint Code

```bash
npm run lint
```

### Fix Linting Issues

```bash
npm run lint:fix
```

### Format Code

```bash
npm run format
```

### Check Format

```bash
npm run format:check
```

## 🧪 Test Scenarios

The framework includes comprehensive test coverage:

### Authentication Tests (`src/tests/auth.spec.ts`)
- ✅ Valid user can login
- ✅ Invalid credentials show error
- ✅ Locked out user receives error
- ✅ Empty credentials show validation error

### Product Inventory Tests (`src/tests/products.spec.ts`)
- ✅ Verify product inventory count
- ✅ Get all product names
- ✅ Sort products by name ascending
- ✅ Sort products by price (low to high)
- ✅ Get product price

### Shopping Cart Tests (`src/tests/cart.spec.ts`)
- ✅ Add product to cart
- ✅ Add multiple products to cart
- ✅ Remove product from cart
- ✅ Verify cart is empty

### Checkout Flow Tests (`src/tests/checkout.spec.ts`)
- ✅ Complete successful checkout
- ✅ Missing first name shows error
- ✅ Can continue shopping from cart
- ✅ Verify order summary

## 🏢 Enterprise Patterns Used

### Design Patterns

1. **Page Object Model (POM)**
   - Encapsulates page-specific functionality
   - Improves maintainability and reusability
   - Reduces code duplication

2. **Factory Pattern**
   - `PageFactory` creates page objects on demand
   - Centralizes object creation logic
   - Ensures single instance per page type

3. **Dependency Injection**
   - Custom fixtures inject dependencies
   - Loose coupling between components
   - Easy to mock and test

4. **Template Method Pattern**
   - `BasePage` provides common functionality
   - Page classes extend and customize behavior
   - DRY principle applied

### SOLID Principles

- **S**ingle Responsibility: Each class has one reason to change
- **O**pen/Closed: Classes are open for extension, closed for modification
- **L**iskov Substitution: Derived classes can substitute base classes
- **I**nterface Segregation: Small, specific interfaces
- **D**ependency Inversion: Depend on abstractions, not concretions

## 🔧 Configuration

### Environment Variables (`.env`)

```env
# Application
BASE_URL=https://www.saucedemo.com

# Valid Credentials
VALID_USERNAME=standard_user
VALID_PASSWORD=secret_sauce

# Invalid Credentials
INVALID_USERNAME=invalid_user
INVALID_PASSWORD=wrong_password

# Test Execution
HEADED=false
BROWSER=chromium
WORKERS=4
TIMEOUT=30000
```

### Playwright Configuration (`playwright.config.ts`)

```typescript
// Key settings:
- Retries: 2 on CI, 0 locally
- Parallel execution with configurable workers
- Screenshot on failure
- Video on failure
- Trace on first retry
- Multiple browsers (Chromium, Firefox, WebKit)
- Mobile browsers (Pixel 5, iPhone 12)
```

## 📈 CI/CD Pipeline

### GitHub Actions Workflows

1. **Test Workflow** (`.github/workflows/test.yml`)
   - Runs on: Push to main/develop, PR creation, weekly schedule
   - Tests all browsers in parallel
   - Uploads artifacts (reports, videos, traces)
   - Publishes Allure report to GitHub Pages

2. **Lint Workflow** (`.github/workflows/lint.yml`)
   - Runs on: Push to main/develop, PR creation
   - ESLint validation
   - Prettier format check

## 🎯 Test Tags

Tests are tagged for easy filtering:

```typescript
@smoke         // Critical smoke tests
@regression    // Regression test suite
@sanity        // Sanity tests
@login         // Login-related tests
@products      // Product-related tests
@cart          // Cart-related tests
@checkout      // Checkout-related tests
@negative      // Negative scenario tests
@visual        // Visual regression tests
```

## 📚 Best Practices Implemented

### Code Organization
- Clear separation of concerns
- Modular and reusable components
- Centralized configuration
- Type-safe throughout

### Testing Standards
- Descriptive test names
- AAA pattern (Arrange, Act, Assert)
- Single assertion focus
- Proper test isolation
- No hard-coded values

### Logging and Debugging
- Structured logging with levels
- Comprehensive error messages
- Screenshots on failure
- Video recording for failed tests
- Trace viewer integration

### Performance
- Parallel test execution
- Minimal test wait times
- Resource cleanup
- Efficient selectors

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed contribution guidelines.

### Quick Summary

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make changes and test: `npm test`
4. Commit with conventional commits: `git commit -m "feat: description"`
5. Push and create a Pull Request

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 🎓 Interview Highlights

This project demonstrates:

- ✅ Professional enterprise framework architecture
- ✅ SOLID principles application
- ✅ Clean code and best practices
- ✅ Design patterns implementation
- ✅ Type-safe TypeScript usage
- ✅ Comprehensive test coverage
- ✅ CI/CD pipeline setup
- ✅ Docker containerization
- ✅ Production-ready code quality
- ✅ Well-documented codebase
- ✅ Git workflow and commit conventions
- ✅ Error handling and logging

## 📞 Support

For issues, questions, or suggestions:
1. Check existing [Issues](https://github.com/Ruban130/playwright-enterprise-framework/issues)
2. Open a new [Issue](https://github.com/Ruban130/playwright-enterprise-framework/issues/new)
3. Start a [Discussion](https://github.com/Ruban130/playwright-enterprise-framework/discussions)

## 🙏 Acknowledgments

- [Playwright](https://playwright.dev/) - Modern browser automation
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Faker](https://github.com/faker-js/faker) - Test data generation
- [Allure](https://docs.qameta.io/allure/) - Test reporting

---

**⭐ If you find this project helpful, please consider starring the repository!**
