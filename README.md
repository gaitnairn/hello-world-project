# Calculator Web Application

A simple, professional calculator web application built with React, TypeScript, and Vite. This project demonstrates modern web development best practices including comprehensive testing, proper Git workflow, and CI/CD automation.

## Features

- Basic arithmetic operations (+, -, *, /)
- Decimal number support
- Clear functionality
- Clean, responsive UI
- TypeScript for type safety
- Comprehensive test coverage
- Professional development workflow

## Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Testing**: Vitest + React Testing Library
- **Styling**: CSS Modules
- **Linting**: ESLint + Prettier
- **CI/CD**: GitHub Actions

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hello-world-project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Development Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Testing
npm run test         # Run tests in watch mode
npm run test:ui      # Open Vitest UI
npm run test:coverage # Run tests with coverage report

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors
npm run format       # Format code with Prettier
npm run format:check # Check code formatting
npm run type-check   # Run TypeScript type checking
```

## Project Structure

```
hello-world-project/
├── .github/workflows/   # GitHub Actions CI/CD
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Utility functions
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx          # Root component
│   └── main.tsx         # Application entry point
├── index.html           # HTML entry point
└── package.json         # Dependencies and scripts
```

## Git Workflow

This project follows **GitHub Flow**:

1. Create a feature branch from `master`
2. Make changes with descriptive commits
3. Push branch and create a Pull Request
4. Ensure CI checks pass
5. Merge to `master` after review

### Branch Naming Convention

```
<type>/<description>

Examples:
  feature/calculator-logic
  bugfix/decimal-handling
  docs/update-readme
```

### Commit Message Convention

```
<type>: <description>

Types:
  feat:     New feature
  fix:      Bug fix
  test:     Add/update tests
  docs:     Documentation
  refactor: Code restructuring
  style:    Formatting
  chore:    Build/tooling

Example: feat: add calculator logic with full test coverage
```

## Testing Strategy

- **Unit Tests**: Pure functions and utilities (100% coverage goal)
- **Integration Tests**: Hooks and state management (95%+ coverage)
- **Component Tests**: UI components and user interactions (80%+ coverage)
- **Overall Target**: 85%+ test coverage

## CI/CD

GitHub Actions automatically runs on all PRs:
- Type checking
- Linting
- Tests with coverage
- Production build

All checks must pass before merging.

## Future Enhancements

- Keyboard support
- Scientific calculator mode
- Calculation history
- Themes (light/dark mode)
- Memory functions (M+, M-, MR, MC)

## License

MIT

## Learning Objectives

This project serves as a learning platform for:
- Modern React development with TypeScript
- Test-driven development (TDD)
- Professional Git workflow
- CI/CD automation
- Clean code architecture
- Best practices in web development
